import { useState } from 'react';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would handle the email submission logic (e.g., sending it to your backend).
    setSuccessMessage('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <div className="p-6 rounded-lg shadow-lg max-w-[70%] mx-auto">
      <h3 className="text-3xl font-semibold mb-4 text-center">Subscribe to our Newsletter</h3>
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-center">
        <input
          type="email"
          className="flex-grow p-2 mb-4 md:mb-0 text-black rounded-lg border border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-semibold py-2 px-4 rounded-lg transition-transform transform hover:scale-105"
        >
          Subscribe
        </button>
      </form>
      {successMessage && <p className="mt-4 text-green-500 text-center">{successMessage}</p>}
    </div>
  );
};

export default NewsletterSignup;
