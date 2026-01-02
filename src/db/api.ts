import { supabase } from './supabase';

export interface InquiryData {
  name: string;
  business_name: string;
  business_type: string;
  phone: string;
  email: string;
  message?: string;
  budget_range: string;
}

export const submitInquiry = async (data: InquiryData) => {
  const { data: result, error } = await supabase
    .from('inquiries')
    .insert([data])
    .select()
    .maybeSingle();

  if (error) throw error;
  return result;
};
