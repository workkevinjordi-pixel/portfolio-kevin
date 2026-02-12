from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto("http://localhost:3000")

        # Wait for the content to load
        page.wait_for_selector("h1")

        # Take a full page screenshot
        page.screenshot(path="verification/screenshot.png", full_page=True)

        browser.close()

if __name__ == "__main__":
    run()
