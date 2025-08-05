import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://kiohvcjmzeclufwaqmsv.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtpb2h2Y2ptemVjbHVmd2FxbXN2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0MTg3MzUsImV4cCI6MjA2OTk5NDczNX0.o9abyrGC3MjAdwW5THQWfqakEfeSOKJxPiFFU71M6pQ"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)