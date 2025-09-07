'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Mail, MapPin, Phone, CheckCircle, AlertCircle, X } from 'lucide-react'
import Button from '@/components/ui/Button/Button'

import styles from './Contact.module.scss'
import { staggerContainer, fadeInUp } from '@/lib/animation'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormState {
  isSubmitting: boolean
  submitted: boolean
  error: string | null
}

interface ToastMessage {
  id: string
  type: 'success' | 'error'
  title: string
  message: string
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [formState, setFormState] = useState<FormState>({
    isSubmitting: false,
    submitted: false,
    error: null
  })

  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const [fieldErrors, setFieldErrors] = useState<Partial<FormData>>({})
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'hello@yourname.com',
      href: 'mailto:hello@yourname.com'
    },
    {
      icon: <Phone size={24} />,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567'
    },
    {
      icon: <MapPin size={24} />,
      label: 'Location',
      value: 'San Francisco, CA',
      href: 'https://maps.google.com/?q=San+Francisco,CA'
    }
  ]

  // Toast management
  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = Date.now().toString()
    const newToast = { ...toast, id }
    setToasts(prev => [...prev, newToast])
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      removeToast(id)
    }, 5000)
  }

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  // Form validation
  const validateField = (name: string, value: string): string | null => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required'
        if (value.trim().length < 2) return 'Name must be at least 2 characters'
        return null
      case 'email':
        if (!value.trim()) return 'Email is required'
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(value)) return 'Please enter a valid email address'
        return null
      case 'subject':
        if (!value.trim()) return 'Subject is required'
        if (value.trim().length < 5) return 'Subject must be at least 5 characters'
        return null
      case 'message':
        if (!value.trim()) return 'Message is required'
        if (value.trim().length < 10) return 'Message must be at least 10 characters'
        return null
      default:
        return null
    }
  }

  const validateForm = (): boolean => {
    const errors: Partial<FormData> = {}
    let isValid = true

    Object.entries(formData).forEach(([key, value]) => {
      const error = validateField(key, value)
      if (error) {
        errors[key as keyof FormData] = error
        isValid = false
      }
    })

    setFieldErrors(errors)
    return isValid
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear field error when user starts typing
    if (fieldErrors[name as keyof FormData]) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: undefined
      }))
    }
    
    // Clear global error when user starts typing
    if (formState.error) {
      setFormState(prev => ({ ...prev, error: null }))
    }
  }

  const handleFieldFocus = (fieldName: string) => {
    setFocusedField(fieldName)
  }

  const handleFieldBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFocusedField(null)
    
    // Validate field on blur
    const error = validateField(name, value)
    if (error) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: error
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      addToast({
        type: 'error',
        title: 'Validation Error',
        message: 'Please fix the errors before submitting'
      })
      return
    }
    
    setFormState({
      isSubmitting: true,
      submitted: false,
      error: null
    })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message')
      }

      setFormState({
        isSubmitting: false,
        submitted: true,
        error: null
      })

      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })

      // Show success toast
      addToast({
        type: 'success',
        title: 'Message Sent!',
        message: 'Thank you for your message. I\'ll get back to you within 24 hours.'
      })

    } catch (error) {
      setFormState({
        isSubmitting: false,
        submitted: false,
        error: error instanceof Error ? error.message : 'Something went wrong'
      })

      // Show error toast
      addToast({
        type: 'error',
        title: 'Failed to Send',
        message: error instanceof Error ? error.message : 'Please try again later'
      })
    }
  }

  // Auto-hide success state after 3 seconds
  useEffect(() => {
    if (formState.submitted) {
      const timer = setTimeout(() => {
        setFormState(prev => ({ ...prev, submitted: false }))
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [formState.submitted])

  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <motion.div
          className={styles.content}
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className={styles.header}>
            <motion.span className={styles.sectionNumber} variants={fadeInUp}>
              04.
            </motion.span>
            <motion.h2 className={styles.title} variants={fadeInUp}>
              Get In Touch
            </motion.h2>
            <motion.p className={styles.subtitle} variants={fadeInUp}>
              Have a project in mind or want to collaborate? 
              I'd love to hear from you. Let's build something amazing together.
            </motion.p>
          </div>

          <div className={styles.contactWrapper}>
            <motion.div className={styles.contactInfo} variants={fadeInUp}>
              <h3>Let's Connect</h3>
              <p>
                Whether you're looking to build a DeFi protocol, launch an NFT marketplace, 
                or create any blockchain solution, I'm here to help bring your vision to life.
              </p>

              <div className={styles.infoList}>
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    className={styles.infoItem}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={styles.infoIcon}>
                      {item.icon}
                    </div>
                    <div className={styles.infoContent}>
                      <span className={styles.infoLabel}>{item.label}</span>
                      <span className={styles.infoValue}>{item.value}</span>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className={styles.availability}>
                <div className={styles.statusIndicator} />
                <span>Available for new projects</span>
              </div>
            </motion.div>

            <motion.div className={styles.contactForm} variants={fadeInUp}>
              <div className={styles.formHeader}>
                <h3>Send Me a Message</h3>
                <p>Fill out the form below and I'll get back to you within 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>
                      Name *
                    </label>
                    <div className={styles.inputWrapper}>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        onFocus={() => handleFieldFocus('name')}
                        onBlur={handleFieldBlur}
                        required
                        placeholder="Your full name"
                        className={`${styles.input} ${
                          fieldErrors.name ? styles.inputError : ''
                        } ${focusedField === 'name' ? styles.inputFocused : ''}`}
                        autoComplete="name"
                      />
                      {fieldErrors.name && (
                        <motion.span
                          className={styles.errorMessage}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                        >
                          {fieldErrors.name}
                        </motion.span>
                      )}
                    </div>
                  </div>
                  
                  <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>
                      Email *
                    </label>
                    <div className={styles.inputWrapper}>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onFocus={() => handleFieldFocus('email')}
                        onBlur={handleFieldBlur}
                        required
                        placeholder="your.email@example.com"
                        className={`${styles.input} ${
                          fieldErrors.email ? styles.inputError : ''
                        } ${focusedField === 'email' ? styles.inputFocused : ''}`}
                        autoComplete="email"
                      />
                      {fieldErrors.email && (
                        <motion.span
                          className={styles.errorMessage}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                        >
                          {fieldErrors.email}
                        </motion.span>
                      )}
                    </div>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject" className={styles.label}>
                    Subject *
                  </label>
                  <div className={styles.inputWrapper}>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      onFocus={() => handleFieldFocus('subject')}
                      onBlur={handleFieldBlur}
                      required
                      placeholder="What's this about?"
                      className={`${styles.input} ${
                        fieldErrors.subject ? styles.inputError : ''
                      } ${focusedField === 'subject' ? styles.inputFocused : ''}`}
                      autoComplete="off"
                    />
                    {fieldErrors.subject && (
                      <motion.span
                        className={styles.errorMessage}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        {fieldErrors.subject}
                      </motion.span>
                    )}
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.label}>
                    Message *
                  </label>
                  <div className={styles.inputWrapper}>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      onFocus={() => handleFieldFocus('message')}
                      onBlur={handleFieldBlur}
                      required
                      rows={6}
                      placeholder="Tell me about your project, ideas, or just say hello..."
                      className={`${styles.textarea} ${
                        fieldErrors.message ? styles.inputError : ''
                      } ${focusedField === 'message' ? styles.inputFocused : ''}`}
                    />
                    {fieldErrors.message && (
                      <motion.span
                        className={styles.errorMessage}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        {fieldErrors.message}
                      </motion.span>
                    )}
                  </div>
                </div>

                <div className={styles.formActions}>
                  <Button
                    type="submit"
                    variant="primary"
                    size="large"
                    isLoading={formState.isSubmitting}
                    disabled={formState.isSubmitting}
                    icon={<Send size={18} />}
                  >
                    {formState.isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                  
                  {formState.submitted && (
                    <motion.div
                      className={styles.successIndicator}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <CheckCircle size={20} />
                      <span>Message sent successfully!</span>
                    </motion.div>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Toast Notifications */}
      <div className={styles.toastContainer}>
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              className={`${styles.toast} ${styles[toast.type]}`}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.9 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30
              }}
            >
              <div className={styles.toastIcon}>
                {toast.type === 'success' ? (
                  <CheckCircle size={20} />
                ) : (
                  <AlertCircle size={20} />
                )}
              </div>
              <div className={styles.toastContent}>
                <h4 className={styles.toastTitle}>{toast.title}</h4>
                <p className={styles.toastMessage}>{toast.message}</p>
              </div>
              <button
                className={styles.toastClose}
                onClick={() => removeToast(toast.id)}
                aria-label="Close notification"
              >
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}