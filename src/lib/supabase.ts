import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type HiringMandate = {
  id: string;
  company_name: string;
  industry: string;
  company_size: string;
  company_website?: string;
  role_title: string;
  reporting_to: string;
  location: string;
  work_preference: string;
  start_date: string;
  key_responsibilities: string;
  must_have_qualifications: string;
  nice_to_have_qualifications?: string;
  compensation_range: string;
  contact_name: string;
  contact_designation: string;
  contact_email: string;
  contact_phone: string;
  preferred_contact_time: string;
  created_at: string;
};

export type ContactRequest = {
  id: string;
  full_name: string;
  company_name: string;
  email: string;
  phone: string;
  role_interested: string;
  message?: string;
  created_at: string;
};

export async function submitHiringMandate(data: Omit<HiringMandate, 'id' | 'created_at'>) {
  const { error } = await supabase
    .from('hiring_mandates')
    .insert([data]);

  if (error) throw error;
}

export async function submitContactRequest(data: Omit<ContactRequest, 'id' | 'created_at'>) {
  const { error } = await supabase
    .from('contact_requests')
    .insert([data]);

  if (error) throw error;
}

export async function getAllHiringMandates() {
  const { data, error } = await supabase
    .from('hiring_mandates')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as HiringMandate[];
}

export async function getAllContactRequests() {
  const { data, error } = await supabase
    .from('contact_requests')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as ContactRequest[];
}
