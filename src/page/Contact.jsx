import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 px-6 py-20">
      <div className="bg-black bg-opacity-75 backdrop-blur-lg rounded-3xl shadow-2xl max-w-xl w-full p-12">
        {/* Header */}
       <h1
  className="text-5xl font-extrabold text-white text-center mb-12 rounded-xl
    transform transition-transform hover:scale-[1.05]"
  style={{
    textShadow: "1px 1px 4px rgba(0, 0, 0, 0.5)",
  }}
>
  Contact with Me
</h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-10">
          <InputField
            label="Your Name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
          />
          <InputField
            label="Your Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
          />
          <TextAreaField
            label="Your Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
          />
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-700 text-white rounded-full font-bold
            shadow-lg hover:shadow-purple-800 transition-shadow duration-300 active:scale-95 transform"
          >
           Send Me a Massage
          </button>
        </form>
      </div>
    </section>
  );
}

// Rounded InputField with bg, shadow, and smooth animation
function InputField({ label, name, type, value, onChange }) {
  return (
    <div className="relative">
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required
        placeholder={label}
        className="
          peer
          w-full
          rounded-2xl
          bg-gradient-to-r from-purple-900 via-indigo-900 to-pink-900
          border border-transparent
          px-5 py-4
          text-white text-lg
          shadow-lg
          placeholder-transparent
          focus:outline-none
          focus:ring-4 focus:ring-purple-600 focus:ring-opacity-70
          focus:border-transparent
          transition
          duration-300
        "
      />
      <label
        htmlFor={name}
        className="
          absolute left-5 top-4 text-purple-400 text-sm
          transition-all
          peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
          peer-focus:top-4 peer-focus:text-purple-300 peer-focus:text-sm
          cursor-text select-none
        "
      >
        {label}
      </label>
    </div>
  );
}

// Rounded TextArea with bg, shadow and smooth animation
function TextAreaField({ label, name, value, onChange }) {
  return (
    <div className="relative">
      <textarea
        id={name}
        name={name}
        rows="5"
        value={value}
        onChange={onChange}
        required
        placeholder={label}
        className="
          peer
          w-full
          rounded-2xl
          bg-gradient-to-r from-purple-900 via-indigo-900 to-pink-900
          border border-transparent
          px-5 py-4
          text-white text-lg
          shadow-lg
          placeholder-transparent
          resize-none
          focus:outline-none
          focus:ring-4 focus:ring-purple-600 focus:ring-opacity-70
          focus:border-transparent
          transition
          duration-300
        "
      />
      <label
        htmlFor={name}
        className="
          absolute left-5 top-4 text-purple-400 text-sm
          transition-all
          peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
          peer-focus:top-4 peer-focus:text-purple-300 peer-focus:text-sm
          cursor-text select-none
        "
      >
        {label}
      </label>
    </div>
  );
}

export default Contact;
