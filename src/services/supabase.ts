import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://mxnohoyfaiungviqkxat.supabase.co";

// Create a single supabase client for interacting with your database
const supabase = createClient(
  supabaseUrl,
  "sb_publishable_XAHvk8VrEyxS7e0t0sfiUA_ldfEZ6O3",
);

export default supabase;
