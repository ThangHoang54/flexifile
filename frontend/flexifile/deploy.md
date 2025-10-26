# Your Render Build Command 🚀
This is the most important part. In your Render service settings, set the Build Command to this:

```bash
pip install -r requirements.txt && playwright install --with-deps
```
This command tells Render to first install your Python libraries (`pip`), and then install the Playwright browser with its necessary dependencies (`playwright install --with-deps`). This is the key to making it work on deployment.