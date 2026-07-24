// =====================================================
// SESSION.JS — Diner tenancy bootstrap
// =====================================================
// Reads the opaque table token from the QR URL (?t=<token>), calls the
// resolve-table Edge Function, and — for order/checkin/feedback modes — swaps the
// Supabase client for one authed with the short-lived diner JWT the function
// mints. Every subsequent query then carries the diner's restaurant_id / table_id
// / session_id claims, which RLS enforces. The diner never supplies those.
// =====================================================

(function () {
  const ENV = window.ENV || {};
  const BASE_URL = ENV.SUPABASE_URL;
  const ANON = ENV.SUPABASE_ANON_KEY;
  const FUNCTION_URL = BASE_URL + '/functions/v1/resolve-table';

  function getTokenFromUrl() {
    const p = new URLSearchParams(window.location.search);
    // opaque, unguessable table token — safe to expose, cannot be edited to
    // reach another table. `table`/legacy params are intentionally ignored.
    return p.get('t') || p.get('token') || null;
  }

  // Rebuild the Supabase client so every request (REST + realtime) carries the
  // diner JWT instead of the bare anon key.
  function useDinerToken(jwt) {
    window.supabaseClient = window.supabase.createClient(BASE_URL, ANON, {
      global: { headers: { Authorization: 'Bearer ' + jwt } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    window.__dinerToken = jwt;
    try {
      window.supabaseClient.realtime.setAuth(jwt);
    } catch (e) {
      /* realtime auth is best-effort */
    }
  }

  // Returns: { mode, token?, session_id?, table_id?, restaurant?, table_number? }
  //   mode = order | checkin | feedback | invalid | notoken | error
  async function resolve() {
    const token = getTokenFromUrl();
    if (!token) return { mode: 'notoken' };

    let res;
    try {
      res = await fetch(FUNCTION_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: ANON,
          Authorization: 'Bearer ' + ANON,
        },
        body: JSON.stringify({ token }),
      });
    } catch (e) {
      return { mode: 'error', error: 'network' };
    }

    let data;
    try {
      data = await res.json();
    } catch (e) {
      return { mode: 'error', error: 'bad_response' };
    }

    if (!data || !data.mode) return { mode: 'error', error: 'bad_response' };
    if (data.token) useDinerToken(data.token);
    return data;
  }

  window.SpiceSession = { resolve, useDinerToken, getTokenFromUrl };
})();
