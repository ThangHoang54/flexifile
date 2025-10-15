<p align="center">
  <img src="/frontend/flexifile/public/FlexiFile-Logo.png" width="200"/>
</p>

<h1 align="center"> FlexiFile </h1>

**FlexiFile** was built to address the frustration many users face with online file converters — hidden limits, paywalls, watermarks, and unclear data practices that turn a simple conversion into a barrier. With **students, professionals, and small businesses** needing quick, reliable, and secure file conversion daily, there’s a clear opportunity for a **transparent alternative**. 

FlexiFile fills this gap by offering a **free, web app** (React + Tailwind frontend, FastAPI backend) that converts **documents, images, audio, and video** without paid APIs, hidden restrictions, or watermarks. This approach makes file conversion **accessible, trustworthy, and extensible**, while also creating space for **community-driven growth and innovation**.

## ✨ Features

- 📂 **Convert Files Instantly** — Upload and convert between DOCX, PDF, TXT, and Markdown formats.  
- 🖼️ **Transform Images Easily** — Change image types like JPG, PNG, WebP, and GIF with just one click.  
- 🎧 **Convert Media Files** — Turn MP4 into MP3, AVI into MP3 and switch between AVI and MP4 seamlessly. 
- 🗜️ **Transform Archieve File** —  Compress or extract ZIP, TAR, and GZ files with fast, reliable performance.
- 🧭 **Discover Useful Articles** — Explore long-form content that explains supported formats, best practices, and conversion tips.  
- 📬 **Subscribe for Updates** — Receive a warm welcome email and stay informed with FlexiFile’s latest features.  
- ❓ **Find Quick Answers** — Browse the FAQ page to solve common questions and learn how to make the most of FlexiFile.  
- 🔒 **Enjoy Secure & Temporary Storage** — Your uploaded files are automatically deleted after 30 minutes to ensure privacy.  
- ⚡ **Experience a Fast & Ad-Free Platform** — No login, no distractions — just smooth, efficient file conversion.

## 🛠️ Teck Stack
- **Frontend**: React + TailwindCSS
- **Backend**: Python (FASTAPI)
- **Convertion Tool** (open-source, no paid APIs)

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=react,tailwindcss,js,fastapi,python"/>
  </a>
</p>

## 🚀 Setup and Installation

### Prerequisites
- Node.js (v18 or higher)
- Python (3.10 or higher)

### 1. Clone Repo
```bash
git clone https://github.com/ThangHoang54/FlexiFile.git
cd flexifile
```
### 2. Backend Setup (FastAPI)
```bash
cd backend
python -m venv vern # Create and activate a virtual environment
source venv/bin/activate  # (Window: .\venv\Scripts\Activate.ps1)
pip install -r ..\requirements.txt # Install Python dependencies
python main.py # Run the backend server
deactivate # deactivate venv
```
##### Dependencies (requirement.txt)
```txt
fastapi
uvicorn
pydantic
ffmpeg-python        # correct for Python wrapper of ffmpeg
python-multipart     # correct
pylibreoffice        # instead of "libreoffice"
wand                 # instead of "imagemagic" (Python bindings for ImageMagick)
pypandoc             # instead of "pandox" (Python bindings for Pandoc)
pillow               
```

### 3. Frontend Setup (React + Tailwind)
```bash
cd frontend/flexifile
npm install
npm install react react-dom react-router-dom # React & Router
npm install -D tailwindcss @tailwindcss/vite # Tailwind CSS (and its required tools)
npm install --save-dev terser
npm install @emailjs/browser # EmailJS (for sending welcome emails)
npm install lucide-react # Icons (Lucide React)
npm install framer-motion # For animations, hooks
npm run dev
```

### 📧 EmailJS Setup (Required for Subscription Feature)

To enable email functionality (e.g., sending a welcome email after subscription), you must set up your own EmailJS credentials.

**Step 1** — Create a .env file
Create a file named `.env` in the root directory (inside the `frontend/flexifile/` folder, outside the `src` folder), then add the following:
```.env
VITE_EMAIL_JS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
```
**Step 2** — Connect Keys in `frontend/flexifile/src/hooks/emailJS.js`
Make sure these environment variables are correctly referenced in the file on line 4 :

```javascript
emailjs.init(import.meta.env.VITE_EMAIL_JS_PUBLIC_KEY);
```
and line 15:
```javascript
await emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, emailParams);
```

> **Importance Notes (Vite + React)**
>> In **Vite + React**, environment variables must:
> - Begin with `VITE_`
> - Be accessed using the **exact same names** inside `import.meta.env`
> - Restart the dev server after modifying `.env` so changes take effect.

## 🔄 Quick Start Guide (Usage)
🎯 **Quick Start Guide**
1. **Open** the FlexiFile web app in your browser.  
2. **Select** the target format you want to convert to.  
3. **Upload** your file — simply drag and drop, or click to select from your device.  
4. **Start** the conversion and wait a few moments while FlexiFile processes your file.  
5. **Download** the converted file instantly once it’s ready. 

## 📂 Pages Overview (Routes)

The application is organized into a cohesive, easy-to-navigate site structure:

| Page Path | Purpose |
| :--- | :--- |
| **`/`** | **Homepage**: Introduces FlexiFile with a clean hero section, key highlights, and call-to-action to start file conversions. |
| **`/convert`** | **File Conversion Page**: Core functionality where users can upload and convert files between multiple formats. |
| **`/discover`** | **Discover Page**: Showcases document format comparisons, guides, and insights about different file types and conversion workflows. |
| **`/help`** | **Help & Support Page**: Provides FAQs, troubleshooting tips, and guidance on how to use FlexiFile effectively. |
| **`\*`** | **404 Not Found Page**: A custom, friendly error page with themed illustration and navigation back to the main site. |

## 🌐 Deployed Web URL


## 📹 Video Demonstration

**Demo video link** (<= 2 minutes): [FlexiFile-Demo](https://youtube/we)


## 👨‍💻 Author
**Hoang Minh Thang**
- 💼 LinkedIn: [@MinhThangHoang](www.linkedin.com/in/thanghoangm54)
- 🐙 GitHub: [@ThangHoang](https://github.com/ThangHoang54)

## 📄 License
Distributed under the MIT License. See LICENSE for more information.

## 🙌 Acknowledgements
This project relies on the work of several exellent open-sourse tool
- **FastAPI**, **React & TailwindCSS**
- **FFmeg**, **LibreOffice**, **Pandoc**, **ImageMagick/Pillow**
- The Python community for its amazing ecosystem
___