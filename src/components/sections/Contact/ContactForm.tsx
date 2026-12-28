'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';

// Form Validation Schema
const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    message: z.string().min(10, 'Message must be at least 10 characters').max(1000, 'Keep it under 1000 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = async (data: ContactFormData) => {
        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
            if (!formspreeId) {
                console.warn('NEXT_PUBLIC_FORMSPREE_ID is not configured.');
                setSubmitStatus('error');
                return;
            }

            const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                setSubmitStatus('success');
                reset(); // Clear the form
            } else {
                setSubmitStatus('error');
            }
        } catch (err) {
            console.error('Submit error:', err);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);

            // Reset success/error message after 5 seconds
            setTimeout(() => setSubmitStatus('idle'), 5000);
        }
    };

    return (
        <div
            className="contact-form-container"
            style={{
                width: '100%',
                maxWidth: '500px',
                margin: '0 auto',
                position: 'relative',
                zIndex: 10,
                background: 'rgba(15, 15, 20, 0.6)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid var(--color-border)',
                borderRadius: '16px',
                padding: '2.5rem',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            }}
        >
            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                {/* Name Field */}
                <div className="input-group" style={{ position: 'relative' }}>
                    <input
                        {...register('name')}
                        id="name"
                        placeholder=" "
                        style={{
                            width: '100%',
                            background: 'transparent',
                            border: 'none',
                            borderBottom: '1px solid var(--color-border)',
                            color: 'var(--color-text)',
                            padding: '0.5rem 0',
                            fontSize: '1rem',
                            outline: 'none',
                            fontFamily: 'var(--font-sans)',
                            transition: 'border-color 0.3s'
                        }}
                    />
                    <label htmlFor="name" className="floating-label">Name</label>
                    {errors.name && (
                        <span style={{ color: 'var(--color-pink)', fontSize: '0.75rem', position: 'absolute', bottom: '-1.25rem', left: 0 }}>
                            {errors.name.message}
                        </span>
                    )}
                    <div className="underline-focus" />
                </div>

                {/* Email Field */}
                <div className="input-group" style={{ position: 'relative' }}>
                    <input
                        {...register('email')}
                        id="email"
                        type="email"
                        placeholder=" "
                        style={{
                            width: '100%',
                            background: 'transparent',
                            border: 'none',
                            borderBottom: '1px solid var(--color-border)',
                            color: 'var(--color-text)',
                            padding: '0.5rem 0',
                            fontSize: '1rem',
                            outline: 'none',
                            fontFamily: 'var(--font-sans)'
                        }}
                    />
                    <label htmlFor="email" className="floating-label">Email</label>
                    {errors.email && (
                        <span style={{ color: 'var(--color-pink)', fontSize: '0.75rem', position: 'absolute', bottom: '-1.25rem', left: 0 }}>
                            {errors.email.message}
                        </span>
                    )}
                    <div className="underline-focus" />
                </div>

                {/* Message Field */}
                <div className="input-group" style={{ position: 'relative' }}>
                    <textarea
                        {...register('message')}
                        id="message"
                        placeholder=" "
                        rows={4}
                        style={{
                            width: '100%',
                            background: 'transparent',
                            border: 'none',
                            borderBottom: '1px solid var(--color-border)',
                            color: 'var(--color-text)',
                            padding: '0.5rem 0',
                            fontSize: '1rem',
                            outline: 'none',
                            fontFamily: 'var(--font-sans)',
                            resize: 'none',
                        }}
                    />
                    <label htmlFor="message" className="floating-label">Message</label>
                    {errors.message && (
                        <span style={{ color: 'var(--color-pink)', fontSize: '0.75rem', position: 'absolute', bottom: '-1.25rem', left: 0 }}>
                            {errors.message.message}
                        </span>
                    )}
                    <div className="underline-focus" />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary"
                    style={{
                        marginTop: '1rem',
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'center',
                        opacity: isSubmitting ? 0.7 : 1,
                        cursor: isSubmitting ? 'wait' : 'pointer'
                    }}
                >
                    {isSubmitting ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span className="spinner" />
                            Executing...
                        </span>
                    ) : 'init(Handshake)'}
                </button>

                {/* Status Messages */}
                <AnimatePresence mode="wait">
                    {submitStatus === 'success' && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            style={{
                                background: 'rgba(0, 250, 154, 0.1)',
                                border: '1px solid rgba(0, 250, 154, 0.3)',
                                color: 'var(--color-mint)',
                                padding: '1rem',
                                borderRadius: '8px',
                                textAlign: 'center',
                                fontSize: '0.9rem',
                            }}
                        >
                            200 OK — Transmission received.
                        </motion.div>
                    )}

                    {submitStatus === 'error' && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            style={{
                                background: 'rgba(255, 51, 102, 0.1)',
                                border: '1px solid rgba(255, 51, 102, 0.3)',
                                color: 'var(--color-pink)',
                                padding: '1rem',
                                borderRadius: '8px',
                                textAlign: 'center',
                                fontSize: '0.9rem',
                            }}
                        >
                            500 Internal Error — Something went wrong. Try reaching out on LinkedIn instead.
                        </motion.div>
                    )}
                </AnimatePresence>

            </form>

            {/* Embedded CSS for floating labels and underline animations */}
            <style jsx>{`
        .input-group input:focus ~ .underline-focus,
        .input-group textarea:focus ~ .underline-focus {
          transform: scaleX(1);
        }
        
        .underline-focus {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--color-cyan);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 0 10px var(--color-cyan);
        }

        .floating-label {
          position: absolute;
          left: 0;
          top: 0.5rem;
          color: var(--color-text-muted);
          font-family: var(--font-mono);
          font-size: 0.9rem;
          pointer-events: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* 
          When input has focus OR when the input is NOT displaying its placeholder 
          (meaning it has text in it), we move the label up and shrink it.
          The space " " placeholder allows :placeholder-shown to work effectively.
        */
        .input-group input:focus + .floating-label,
        .input-group input:not(:placeholder-shown) + .floating-label,
        .input-group input:-webkit-autofill + .floating-label,
        .input-group textarea:focus + .floating-label,
        .input-group textarea:not(:placeholder-shown) + .floating-label,
        .input-group textarea:-webkit-autofill + .floating-label {
          transform: translateY(-1.5rem);
          font-size: 0.75rem;
          color: var(--color-cyan);
        }

        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-radius: 50%;
          border-top-color: #fff;
          animation: spin 1s ease-in-out infinite;
        }

        /* 
          Chrome/Safari Autofill Stylings
          Browsers force a white/yellow background on autofilled inputs.
          This hack uses a massive internal box-shadow to override it.
        */
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus,
        textarea:-webkit-autofill,
        textarea:-webkit-autofill:hover,
        textarea:-webkit-autofill:focus {
          -webkit-text-fill-color: var(--color-text);
          -webkit-box-shadow: 0 0 0px 1000px #0f0f14 inset;
          transition: background-color 5000s ease-in-out 0s;
          caret-color: var(--color-text);
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
}
