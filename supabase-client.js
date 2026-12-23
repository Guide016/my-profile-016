const SUPABASE_URL = 'https://luhzcwgsbjahnfxfdiwi.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_91DbYH-8XpcxDfJZYkdWqQ_4Iyj0c-I';

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
