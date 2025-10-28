import os, time, shutil
from playwright.sync_api import sync_playwright

def cleanup_file(path: str):
    """Delete temporary file safely"""
    try:
        if os.path.exists(path):
            os.remove(path)
    except Exception as e:
        print(f"Error cleaning up file {path}: {e}")

def cleanup_dir(path: str):
    """Delete a directory recursively safely"""
    try:
        shutil.rmtee(path, ignore_errors=True)
    except Exception as e:
        print(f"Error cleaning up file {path}: {e}")

def cleanup_media_file(path: str):
    """Safely delete temporary files with a retry delay (Windows-safe)."""
    for _ in range(5):
        try:
            if os.path.exists(path):
                os.remove(path)
            break
        except PermissionError:
            time.sleep(0.2)  # wait 200ms and retry
        except Exception as e:
            print(f"Error cleaning up file {path}: {e}")
            break

# Create a SYNC function for the blocking code
def run_playwright_conversion(html_content: str, output_path: str):
    """
    This is a blocking (sync) function that runs Playwright.
    It's designed to be called in a separate thread.
    """
    print(f"MD→PDF Step 2 (HTML→PDF) using Playwright [in thread]")
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.set_content(html_content)
        page.pdf(
            path=output_path,
            format='A4',
            print_background=True,
            margin={'top': '1in', 'right': '1in', 'bottom': '1in', 'left': '1in'}
        )
        browser.close()
    print(f"Playwright thread complete")
