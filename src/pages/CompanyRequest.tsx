import { useState } from 'react';
import { submitHiringMandate } from '../lib/supabase';

const industries = [
  'Technology & SaaS',
  'Financial Services & Fintech',
  'Healthcare & Life Sciences',
  'Consumer & Retail',
  'Manufacturing & Industrial',
  'Private Equity & Portfolio',
  'Real Estate & Infrastructure',
  'Education & EdTech',
  'Media & Entertainment',
  'Energy & Cleantech',
  'Logistics & Supply Chain',
  'Professional Services',
];

const companySizes = ['1–50', '51–200', '201–1000', '1001–5000', '5000+'];

const roles = [
  'CEO', 'CFO', 'CTO', 'COO', 'CMO', 'CHRO', 'CIO', 'CPO', 'CCO', 'CSO',
  'CLO', 'CDO', 'VP Engineering', 'VP Sales', 'VP Marketing', 'VP Finance',
  'VP Operations', 'VP Product', 'General Counsel', 'Managing Director', 'Other',
];

const contactTimes = ['Morning 9–12', 'Afternoon 12–5', 'Evening 5–8'];

export function CompanyRequest() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    company_name: '',
    industry: '',
    company_size: '',
    company_website: '',
    role_title: '',
    reporting_to: '',
    location: '',
    work_preference: 'On-site',
    start_date: '',
    key_responsibilities: '',
    must_have_qualifications: '',
    nice_to_have_qualifications: '',
    compensation_range: '',
    contact_name: '',
    contact_designation: '',
    contact_email: '',
    contact_phone: '',
    preferred_contact_time: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await submitHiringMandate(formData);
      setSuccess(true);
      setFormData({
        company_name: '',
        industry: '',
        company_size: '',
        company_website: '',
        role_title: '',
        reporting_to: '',
        location: '',
        work_preference: 'On-site',
        start_date: '',
        key_responsibilities: '',
        must_have_qualifications: '',
        nice_to_have_qualifications: '',
        compensation_range: '',
        contact_name: '',
        contact_designation: '',
        contact_email: '',
        contact_phone: '',
        preferred_contact_time: '',
      });
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error(error);
      alert('Error submitting form. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Submit a Hiring Mandate</h1>
          <p className="text-lg text-gray-600">Tell us about your open CXO position and we'll begin our search immediately.</p>
        </div>

        {success && (
          <div className="mb-8 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            Thank you! We've received your hiring mandate. Our team will reach out within 24 hours.
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 space-y-8">
          <fieldset>
            <legend className="text-2xl font-bold text-gray-900 mb-6">Company Information</legend>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name *</label>
                <input
                  type="text"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Industry *</label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                >
                  <option value="">Select Industry</option>
                  {industries.map((ind) => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Company Size *</label>
                <select
                  name="company_size"
                  value={formData.company_size}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                >
                  <option value="">Select Size</option>
                  {companySizes.map((size) => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Company Website</label>
                <input
                  type="url"
                  name="company_website"
                  value={formData.company_website}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-2xl font-bold text-gray-900 mb-6">Role Details</legend>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Role Title *</label>
                <select
                  name="role_title"
                  value={formData.role_title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                >
                  <option value="">Select Role</option>
                  {roles.map((role) => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Reporting To *</label>
                <input
                  type="text"
                  name="reporting_to"
                  value={formData.reporting_to}
                  onChange={handleChange}
                  placeholder="e.g., Board of Directors"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Location / City *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Work Preference *</label>
                <div className="flex gap-4 pt-2">
                  {['On-site', 'Hybrid', 'Remote'].map((pref) => (
                    <label key={pref} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="work_preference"
                        value={pref}
                        checked={formData.work_preference === pref}
                        onChange={handleChange}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{pref}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Target Start Date *</label>
                <input
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-2xl font-bold text-gray-900 mb-6">Role Requirements</legend>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Key Responsibilities *</label>
                <textarea
                  name="key_responsibilities"
                  value={formData.key_responsibilities}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="List key responsibilities (minimum 3 bullet points expected)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Must-Have Qualifications *</label>
                <textarea
                  name="must_have_qualifications"
                  value={formData.must_have_qualifications}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Required qualifications and experience"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nice-to-Have Qualifications</label>
                <textarea
                  name="nice_to_have_qualifications"
                  value={formData.nice_to_have_qualifications}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Optional qualifications"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Compensation Range *</label>
                <input
                  type="text"
                  name="compensation_range"
                  value={formData.compensation_range}
                  onChange={handleChange}
                  placeholder="e.g., ₹80L–₹1.2Cr per annum + ESOP"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-2xl font-bold text-gray-900 mb-6">Contact Person</legend>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="contact_name"
                  value={formData.contact_name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Designation / Role *</label>
                <input
                  type="text"
                  name="contact_designation"
                  value={formData.contact_designation}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  name="contact_email"
                  value={formData.contact_email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="contact_phone"
                  value={formData.contact_phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Contact Time *</label>
                <select
                  name="preferred_contact_time"
                  value={formData.preferred_contact_time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                >
                  <option value="">Select Preferred Time</option>
                  {contactTimes.map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Submitting...' : 'Submit Mandate'}
          </button>
        </form>
      </div>
    </div>
  );
}
