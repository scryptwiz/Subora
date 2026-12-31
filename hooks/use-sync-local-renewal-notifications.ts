import { useNotificationPermission } from '@/contexts/notification-permission-context'
import { usePreferences } from '@/contexts/preferences-context'
import { useSupabase } from '@/hooks/use-supabase'
import { syncLocalRenewalNotifications } from '@/lib/local-renewal-notifications'
import type { Subscription } from '@/lib/subscriptions'
import { useAuth } from '@clerk/expo'
import { useEffect } from 'react'

type ReminderRow = { subscription_id: string; offset_days: number }

function groupOffsets(rows: ReminderRow[]): Record<string, number[]> {
    const grouped: Record<string, number[]> = {}
    for (const row of rows) {
        if (!Number.isInteger(row.offset_days)) continue
        const list = grouped[row.subscription_id] ?? []
        list.push(row.offset_days)
        grouped[row.subscription_id] = list
    }
    return grouped
}

export function useSyncLocalRenewalNotifications(
    configured: boolean,
    subscriptions: Subscription[]
): void {
    const { notificationsEnabled, reminderOffsets, loading } = usePreferences()
    const { permissionStatus } = useNotificationPermission()
    const supabase = useSupabase()
    const { userId } = useAuth()

    useEffect(() => {
        if (!configured || loading || !supabase || !userId) return
        let cancelled = false

        void (async () => {
            try {
                const { data, error } = await supabase
                    .from('subscription_reminders')
                    .select('subscription_id, offset_days')
                    .eq('user_id', userId)
                if (cancelled || error) return

                await syncLocalRenewalNotifications(subscriptions, {
                    enabled: notificationsEnabled,
                    reminderOffsets,
                    offsetsBySubscription: groupOffsets((data ?? []) as ReminderRow[]),
                })
            } catch {
                return
            }
        })()

        return () => {
            cancelled = true
        }
    }, [
        configured,
        loading,
        supabase,
        userId,
        subscriptions,
        notificationsEnabled,
        reminderOffsets,
        permissionStatus,
    ])
}
