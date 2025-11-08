const API_BASE_URL = 'https://vernanbackend.ezlab.in/api';

/**
 * Submit contact form data to the API
 * @param {Object} formData - The form data to submit
 * @param {string} formData.name - User's name
 * @param {string} formData.email - User's email
 * @param {string} formData.phone - User's phone number
 * @param {string} formData.message - User's message
 * @returns {Promise<Object>} - API response
 */
export const submitContactForm = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/contact-us/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return {
      success: true,
      data: data,
      status: response.status
    };
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      error: error.message,
      status: 0
    };
  }
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - Whether email is valid
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate form data
 * @param {Object} formData - Form data to validate
 * @returns {Object} - Validation errors object
 */
export const validateForm = (formData) => {
  const errors = {};

  if (!formData.name.trim()) errors.name = 'Name is required';
  
  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  if (!formData.phone.trim()) errors.phone = 'Phone is required';
  if (!formData.message.trim()) errors.message = 'Message is required';

  return errors;
};