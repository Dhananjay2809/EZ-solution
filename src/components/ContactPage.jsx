import React, { useState } from 'react';
import { submitContactForm, validateForm } from '../api/contactApi';
import FormInput from './UI/FormInput';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submissionStatus, setSubmissionStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formErrors = validateForm(formData);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus('');

    const result = await submitContactForm(formData);

    if (result.success) {
      setSubmissionStatus('Form Submitted');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setErrors({});
    } else {
      setSubmissionStatus('Submission failed. Please try again.');
    }
    
    setIsSubmitting(false);
  };
  
  return (
    <div className="min-h-screen relative overflow-hidden">
      
      <nav className="bg-white shadow-sm py-4 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-light tracking-wide text-gray-900">
            V Films
          </h1>
        </div>
      </nav>
      <div 
        className="absolute top-0 right-0 hidden lg:block"
        style={{
          width: '500px', 
          height: '500px', 
          borderRadius: '50%', 
          border: '100px solid #f87c4a',
          opacity: 0.1, 
          transform: 'translate(40%, -40%)'
        }}
      />
      
      <div 
        className="absolute bottom-0 left-0 hidden lg:block"
        style={{
          width: '500px', 
          height: '500px', 
          borderRadius: '50%', 
          border: '100px solid #f87c4a',
          opacity: 0.1, 
          transform: 'translate(-40%, 40%)'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 lg:py-16">


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-40">

          <div className="space-y-6 lg:space-y-8 pt-4">
            <div className="max-w-md space-y-4 text-gray-900">
              <p className="text-lg leading-relaxed">
                Whether you have an idea, a question, or simply want to explore how V can work together, V're just a message away.
              </p>
              <p className="text-lg leading-relaxed">
                Let's catch up over coffee.
              </p>
              <p className="text-lg leading-relaxed">
                Great stories always begin with a good conversation.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 sm:p-12 shadow-md rounded-md"> 
            <div className="mb-10 text-center lg:text-left">
              <h2 className="text-3xl font-light tracking-wide text-gray-900 mb-2">Join the Story</h2>
              <p className="text-gray-600">
                Ready to bring your vision to life? Let's talk.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2">
              
              <FormInput 
                label="Your name" 
                name="name" 
                type="text" 
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
              />
              <FormInput 
                label="Your email" 
                name="email" 
                type="email" 
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
              <FormInput 
                label="Phone" 
                name="phone" 
                type="tel" 
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />
              <FormInput 
                label="Your message" 
                name="message" 
                type="textarea" 
                rows={4}
                value={formData.message}
                onChange={handleChange}
                error={errors.message}
              />

              <div className="pt-8 flex justify-center lg:justify-start">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="px-12 py-3 bg-orange-500 text-white text-lg font-medium rounded-full shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    boxShadow: '0 4px 10px rgba(248, 124, 74, 0.4)'
                  }}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
              </div>

              {submissionStatus && (
                <div className={`text-center py-2 text-sm font-medium ${
                  submissionStatus === 'Form Submitted' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {submissionStatus}
                </div>
              )}
            </form>

            <div className="mt-12 pt-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-sm text-orange-500 space-y-1 sm:space-y-0">
                <span className="font-medium">vernita@varnafilms.co.in</span>
                <span className="hidden sm:inline text-orange-500">|</span>
                <span>+91 98736 84567</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;