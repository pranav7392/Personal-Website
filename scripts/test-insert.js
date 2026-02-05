// Simple test script to reproduce insert error locally
// Usage: node ./scripts/test-insert.js

require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function run() {
  const payload = {
    name: 'Test User',
    business_name: 'Test Biz',
    business_type: 'Other',
    phone: '1234567890',
    email: 'test@example.com',
    budget_range: '$200 - Starter Package',
    message: 'Testing insert from script',
  };

  const { data, error } = await supabase
    .from('inquiries')
    .insert([payload])
    .select()
    .maybeSingle();

  console.log('result:', { data, error });
}

run().catch((err) => console.error(err));
