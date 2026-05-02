const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('placeholder')) {
  console.error("❌ Credentials are still placeholders or missing.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  console.log("Connecting to:", supabaseUrl);
  try {
    const { data, error } = await supabase.from('customer_data').select('*').limit(1);
    if (error) {
      if (error.code === '42P01') {
        console.error("❌ Table 'customer_data' does not exist in your Supabase database.");
      } else {
        console.error("❌ Supabase Error:", error.message);
      }
    } else {
      console.log("✅ Successfully connected to Supabase!");
      console.log("Connection successful, found", data.length, "rows.");
    }
  } catch (e) {
    console.error("❌ Failed to connect:", e.message);
  }
}

test();
