// =====================================================
// SUPABASE-CLIENT.JS — Supabase Integration
// =====================================================

const supabaseUrl = window.ENV && window.ENV.SUPABASE_URL;
const supabaseKey = window.ENV && window.ENV.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  // eslint-disable-next-line no-console
  console.error('[Supabase] Missing config. Copy menu/js/env.example.js to env.js and fill in your project URL + anon key.');
}

window.supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);

// Global session state
window.currentSession = null;

// Load session from local storage if exists
function loadSession() {
  const stored = localStorage.getItem('customer_session');
  if (stored) {
    window.currentSession = JSON.parse(stored);
  }
}

// Save session
function saveSession(sessionData) {
  window.currentSession = sessionData;
  localStorage.setItem('customer_session', JSON.stringify(sessionData));
}

// Clear session
function clearSession() {
  window.currentSession = null;
  localStorage.removeItem('customer_session');
}

loadSession();
