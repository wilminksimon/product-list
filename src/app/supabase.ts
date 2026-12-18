import { Service } from '@angular/core';
import { createClient } from '@supabase/supabase-js'

@Service()
export class Supabase {
supabaseUrl = 'https://sjaavctdurfluzcukhlr.supabase.co/rest/v1/'
supabaseKey = 'sb_publishable_h-oGO0sGU1IzYr4TSIteKw_JczIPxQe'
supabase = createClient(this.supabaseUrl, this.supabaseKey)
}
