import subprocess
import time
import os
from playwright.sync_api import sync_playwright

SCREENSHOT_DIR = r"D:\Antigravity-Workspace\dharshan-portfolio\artifacts\screenshots"
os.makedirs(SCREENSHOT_DIR, exist_ok=True)

server_process = subprocess.Popen(
    ["npm", "run", "preview", "--", "--port", "5174", "--host"],
    cwd=r"D:\Antigravity-Workspace\dharshan-portfolio",
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
    shell=True
)

time.sleep(2.5)

try:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        mobile_context = browser.new_context(
            viewport={"width": 390, "height": 844},
            is_mobile=True,
            has_touch=True
        )
        page = mobile_context.new_page()
        page.add_init_script("sessionStorage.setItem('dharshan_sys_intro_seen', 'true');")
        page.goto("http://localhost:5174", wait_until="networkidle")
        time.sleep(1)

        # 09 Mobile Homepage
        mobile_hero_path = os.path.join(SCREENSHOT_DIR, "09_mobile_homepage.png")
        page.screenshot(path=mobile_hero_path)
        print(f"Captured: {mobile_hero_path}")

        # 10 Mobile Menu Drawer via dispatch_event
        menu_btn = page.locator("button[aria-label='Toggle navigation drawer']")
        menu_btn.dispatch_event('click')
        time.sleep(0.8)
        mobile_menu_path = os.path.join(SCREENSHOT_DIR, "10_mobile_menu.png")
        page.screenshot(path=mobile_menu_path)
        print(f"Captured: {mobile_menu_path}")

        mobile_context.close()
        browser.close()
finally:
    server_process.terminate()
    try:
        server_process.wait(timeout=3)
    except:
        server_process.kill()
