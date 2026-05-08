import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

const SUPABASE_URL = 'https://nayfrlzlqrwjstzwdkol.supabase.co'

const SUPABASE_KEY = 'sb_publishable_IpPuqp9jgfPtzc_ji22Odw_P7LY3DlO'

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
)