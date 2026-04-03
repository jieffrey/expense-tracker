import { createClient } from "@supabase/supabase-js"; 
import AsyncStorage from "@react-native-async-storage/async-storage"

const supabaseUrl = "https://hnxfwfidbqribyrbjifu.supabase.co"
const supabaseKey = "sb_publishable_Tc3moYCs3hE12A40e-Pnaw_OKUmS8se"

export const supabase = createClient(supabaseUrl, supabaseKey, {
  // auth:{
  //   storage: AsyncStorage,
  //   persistSession: true,
  //   autoRefreshToken: true,
  //   detectSessionInUrl: true
  // }
})