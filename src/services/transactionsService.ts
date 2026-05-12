import { supabase } from '../lib/superbase'
import { Transaction } from '../types/transaction'

export const getRecentTransactions = async () => {

  return supabase
  .from('Transactions')
  .select('*')
  .order('transaction_date', {ascending :false})
  .limit(15)

}
