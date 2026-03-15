import React, { useState } from 'react';
import { Send, MapPin, Building, Target, DollarSign, Loader2 } from 'lucide-react';
import api from '../services/api';

const Consultation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectLocation: '',
    projectType: '',
    budgetRange: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/consultations/create', formData);
      setSubmitted(true);
    } catch (err: any) {
      console.error('Submission failed:', err);
      setError('Failed to submit request. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-blueprint mb-4">Talk to an Expert</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions about your project? Get personalized advice from experienced professionals before making costly mistakes.
          </p>
        </div>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center shadow-sm">
            <h3 className="text-2xl font-bold text-green-800 mb-2">Request Submitted!</h3>
            <p className="text-green-700">We have received your consultation request. An expert will reach out to you within 24 hours.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-blueprint px-8 py-6 text-white text-center">
              <h2 className="text-2xl font-semibold">Consultation Request Form</h2>
              <p className="text-blue-100 mt-1">Fill out the details below so we can match you with the right expert.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-6">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded text-sm text-red-700">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint transition"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint transition"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center"><MapPin className="h-4 w-4 mr-1 text-gray-400"/> Project Location</label>
                  <input
                    type="text"
                    name="projectLocation"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint transition"
                    placeholder="City, State"
                    value={formData.projectLocation}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center"><Building className="h-4 w-4 mr-1 text-gray-400"/> Project Type</label>
                  <select
                    name="projectType"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint bg-white transition"
                    value={formData.projectType}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Select Type</option>
                    <option value="Residential">Residential Home</option>
                    <option value="Commercial">Commercial Building</option>
                    <option value="Renovation">Renovation</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center"><DollarSign className="h-4 w-4 mr-1 text-gray-400"/> Budget Range</label>
                <select
                  name="budgetRange"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint bg-white transition"
                  value={formData.budgetRange}
                  onChange={handleChange}
                >
                  <option value="" disabled>Select Budget</option>
                  <option value="Under 20 L">Under ₹20 Lakhs</option>
                  <option value="20 L - 50 L">₹20 Lakhs - ₹50 Lakhs</option>
                  <option value="50 L - 1 Cr">₹50 Lakhs - ₹1 Crore</option>
                  <option value="Above 1 Cr">Above ₹1 Crore</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center"><Target className="h-4 w-4 mr-1 text-gray-400"/> Message / Requirements</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint transition"
                  placeholder="Tell us a little bit about what you need help with..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-foundation text-white font-bold py-4 rounded-lg hover:bg-orange-600 transition duration-300 flex items-center justify-center shadow-lg shadow-orange-900/20 disabled:opacity-70"
                >
                  {loading ? (
                    <Loader2 className="animate-spin h-5 w-5 mr-2" />
                  ) : (
                    <>Request Consultation <Send className="ml-2 h-5 w-5" /></>
                  )}
                </button>
                <p className="text-center text-xs text-gray-400 mt-4">We respect your privacy. No spam, ever.</p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Consultation;
