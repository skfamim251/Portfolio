import React, { useRef } from 'react'
import emailjs from 'emailjs-com'

export default function Contact() {
  const form = useRef()

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs.sendForm(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      form.current,
      'YOUR_PUBLIC_KEY'
    ).then(
      (result) => {
        alert('Message sent!')
      },
      (error) => {
        alert('Failed to send. Try again later.')
      }
    )
  }

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
      <form ref={form} onSubmit={sendEmail} className="space-y-4 max-w-md">
        <input type="text" name="user_name" placeholder="Your Name" className="w-full p-2 border rounded" required />
        <input type="email" name="user_email" placeholder="Your Email" className="w-full p-2 border rounded" required />
        <textarea name="message" placeholder="Your Message" className="w-full p-2 border rounded" required />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Send</button>
      </form>
    </div>
  )
}
