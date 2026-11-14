import { createClient } from "@supabase/supabase-js";

// Publishable key: safe to expose client-side, read access only
// (enforced by Row Level Security policies on the Supabase tables).
const SUPABASE_URL = "https://gjblolfqxrfwnvgfyfdc.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_PApOaryfyk6LuvZBzbDlAw_RP_DK6Xl";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
