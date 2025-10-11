import emailjs from "@emailjs/browser";

// Initialize EmailJS with your public key
emailjs.init(import.meta.env.VITE_EMAIL_JS_PUBLIC_KEY); // Replace with your actual EmailJS public key in .env

// Function to send welcome email directly to the subscriber
export async function sendWelcomeEmail(userEmail) {
    const emailParams = {
        to_name: "Valued User",
        to_email: userEmail,
        from_name: "FlexiFile Team"
    };

    try {
        await emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, emailParams);
        console.log("Welcome email sent successfully to subscriber.");
    } catch (error) {
        console.error("Failed to send welcome email:", error);
    }
}