'use server'

/**
 * Handles the submission of the contact form.
 * In a real application, you would save this data to a database, send an email, etc.
 */
export async function submitContactForm(prevState: any, formData: FormData) {
  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 1500))

  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const subject = formData.get('subject') as string
  const message = formData.get('message') as string

  // Basic validation
  if (!name || !email || !subject || !message) {
    return {
      success: false,
      message: 'All fields are required.',
    }
  }

  // Log the data (in a real app, this would be database insertion, email sending, etc.)
  console.log('Contact Form Submission:', { name, email, subject, message })

  return {
    success: true,
    message: 'Your message has been sent successfully!',
  }
}
