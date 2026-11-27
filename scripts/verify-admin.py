import time
import os
from playwright.sync_api import sync_playwright

SCREENSHOT_DIR = r"D:\Antigravity-Workspace\dharshan-portfolio\artifacts\screenshots"
os.makedirs(SCREENSHOT_DIR, exist_ok=True)

console_errors = []

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(viewport={"width": 1440, "height": 900})
    page = context.new_page()
    page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)

    # 1. Navigate directly to #admin
    print("Navigating to http://localhost:5173/#admin...")
    page.goto("http://localhost:5173/#admin", wait_until="networkidle")
    time.sleep(1)

    # Capture 13_admin_security_gate.png
    gate_path = os.path.join(SCREENSHOT_DIR, "13_admin_security_gate.png")
    page.screenshot(path=gate_path)
    print(f"Captured: {gate_path}")

    # 2. Click 1-click owner verification or type passkey
    unlock_btn = page.locator("button:has-text('[1-CLICK OWNER VERIFICATION]')")
    if unlock_btn.is_visible():
        unlock_btn.click()
    else:
        page.fill("input[type='password']", "DHARSHAN_SYS_2027")
        page.click("button:has-text('AUTHENTICATE')")

    time.sleep(1.2)

    # Capture 14_admin_studio_identity.png
    studio_path = os.path.join(SCREENSHOT_DIR, "14_admin_studio_identity.png")
    page.screenshot(path=studio_path)
    print(f"Captured: {studio_path}")

    # 3. Switch to FEATURED PROJECTS tab
    proj_tab = page.locator("button:has-text('FEATURED PROJECTS')")
    if proj_tab.is_visible():
        proj_tab.click()
        time.sleep(0.6)
        proj_studio_path = os.path.join(SCREENSHOT_DIR, "15_admin_studio_projects.png")
        page.screenshot(path=proj_studio_path)
        print(f"Captured: {proj_studio_path}")

    # 4. Switch to RAW JSON / EXPORT tab
    json_tab = page.locator("button:has-text('RAW JSON / EXPORT')")
    if json_tab.is_visible():
        json_tab.click()
        time.sleep(0.6)
        json_studio_path = os.path.join(SCREENSHOT_DIR, "16_admin_studio_raw_json.png")
        page.screenshot(path=json_studio_path)
        print(f"Captured: {json_studio_path}")

    context.close()
    browser.close()

print("\n--- Admin Studio Playwright Verification Summary ---")
print(f"Console Errors Encountered ({len(console_errors)}):")
for err in console_errors:
    print(f" - {err}")

if not console_errors:
    print("PASS: Zero console errors detected during Admin Studio operation.")
