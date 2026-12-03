import 'server-only'
import { cache } from 'react'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export const requireUser = cache(async () => {
  // Supabase Auth reads and refreshes time-sensitive session state. Do not run it
  // while Next.js is building the static shell for a protected dashboard page.
  await connection()
  const supabase = await createServerClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) redirect('/login')
  return { supabase, user }
})

export const requireCompany = cache(async () => {
  const { supabase, user } = await requireUser()
  const { data: company, error, status } = await supabase.from('companies')
    .select('id').eq('user_id', user.id).maybeSingle()
  if (error) {
    console.error('dashboard_company_load_failed', { code: error.code, status, message: error.message })
    throw new Error('Не удалось загрузить компанию.')
  }
  if (!company) throw new Error('Компания не найдена. Обратитесь в поддержку Slotly.')
  return { supabase, user, companyId: company.id as string }
})
