// Where the "Launch MUMO" buttons + the post-login handoff send people —
// the live Streamlit chat app (mowrissm-rgb/MUMO-v0.1 on Streamlit Cloud).
// The Streamlit app MUST be set to "public" in its Streamlit Cloud sharing
// settings, or visitors hit Streamlit's own viewer-auth wall before the
// Supabase ?rt= handoff can log them in.
export const MUMO_APP_URL =
  "https://mumo-v01-6jxmuk7oaivyvvqmlcmvi2.streamlit.app";

// The same looping cinematic clips used in the Streamlit app's intro/login
// pages (src/mumo_chat.py: INTRO_HERO_VIDEO / INTRO_FEAT_VIDEO / FLOWER_VIDEO),
// reused here so the React landing shares the exact same "look" as the product.
export const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4";
export const FEATURE_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4";
export const FLOWER_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260616_212935_bbf608da-62d1-4f25-9be4-c346e4d09cc8.mp4";

// Same Supabase project the Streamlit app uses (src/auth_store.py). This is
// the public *anon* key — safe to ship client-side by design; Row Level
// Security on the tables is what actually protects the data.
export const SUPABASE_URL = "https://kdvckgzvnkhuaplnskpg.supabase.co";
export const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6" +
  "ImtkdmNrZ3p2bmtodWFwbG5za3BnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI4NDU5" +
  "NTIsImV4cCI6MjA5ODQyMTk1Mn0.TPc1TbiXtTPGWPjoeF_YUEz7aVpSxTtMGU2NWtCFP90";

// The query param name Streamlit's auth_store.py reads to resume a session
// (?rt=<refresh_token>) — must match QUERY_PARAM there exactly.
export const SESSION_QUERY_PARAM = "rt";
