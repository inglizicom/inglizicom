import { Dashboard } from './_app/Dashboard'
import { LockScreen } from './_app/Lock'
import { hasAccess } from './_app/gate'

export default function ShortcutHome() { return hasAccess() ? <Dashboard /> : <LockScreen /> }
