import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://vbnsrkdwcwyuhxuqzdrd.supabase.co"; 
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZibnNya2R3Y3d5dWh4dXF6ZHJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE4NTY0ODQsImV4cCI6MjA4NzQzMjQ4NH0.Rijjpee1h9-4jTGfjIIt4H3bZrghv6DZGrrJJRX3vjI"; 

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);