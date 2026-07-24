// =====================================================
// ENV.JS — Runtime configuration (customer menu)
// =====================================================
// This is the static-site equivalent of a .env file. The menu has no build
// step, so config lives in this browser-loaded file rather than import.meta.env.
//
// This file is gitignored. Copy env.example.js -> env.js per deployment and
// fill in the values from Supabase -> Project Settings -> API.
// The anon key is safe to expose (it ships in the browser and is RLS-gated).
// =====================================================

window.ENV = {
  SUPABASE_URL: 'https://vfdmedydwxwdkvoarkho.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZmZG1lZHlkd3h3ZGt2b2Fya2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ3MzQzODAsImV4cCI6MjEwMDMxMDM4MH0.LsuTQM3fj8DtHrVAFDLgDRMeFb8ZBuDGkPV0y3AObLM',
};
