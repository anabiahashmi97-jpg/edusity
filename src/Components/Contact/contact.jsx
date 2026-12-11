import React from 'react'
import './contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {
    const [result, setResult] = React.useState('')
    const [isSubmitting, setIsSubmitting] = React.useState(false)

    React.useEffect(() => {
        if (document.getElementById('web3forms-captcha-script')) return

        const script = document.createElement('script')
        script.id = 'web3forms-captcha-script'
        script.src = 'https://web3forms.com/client/script.js'
        script.async = true
        document.body.appendChild(script)
    }, [])

    const handleSubmit = async (event) => {
        event.preventDefault()

        const form = event.currentTarget
        const formData = new FormData(form)
        formData.append('access_key', 'c66f9dd5-264c-4250-ad15-d93dd02f0238')

        setIsSubmitting(true)
        setResult('Sending your message...')

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            })
            const data = await response.json()

            if (!response.ok || !data.success) {
                setResult(data.message || 'Unable to send your message. Please try again.')
                return
            }

            setResult('Your message was sent successfully.')
            form.reset()
        } catch {
            setResult('Unable to send your message right now. Please check your connection and try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="contact">
            <div className="contact-col">
                <h3>Send us a message <img src={msg_icon} alt="" /></h3>
                <p>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
                <ul>
                    <li><img src={mail_icon} alt="" />Contact@anabiahashmi.dev</li>
                    <li><img src={phone_icon} alt="" />+1 123-456-7890</li>
                    <li><img src={location_icon} alt="" />77 Massachusetts Ave, Cambridge
                        MA 02139, United States</li>
                </ul>
            </div>
            <div className="contact-col">
                <form onSubmit={handleSubmit}>
                    <label htmlFor="contact-name">Your name</label>
                    <input id="contact-name" type="text" name="name" placeholder="Enter your name" required />

                    <label htmlFor="contact-phone">Phone Number</label>
                    <input id="contact-phone" type="tel" name="phone" placeholder="Enter your mobile number" required />

                    <label htmlFor="contact-email">Your Email</label>
                    <input id="contact-email" type="email" name="email" placeholder="Enter your email id" required />

                    <label htmlFor="contact-message">Write your messages here</label>
                    <textarea id="contact-message" name="message" rows="6" placeholder="Enter your message" required />

                    <div className="h-captcha" data-captcha="true" />

                    <button type="submit" className="btn dark-btn" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : 'Submit now'} <img src={white_arrow} alt="" />
                    </button>
                </form>
                <span className="contact-status" role="status" aria-live="polite">{result}</span>

            </div>
        </div>
    )
}

export default Contact