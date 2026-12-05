import { redirect } from 'next/navigation'

/** The command center is the dashboard now; old links land there. */
export default function CommandCenterPage() {
  redirect('/sales/dashboard')
}
