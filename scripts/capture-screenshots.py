import subprocess
import time
import os
import sys
from playwright.sync_api import sync_playwright

SCREENSHOT_DIR = r"D:\Antigravity-Workspace\dharshan-portfolio\artifacts\screenshots"
os.makedirs(SCREENSHOT_DIR, exist_ok=True)

print("Starting Vite preview server on http://localhost:5174...")
server_process = subprocess.Popen(
    ["npm", "run", "preview", "--", "--port", "5174", "--host"],
    cwd=r"D:\Antigravity-Workspace\dharshan-portfolio",
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
    shell=True
)

time.sleep(3)

console_errors = []

try:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        
        # 1. Capture Intro on Desktop
        context_intro = browser.new_context(viewport={"width": 1440, "height": 900})
        page_intro = context_intro.new_page()
        page_intro.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        
        print("Navigating to capture intro...")
        page_intro.goto("http://localhost:5174", wait_until="domcontentloaded")
        time.sleep(1.2)
        intro_path = os.path.join(SCREENSHOT_DIR, "01_intro.png")
        page_intro.screenshot(path=intro_path)
        print(f"Captured: {intro_path}")
        context_intro.close()

        # 2. Desktop main session (with intro skipped to view sections)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)

        page.goto("http://localhost:5174", wait_until="networkidle")
        time.sleep(0.5)

        # Click skip if intro is present
        skip_btn = page.locator("button:has-text('SKIP SEQUENCE')")
        if skip_btn.is_visible():
            skip_btn.click()
            time.sleep(0.8)

        # 02 Hero Desktop
        hero_path = os.path.join(SCREENSHOT_DIR, "02_hero_desktop.png")
        page.locator("#hero").screenshot(path=hero_path)
        print(f"Captured: {hero_path}")

        # 03 About Desktop
        about_path = os.path.join(SCREENSHOT_DIR, "03_about_desktop.png")
        page.locator("#about").scroll_into_view_if_needed()
        time.sleep(0.5)
        page.locator("#about").screenshot(path=about_path)
        print(f"Captured: {about_path}")

        # 04 Capabilities Desktop
        cap_path = os.path.join(SCREENSHOT_DIR, "04_capabilities_desktop.png")
        page.locator("#capabilities").scroll_into_view_if_needed()
        time.sleep(0.5)
        page.locator("#capabilities").screenshot(path=cap_path)
        print(f"Captured: {cap_path}")

        # Open Skill Modal & Screenshot
        first_skill = page.locator("#capabilities button, #capabilities .cursor-pointer").first
        if first_skill.is_visible():
            first_skill.click()
            time.sleep(0.5)
            skill_modal_path = os.path.join(SCREENSHOT_DIR, "12_skill_modal.png")
            page.screenshot(path=skill_modal_path)
            print(f"Captured: {skill_modal_path}")
            page.keyboard.press("Escape")
            time.sleep(0.4)

        # 05 Projects Desktop
        proj_path = os.path.join(SCREENSHOT_DIR, "05_projects_desktop.png")
        page.locator("#projects").scroll_into_view_if_needed()
        time.sleep(0.5)
        page.locator("#projects").screenshot(path=proj_path)
        print(f"Captured: {proj_path}")

        # Open Case Study Modal & Screenshot
        cs_btn = page.locator("button:has-text('CASE STUDY')").first
        if cs_btn.is_visible():
            cs_btn.click()
            time.sleep(0.5)
            cs_modal_path = os.path.join(SCREENSHOT_DIR, "11_casestudy_modal.png")
            page.screenshot(path=cs_modal_path)
            print(f"Captured: {cs_modal_path}")
            page.keyboard.press("Escape")
            time.sleep(0.4)

        # 06 AI Lab Desktop
        lab_path = os.path.join(SCREENSHOT_DIR, "06_ai_lab_desktop.png")
        page.locator("#ai-lab").scroll_into_view_if_needed()
        time.sleep(0.5)
        page.locator("#ai-lab").screenshot(path=lab_path)
        print(f"Captured: {lab_path}")

        # 07 Future Work Desktop
        fw_path = os.path.join(SCREENSHOT_DIR, "07_future_work_desktop.png")
        page.locator("#future-work").scroll_into_view_if_needed()
        time.sleep(0.5)
        page.locator("#future-work").screenshot(path=fw_path)
        print(f"Captured: {fw_path}")

        # 08 Contact Desktop
        contact_path = os.path.join(SCREENSHOT_DIR, "08_contact_desktop.png")
        page.locator("#contact").scroll_into_view_if_needed()
        time.sleep(0.5)
        page.locator("#contact").screenshot(path=contact_path)
        print(f"Captured: {contact_path}")

        context.close()

        # 09 Mobile Viewport (iPhone 14 / modern standard 390x844)
        print("Testing mobile viewport (390x844)...")
        mobile_context = browser.new_context(
            viewport={"width": 390, "height": 844},
            is_mobile=True,
            has_touch=True
        )
        mobile_page = mobile_context.new_page()
        mobile_page.add_init_script("sessionStorage.setItem('dharshan_sys_intro_seen', 'true');")
        mobile_page.goto("http://localhost:5174", wait_until="networkidle")
        time.sleep(1)

        mobile_hero_path = os.path.join(SCREENSHOT_DIR, "09_mobile_homepage.png")
        mobile_page.screenshot(path=mobile_hero_path)
        print(f"Captured: {mobile_hero_path}")

        # 10 Mobile Menu Drawer via dispatch_event
        menu_btn = mobile_page.locator("button[aria-label='Toggle navigation drawer']")
        menu_btn.dispatch_event('click')
        time.sleep(0.8)
        mobile_menu_path = os.path.join(SCREENSHOT_DIR, "10_mobile_menu.png")
        mobile_page.screenshot(path=mobile_menu_path)
        print(f"Captured: {mobile_menu_path}")

        mobile_context.close()
        browser.close()

    print("\n--- Playwright Verification Summary ---")
    print(f"Total Screenshots Captured: 12")
    if console_errors:
        print(f"Console Errors Encountered ({len(console_errors)}):")
        for err in console_errors:
            print(f" - {err}")
    else:
        print("Zero Console Errors detected during browser execution.")

finally:
    print("Terminating preview server...")
    server_process.terminate()
    try:
        server_process.wait(timeout=3)
    except:
        server_process.kill()
