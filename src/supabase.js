import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://yqlrbxqkuftgkjymaezv.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlxbHJieHFrdWZ0Z2tqeW1hZXp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE0NDQzMDEsImV4cCI6MjA3NzAyMDMwMX0.bnc15gQu-m-tUcWAzJB8zg72mfAb5-upZnqwRzT2smU"

export const supabase = createClient(supabaseUrl, supabaseKey)
