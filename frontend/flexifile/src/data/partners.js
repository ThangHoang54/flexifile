const cloudinaryBase = import.meta.env.VITE_CLOUDINARY_BASE;

export const partnersData = {
    greeting: "Trusted Partners",
    name: "Trusted by Industry Leaders", 
    description: "Join thousands of companies who trust FlexiFile for their file conversion needs. Fast, secure, and reliable.",
    partner: [
        { name: "CloudConvert", logo: `${cloudinaryBase}cloudconvert_lzjxhp.jpg`, url: "https://cloudconvert.com/", description: "A versatile online file conversion service that supports over 200 formats with secure, high-quality processing." },
        { name: "PDF Candy", logo: `${cloudinaryBase}v1761573603/pdf-candy_aa2og1.jpg`, url: "https://pdfcandy.com/", description: "An all-in-one PDF toolkit offering free tools to convert, merge, split, compress, and edit PDF documents." },
        { name: "Internxt", logo: `${cloudinaryBase}v1761573603/internxt_yo9y2d.jpg`, url: "https://internxt.com/", description: "A privacy-first cloud storage provider that encrypts files end-to-end, ensuring security and complete user control." },
        { name: "Adobe Acrobat", logo: `${cloudinaryBase}v1761573603/adobe_tkhhxi.jpg`, url: "https://www.adobe.com/vn_vi/acrobat.html", description: "The industry-leading PDF solution trusted worldwide for creating, editing, signing, and sharing documents seamlessly." }
    ],
};