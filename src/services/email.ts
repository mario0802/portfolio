const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

export interface ContactMessage {
    name: string;
    email: string;
    message: string;
}

/** Sends the contact form through EmailJS. Throws when the request fails. */
export const sendContactMessage = async (message: ContactMessage): Promise<void> => {
    const response = await fetch(EMAILJS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
            template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            user_id: import.meta.env.VITE_EMAILJS_USER_ID,
            template_params: message,
        }),
    });

    if (!response.ok) {
        throw new Error(`EmailJS responded with ${response.status}`);
    }
};
