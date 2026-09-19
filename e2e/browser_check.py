from pathlib import Path

from playwright.sync_api import sync_playwright


BASE_URL = "http://127.0.0.1:4173"
SCREENSHOT = Path("e2e/artifacts/roadmap-check.png")


def check(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 1000})
    console_errors = []
    page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)

    page.goto(BASE_URL)
    page.wait_for_load_state("networkidle")

    check(page.locator("html").get_attribute("lang") == "zh-Hant", "頁面語言不是 zh-Hant")
    check("免費 AI 學習路線圖" in page.title(), "SEO title 未更新")
    check(page.locator('link[rel="canonical"]').count() == 1, "缺少 canonical")
    check(page.get_by_text("台灣時間（UTC+8）", exact=False).count() == 1, "時區文案未修正")
    check(page.get_by_text("2026 年 9 月查核", exact=False).count() >= 1, "查核日期未顯示")
    check(page.get_by_text("部分直播會提供回放", exact=False).count() == 1, "直播說明未修正")
    check(page.get_by_text("零付費牆", exact=False).count() == 0, "仍顯示零付費牆宣稱")
    check(page.get_by_text("2025 最新版", exact=False).count() == 0, "仍顯示 2025 最新版")

    route_buttons = page.locator("button[data-active]")
    check(route_buttons.count() == 3, "身分切換按鈕數量錯誤")
    for index in range(route_buttons.count()):
        button = route_buttons.nth(index)
        check(button.get_attribute("aria-pressed") in ("true", "false"), "身分按鈕缺 aria-pressed")
        check(button.get_attribute("aria-selected") is None, "身分按鈕仍使用 aria-selected")

    seen_task_ids = set()
    banned_homepages = {
        "https://grow.google/ai",
        "https://academy.openai.com",
        "https://skillsbuild.org/",
        "https://learn.deeplearning.ai/",
        "https://huggingface.co/learn",
        "https://learn.microsoft.com/en-us/training/",
        "https://skillbuilder.aws/",
        "https://learn.nvidia.com/",
        "https://courses.nvidia.com/",
    }

    for route_index in range(3):
        route_buttons.nth(route_index).click()
        page.wait_for_timeout(100)
        inputs = page.locator('input[id^="chk-"]')
        check(inputs.count() == 12, f"第 {route_index + 1} 條路線不是 12 個任務")
        check(page.locator(".audit-meta").count() == 12, f"第 {route_index + 1} 條路線缺少逐項查核資料")
        for input_index in range(inputs.count()):
            task_input = inputs.nth(input_index)
            task_id = task_input.get_attribute("id")
            seen_task_ids.add(task_id)
            task_link = task_input.locator("xpath=ancestor::label[1]").locator("a")
            check(task_link.get_attribute("aria-label"), f"{task_id} 的圖示連結缺 aria-label")
            check(task_link.get_attribute("href") not in banned_homepages, f"{task_id} 仍連到平台首頁")

    check(len(seen_task_ids) == 36, "未檢查到全部 36 個任務")

    route_buttons.nth(2).click()
    page.wait_for_timeout(100)
    first = page.locator("#chk-c-w3-1")
    second = page.locator("#chk-c-w3-2")
    third = page.locator("#chk-c-w3-3")
    check(first.get_attribute("role") == "radio", "雲端主技術棧未使用 radio 語意")
    check(first.locator("xpath=ancestor::*[@role='radiogroup'][1]").count() == 1, "單選路線缺 radiogroup")

    first.locator("xpath=ancestor::label[1]").click()
    page.wait_for_timeout(100)
    second.locator("xpath=ancestor::label[1]").click()
    page.wait_for_timeout(150)
    selected_count = sum(locator.is_checked() for locator in (first, second, third))
    check(selected_count == 1 and second.is_checked(), "雲端第三週可同時選取多條路線")
    check(page.get_by_text("1/1", exact=True).count() == 1, "雲端第三週進度不是 1/1")
    check(page.get_by_text("已完成 1/10 項 • 6.0/26.5 小時", exact=True).count() == 1, "雲端進度或時數計算錯誤")
    check(page.locator('[role="progressbar"]').get_attribute("aria-valuenow") == "10", "進度條 ARIA 數值錯誤")

    live = page.locator("#learning-live-region")
    check(live.get_attribute("aria-live") == "polite", "操作訊息缺 aria-live")
    check("已完成" in live.text_content(), "完成訊息未送入 live region")

    SCREENSHOT.parent.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=str(SCREENSHOT), full_page=True)

    page.set_viewport_size({"width": 390, "height": 844})
    page.reload()
    page.wait_for_load_state("networkidle")
    overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
    check(overflow <= 1, f"行動版出現水平溢位：{overflow}px")
    page.screenshot(path="e2e/artifacts/roadmap-mobile-check.png", full_page=True)

    check(not console_errors, "瀏覽器 console error: " + " | ".join(console_errors))
    browser.close()

print("browser checks passed: 36 tasks, accessibility, single-select progress, no console errors")
