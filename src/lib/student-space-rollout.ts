/**
 * Who gets the new student space (migration 071): chosen students first, then
 * everyone. The portal asks by access code; staff set the switches in the CRM.
 */

import { supabase } from './supabase'

const cacheKey = (token: string) => `inglizi.space_new.${token.trim().toUpperCase()}`

/** The last answer this device got, so the right version opens without waiting. */
export function cachedNewSpace(token: string): boolean | null {
  try { const v = localStorage.getItem(cacheKey(token)); return v === null ? null : v === '1' } catch { return null }
}

/** Null when the server cannot be asked: the caller keeps what it has. */
export async function fetchNewSpace(token: string): Promise<boolean | null> {
  const { data, error } = await supabase.rpc('student_new_space', { p_token: token.trim().toUpperCase() })
  if (error) return null
  const on = data === true
  try { localStorage.setItem(cacheKey(token), on ? '1' : '0') } catch {}
  return on
}

/** Staff: one student's switch. Null when it cannot be read. */
export async function fetchStudentNewSpace(studentId: string): Promise<boolean | null> {
  const { data, error } = await supabase.from('crm_students').select('new_space').eq('id', studentId).maybeSingle()
  return error || !data ? null : !!data.new_space
}

export async function setStudentNewSpace(studentId: string, on: boolean): Promise<boolean> {
  const { error } = await supabase.from('crm_students').update({ new_space: on }).eq('id', studentId)
  if (error) console.error('setStudentNewSpace', error.message)
  return !error
}

export interface SpaceRollout { forAll: boolean; chosen: { id: string; full_name: string }[] }

export async function fetchSpaceRollout(): Promise<SpaceRollout | null> {
  const [settings, students] = await Promise.all([
    supabase.from('student_space_settings').select('new_for_all').eq('id', 1).maybeSingle(),
    supabase.from('crm_students').select('id, full_name').eq('new_space', true).is('deleted_at', null).order('full_name'),
  ])
  if (settings.error || students.error || !settings.data) return null
  return { forAll: !!settings.data.new_for_all, chosen: (students.data ?? []) as SpaceRollout['chosen'] }
}

/** Founder only (RLS): returns false when nothing changed. */
export async function setNewSpaceForAll(on: boolean): Promise<boolean> {
  const { data, error } = await supabase.from('student_space_settings')
    .update({ new_for_all: on, updated_at: new Date().toISOString() }).eq('id', 1).select('id')
  if (error) console.error('setNewSpaceForAll', error.message)
  return !error && (data?.length ?? 0) > 0
}
