"use client";

import React, { useState } from "react";
import { Send, Mail, AlertCircle } from "lucide-react";
import { useTranslationSafe } from "@/hooks/useTranslationSafe";
import emailjs from 'emailjs-com';

interface ContactFormProps {
  className?: string;
}

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface TouchedFields {
  name: boolean;
  email: boolean;
  subject: boolean;
  message: boolean;
}

export function ContactForm({ className = "" }: ContactFormProps) {
  const { t } = useTranslationSafe();
  
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<TouchedFields>({
    name: false,
    email: false,
    subject: false,
    message: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Funciones de validación
  const validateName = (name: string): string | undefined => {
    if (!name.trim()) {
      return t('contact.form.validation.nameRequired');
    }
    if (name.trim().length < 2) {
      return t('contact.form.validation.nameMinLength');
    }
    if (name.trim().length > 50) {
      return t('contact.form.validation.nameMaxLength');
    }
    if (!/^[a-zA-ZÀ-ÿ\u00f1\u00d1\s]+$/.test(name)) {
      return t('contact.form.validation.nameInvalid');
    }
    return undefined;
  };

  const validateEmail = (email: string): string | undefined => {
    if (!email.trim()) {
      return t('contact.form.validation.emailRequired');
    }
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    if (!emailRegex.test(email)) {
      return t('contact.form.validation.emailInvalid');
    }
    if (email.length > 254) {
      return t('contact.form.validation.emailTooLong');
    }
    return undefined;
  };

  const validateSubject = (subject: string): string | undefined => {
    if (!subject.trim()) {
      return t('contact.form.validation.subjectRequired');
    }
    if (subject.trim().length < 3) {
      return t('contact.form.validation.subjectMinLength');
    }
    if (subject.trim().length > 100) {
      return t('contact.form.validation.subjectMaxLength');
    }
    return undefined;
  };

  const validateMessage = (message: string): string | undefined => {
    if (!message.trim()) {
      return t('contact.form.validation.messageRequired');
    }
    if (message.trim().length < 10) {
      return t('contact.form.validation.messageMinLength');
    }
    if (message.trim().length > 1000) {
      return t('contact.form.validation.messageMaxLength');
    }
    return undefined;
  };

  const validateField = (name: keyof FormData, value: string): string | undefined => {
    switch (name) {
      case 'name':
        return validateName(value);
      case 'email':
        return validateEmail(value);
      case 'subject':
        return validateSubject(value);
      case 'message':
        return validateMessage(value);
      default:
        return undefined;
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    newErrors.name = validateName(formData.name);
    newErrors.email = validateEmail(formData.email);
    newErrors.subject = validateSubject(formData.subject);
    newErrors.message = validateMessage(formData.message);

    setErrors(newErrors);
    
    return Object.values(newErrors).every(error => !error);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormData;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Validar en tiempo real solo si el campo ya fue tocado
    if (touched[fieldName]) {
      const fieldError = validateField(fieldName, value);
      setErrors(prev => ({
        ...prev,
        [name]: fieldError
      }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormData;
    
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    // Validar cuando el campo pierde el foco
    const fieldError = validateField(fieldName, value);
    setErrors(prev => ({
      ...prev,
      [name]: fieldError
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Marcar todos los campos como tocados
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true
    });

    // Validar todo el formulario
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Enviar el formulario usando emailJS
      const serviceID = 'service_7l3g2zz'; // Reemplaza por tu Service ID
      const templateID = 'template_1oic8zn'; // Reemplaza por tu Template ID
      const userID = '1hiX0oGL6LwAa-eJq'; // Reemplaza por tu User ID (o public key)

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message
      };

      await emailjs.send(serviceID, templateID, templateParams, userID);

      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

      setErrors({});
      setTouched({
        name: false,
        email: false,
        subject: false,
        message: false
      });

      alert(t('contact.form.successMessage'));
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      alert(t('contact.form.errorMessage'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const getInputClassName = (fieldName: keyof FormData) => {
    const baseClasses = "w-full px-3 py-2.5 sm:py-2 border rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-base sm:text-sm placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none transition-colors duration-200";
    
    if (errors[fieldName] && touched[fieldName]) {
      return `${baseClasses} border-red-300 dark:border-red-600 focus:ring-2 focus:ring-red-500 focus:border-red-500`;
    }
    
    return `${baseClasses} border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500`;
  };

  const isFormValid = () => {
    return formData.name && formData.email && formData.subject && formData.message && 
           Object.values(errors).every(error => !error);
  };

  return (
    <div className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4 sm:p-6 shadow-sm w-full max-w-lg sm:max-w-xl mx-auto ${className}`}>
      <div className="flex items-center mb-4 sm:mb-6">
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mr-3">
          <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" />
        </div>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
          {t('contact.form.title')}
        </h3>
      </div>
      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-3 sm:gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2">
              {t('contact.form.name')} *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              onBlur={handleBlur}
              required
              className={getInputClassName('name')}
              placeholder={t('contact.form.namePlaceholder')}
              aria-describedby={errors.name && touched.name ? "name-error" : undefined}
              aria-invalid={errors.name && touched.name ? true : false}
            />
            {errors.name && touched.name && (
              <div id="name-error" className="mt-1 flex items-center text-sm text-red-600 dark:text-red-400">
                <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                <span>{errors.name}</span>
              </div>
            )}
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2">
              {t('contact.form.email')} *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              onBlur={handleBlur}
              required
              className={getInputClassName('email')}
              placeholder={t('contact.form.emailPlaceholder')}
              aria-describedby={errors.email && touched.email ? "email-error" : undefined}
              aria-invalid={errors.email && touched.email ? true : false}
            />
            {errors.email && touched.email && (
              <div id="email-error" className="mt-1 flex items-center text-sm text-red-600 dark:text-red-400">
                <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                <span>{errors.email}</span>
              </div>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2">
            {t('contact.form.subject')} *
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            onBlur={handleBlur}
            required
            className={getInputClassName('subject')}
            placeholder={t('contact.form.subjectPlaceholder')}
            aria-describedby={errors.subject && touched.subject ? "subject-error" : undefined}
            aria-invalid={errors.subject && touched.subject ? true : false}
          />
          {errors.subject && touched.subject && (
            <div id="subject-error" className="mt-1 flex items-center text-sm text-red-600 dark:text-red-400">
              <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
              <span>{errors.subject}</span>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2">
            {t('contact.form.message')} *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            onBlur={handleBlur}
            required
            rows={4}
            className={getInputClassName('message')}
            placeholder={t('contact.form.messagePlaceholder')}
            aria-describedby={errors.message && touched.message ? "message-error" : undefined}
            aria-invalid={errors.message && touched.message ? true : false}
          />
          {errors.message && touched.message && (
            <div id="message-error" className="mt-1 flex items-center text-sm text-red-600 dark:text-red-400">
              <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
              <span>{errors.message}</span>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !isFormValid()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 
                   text-white font-medium py-3 sm:py-2.5 px-4 rounded-md text-base sm:text-sm
                   transition-colors duration-200 flex items-center justify-center space-x-2 
                   disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>{t('contact.form.sending')}</span>
            </>
          ) : (
            <>
              <span>{t('contact.form.sendButton')}</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
