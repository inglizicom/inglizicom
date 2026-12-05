import { redirect } from 'next/navigation'

/** Adding a lead is one window on the leads page; old links open it there. */
export default function NewLeadPage() {
  redirect('/sales/workspace?add=1')
}
