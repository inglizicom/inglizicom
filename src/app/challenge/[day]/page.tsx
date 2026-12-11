import { redirect } from 'next/navigation'

/**
 * /challenge/[day]: the old LA KAART-based challenge days. The challenge is now English Shortcut, so every old link
 * (site, QR codes, shared messages) opens the same day in the new app, where day 1 is free and the rest need a token.
 */
export default function OldChallengeDay({ params }: { params: { day: string } }) {
  const n = Number(params.day)
  redirect(Number.isInteger(n) && n >= 1 && n <= 30 ? `/shortcut/${n}` : '/challenge')
}
