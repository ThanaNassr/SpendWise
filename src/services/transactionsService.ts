
import { supabase } from '../lib/superbase'

export const getRecentTransactions = async () => {
return supabase
  .from('transactions')
  .select('*')
  .order('created_at', {ascending :false})
  .limit(15)
}

