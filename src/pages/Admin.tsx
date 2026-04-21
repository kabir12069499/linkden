import { useEffect, useState } from 'react';
import { getAllHiringMandates, getAllContactRequests, HiringMandate, ContactRequest } from '../lib/supabase';
import { ExternalLink } from 'lucide-react';

export function Admin() {
  const [mandates, setMandates] = useState<HiringMandate[]>([]);
  const [contacts, setContacts] = useState<ContactRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'mandates' | 'contacts'>('mandates');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [mandatesData, contactsData] = await Promise.all([
        getAllHiringMandates(),
        getAllContactRequests(),
      ]);
      setMandates(mandatesData);
      setContacts(contactsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-lg text-gray-600">View all hiring mandates and contact requests</p>
        </div>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('mandates')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              activeTab === 'mandates'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Hiring Mandates ({mandates.length})
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              activeTab === 'contacts'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Contact Requests ({contacts.length})
          </button>
        </div>

        {activeTab === 'mandates' && (
          <div className="space-y-4">
            {mandates.length === 0 ? (
              <div className="bg-white rounded-lg p-8 text-center text-gray-600">
                No hiring mandates yet.
              </div>
            ) : (
              mandates.map((mandate) => (
                <div key={mandate.id} className="li-card">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        {mandate.role_title} - {mandate.company_name}
                      </h3>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-semibold">Company Size:</span> {mandate.company_size}</p>
                        <p><span className="font-semibold">Industry:</span> {mandate.industry}</p>
                        <p><span className="font-semibold">Location:</span> {mandate.location}</p>
                        <p><span className="font-semibold">Work Preference:</span> {mandate.work_preference}</p>
                        <p><span className="font-semibold">Start Date:</span> {mandate.start_date}</p>
                        <p><span className="font-semibold">Reporting To:</span> {mandate.reporting_to}</p>
                        <p><span className="font-semibold">Compensation:</span> {mandate.compensation_range}</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-4">Contact Person</h4>
                      <div className="space-y-2 text-sm mb-4">
                        <p><span className="font-semibold">Name:</span> {mandate.contact_name}</p>
                        <p><span className="font-semibold">Designation:</span> {mandate.contact_designation}</p>
                        <p><span className="font-semibold">Email:</span> {mandate.contact_email}</p>
                        <p><span className="font-semibold">Phone:</span> {mandate.contact_phone}</p>
                        <p><span className="font-semibold">Preferred Time:</span> {mandate.preferred_contact_time}</p>
                      </div>
                      <div className="text-xs text-gray-500 pt-2 border-t">
                        Submitted: {new Date(mandate.created_at).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <div className="mb-3">
                      <h4 className="font-semibold text-gray-900 mb-2">Key Responsibilities:</h4>
                      <p className="text-sm text-gray-600 whitespace-pre-wrap">{mandate.key_responsibilities}</p>
                    </div>
                    <div className="mb-3">
                      <h4 className="font-semibold text-gray-900 mb-2">Must-Have Qualifications:</h4>
                      <p className="text-sm text-gray-600 whitespace-pre-wrap">{mandate.must_have_qualifications}</p>
                    </div>
                    {mandate.nice_to_have_qualifications && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Nice-to-Have Qualifications:</h4>
                        <p className="text-sm text-gray-600 whitespace-pre-wrap">{mandate.nice_to_have_qualifications}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'contacts' && (
          <div className="space-y-4">
            {contacts.length === 0 ? (
              <div className="bg-white rounded-lg p-8 text-center text-gray-600">
                No contact requests yet.
              </div>
            ) : (
              contacts.map((contact) => (
                <div key={contact.id} className="li-card">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{contact.full_name}</h3>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-semibold">Company:</span> {contact.company_name}</p>
                        <p><span className="font-semibold">Email:</span> {contact.email}</p>
                        <p><span className="font-semibold">Phone:</span> {contact.phone}</p>
                        <p><span className="font-semibold">Role Interested:</span> {contact.role_interested}</p>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 text-right">
                      Submitted: {new Date(contact.created_at).toLocaleString()}
                    </div>
                  </div>
                  {contact.message && (
                    <div className="mt-4 pt-4 border-t">
                      <h4 className="font-semibold text-gray-900 mb-2">Message:</h4>
                      <p className="text-sm text-gray-600 whitespace-pre-wrap">{contact.message}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
