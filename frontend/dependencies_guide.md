# Project Dependencies Guide: Windows & macOS

This guide outlines the Python libraries from `requirements.txt` that depend on external, non-Python tools to function.

**Tip for macOS Developers:** Almost all dependencies can be installed via [Homebrew](https://brew.sh/). We recommend installing it first.

## 1. Platform-Specific Incompatibility

This library has different behavior depending on your operating system.

### `gunicorn`

* **What it's for:** A robust, production-grade process manager for your web application.

* **The Issue:** `gunicorn` is built for Unix-like systems and **does not run on Windows** as it relies on system features that Windows doesn't have.

#### **For Windows Developers**

* **Action:** Do not use `gunicorn`. You will use `uvicorn` directly to run your server.

* **Development Command:**
```bash
# Run the server directly with uvicorn
uvicorn main:app --host 127.0.0.1 --port 8001 --reload
```

#### **For macOS Developers**

* **Action:** `gunicorn` will work perfectly.
* **Production-style Command:**
```bash
# Run uvicorn workers managed by gunicorn
gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app
```

## 2. Libraries Requiring External Tools

These libraries are Python "wrappers" that will not work until the underlying tool is installed on your system.

### `pypandoc`

* **External Tool:** **Pandoc**
* **What it's for:** A "universal document converter" used to convert formats like DOCX, Markdown, HTML, etc.
* **macOS Installation:**
```bash
brew install pandoc
```

* **Windows Installation:**

1. Download the **`.msi` installer** from the [Pandoc website](https://pandoc.org/installing.html).
2. Run the installer.
3. **Crucial Step:** Ensure the checkbox "Add Pandoc to path" is **checked** during installation.

### `wand`

* **External Tool:** **ImageMagick**
* **What it's for:** A powerful image processing suite used for complex conversions and manipulations (e.g., formats, effects, resizing).
* **macOS Installation:**
```bash
brew install imagemagick
```

* **Windows Installation:**

1. Download the latest **`.exe` installer** from the [ImageMagick website](https://imagemagick.org/script/download.php) (e.g., `ImageMagick-....-HDRI-x64-DLL.exe`).
2. Run the installer.
3. **Crucial Step:** Ensure the checkbox "Add application directory to your system path" is **checked** during installation.

### `ffmpeg-python`

* **External Tool:** **FFmpeg**
* **What it's for:** The standard for all audio and video conversion (transcoding), manipulation, and streaming.
* **macOS Installation:**
```bash
brew install ffmpeg
```
* **Windows Installation:**
This is the most manual process and requires editing your System PATH.

1. Download the "full build" **`.zip` file** from [ffmpeg.org](https://www.google.com/search?q=https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-full.7z) (or a similar build).
2. Create a folder for it (e.g., `C:\ffmpeg`).
3. Extract the contents of the `.zip` file into `C:\ffmpeg`. You should now have a `C:\ffmpeg\bin` folder containing `ffmpeg.exe`.
4. **Add to PATH:** You must add this `bin` folder to your System Environment Variables.

   * Press `Win` + `R`, type `sysdm.cpl ,3`, and press Enter.
   * Click "Environment Variables...".
   * Under "System variables," find and select "Path," then click "Edit."
   * Click "New" and paste in the full path: `C:\ffmpeg\bin`
   * Click "OK" on all windows to save.
   * Close and re-open your terminal for the change to take effect.

### `playwright`

* **External Tool:** **Headless Browser Binaries** (Chromium, Firefox, WebKit)
* **What it's for:** Renders web pages (like HTML) in a real browser to convert them to PDFs or images with perfect fidelity.
* **macOS & Windows Installation:**
This is a two-step process.

1. Install the Python library: `pip install playwright`
2. Run the post-install script to download the browsers:

   ```
   playwright install
   ```

### `rarfile`

* **External Tool:** **`unrar` executable**
* **What it'.s for:** Allows Python to extract files from `.rar` archives.
* **macOS Installation:**
```bash
brew install unrar
```
* **Windows Installation:**

1. Download the "UnRAR" **`.exe` file** for Windows from [RARLAB](https://www.google.com/search?q=https://www.rarlab.com/rar/unrarw32.exe) (or [this page](https://www.rarlab.com/rar_add.htm)).
2. Place `UnRAR.exe` in a directory that is **already in your System PATH**.
3. **Easiest Method:** Place `UnRAR.exe` in the same directory as your `python.exe` (your virtual environment's `Scripts` folder or your main Python `Scripts` folder).

### `docx2pdf`

* **External Tool:** **Microsoft Word** or **LibreOffice**
* **What it's for:** Uses a real office suite's conversion engine to create the most accurate PDF from a DOCX file.
* **macOS Installation:**
* You must have **Microsoft Word** installed.
* *Alternatively*, if you don't have Word, you can install **LibreOffice**:
  ```
  brew install --cask libreoffice
  ```
* **Windows Installation:**
* You must have **Microsoft Word** installed and activated. The library will not work without it.

### Inkscape

* **External Tool:** **Inkscape**
* **What it's for:** A powerful open-source vector graphics editor. In a backend context, its command-line interface (CLI) is used for high-fidelity conversions of vector formats, especially `.svg` (e.g., SVG to PDF, SVG to PNG).
* **macOS Installation:**
    ```bash
    # This installs the full app, including the CLI tool
    brew install --cask inkscape
    ```
* **Windows Installation:**
    1.  Download the **`.msi` installer** from the [Inkscape website](https://inkscape.org/release/inkscape-1.3.2/windows/64-bit/).
    2.  Run the installer.
    3.  **Crucial Step:** During installation, ensure the component for **"Command Line Interface"** is selected (it usually is by default).
    4.  **Add to PATH:** The installer *should* add Inkscape to your PATH. If it doesn't, you must manually add the `bin` directory of your Inkscape installation (e.g., `C:\Program Files\Inkscape\bin`) to your System Environment Variables, just like the `ffmpeg` example.

### Calibre

* **External Tool:** **Calibre**
* **What it's for:** An e-book management suite. Its powerful `ebook-convert` command-line tool is used for converting between e-book formats (e.g., EPUB, MOBI, AZW3, PDF).
* **macOS Installation:**
    ```bash
    # This installs the full app
    brew install --cask calibre
    ```
    **PATH Setup (Important):** The Homebrew Cask installation does **not** automatically add the CLI tools to your PATH. You must add them manually.
    1.  Find the tools directory: `/Applications/calibre.app/Contents/MacOS/`
    2.  Add this directory to your shell's PATH (e.g., in `.zshrc` or `.bash_profile`):
        ```bash
        export PATH="$PATH:/Applications/calibre.app/Contents/MacOS/"
        ```
    3.  Alternatively, you can create symbolic links to a directory already in your PATH (e.g., `/usr/local/bin`):
        ```bash
        ln -s /Applications/calibre.app/Contents/MacOS/ebook-convert /usr/local/bin/ebook-convert
        ```

* **Windows Installation:**
    1.  Download the **installer** from the [Calibre website](https://calibre-ebook.com/download_windows).
    2.  Run the installer.
    3.  **Crucial Step:** During installation, ensure you are on the "Installation Options" page and that the option **"Add calibre to the system path for command line usage"** is **checked**.
    4.  If you miss this step, you must manually add the Calibre installation directory (e.g., `C:\Program Files\Calibre2`) to your System Environment Variables, just like the `ffmpeg` example.