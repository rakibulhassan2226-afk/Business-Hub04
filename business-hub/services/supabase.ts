
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://axovqydgledlzydytjjg.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF4b3ZxeWRnbGVkbHp5ZHl0ampnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2OTUwMDEsImV4cCI6MjA4NTI3MTAwMX0.DOHIaJ9UU0U8Lz2dIq42kkkJjbS8G6zPXJ1WK6f1ZH8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
