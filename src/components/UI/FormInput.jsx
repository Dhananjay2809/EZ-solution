import React from 'react';

const FormInput = ({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  error, 
  rows 
}) => {
  return (
    <div className="mb-6">
      {/* Always visible label */}
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      
      {type === 'textarea' ? (
        <textarea 
          rows={rows}
          name={name}
          value={value}
          onChange={onChange}
          className={`w-full px-2 py-3 text-sm bg-white border-b-2 border-transparent focus:border-gray-200 resize-none focus:outline-none transition-colors ${error ? '!border-red-500' : ''}`}
        />
      ) : (
        <input 
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className={`w-full px-2 py-3 text-sm bg-white border-b-2 border-transparent focus:border-gray-200 focus:outline-none transition-colors ${error ? '!border-red-500' : ''}`}
        />
      )}
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default FormInput;