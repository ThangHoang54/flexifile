import os, time

def cleanup_file(path: str):
    """Delete temporary file safely"""
    try:
        if os.path.exists(path):
            os.remove(path)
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
