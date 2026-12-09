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
  if (company) return { supabase, user, companyId: company.id as string }

  // Older and manually created Auth users may predate the database trigger that
  // creates a company profile. Repair that state on the first dashboard visit.
  const fallbackName =
    (typeof user.user_metadata?.company_name === 'string' && user.user_metadata.company_name.trim()) ||
    user.email?.split('@')[0] ||
    'Компания'

  const { data: createdCompany, error: createError } = await supabase
    .from('companies')
    .upsert(
      { user_id: user.id, name: fallbackName },
      { onConflict: 'user_id' },
    )
    .select('id')
    .single()

  if (createError || !createdCompany) {
    console.error('dashboard_company_create_failed', {
      code: createError?.code,
      message: createError?.message,
      userId: user.id,
    })
    throw new Error('Не удалось создать профиль компании.')
  }

  return { supabase, user, companyId: createdCompany.id as string }
})
