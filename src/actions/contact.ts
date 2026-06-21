"use server";

export async function submitContact(prevState: unknown, formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  if (!name || !email || !message) {
    return { error: "All fields are required." };
  }

  // Simulate network delay for sending email
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Here you would integrate with Resend, Formspree, SendGrid, etc.
  console.log(`[Contact Form Submitted] From: ${name} (${email}) - ${message}`);

  return { success: "Message sent successfully! We'll be in touch soon." };
}
