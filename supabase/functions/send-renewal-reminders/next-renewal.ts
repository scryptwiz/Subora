export type BillingCycle = 'month' | 'year'

/**
 * Moves a renewal that has passed on to its next date, in UTC. Mirrors
 * `nextRenewalDate` in the app's `lib/billing-date.ts`; keep the two in step.
 */
export function nextRenewalUtc(iso: string, cycle: BillingCycle, now: Date): Date {
    const start = new Date(iso)
    const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
    if (Number.isNaN(start.getTime()) || start.getTime() >= today) return start

    const step = cycle === 'year' ? 12 : 1
    const addMonths = (months: number) => {
        const d = new Date(start)
        d.setUTCDate(1)
        d.setUTCMonth(d.getUTCMonth() + months)
        const lastDay = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()
        d.setUTCDate(Math.min(start.getUTCDate(), lastDay))
        return d
    }
    let months = step
    while (addMonths(months).getTime() < today) months += step
    return addMonths(months)
}
