import { onMounted, ref } from 'vue'

import type { ReportConfig } from '@/types/content'

export function useContentConfig(url: string) {
  const config = ref<ReportConfig | null>(null)
  const loading = ref(true)
  const error = ref<unknown>(null)

  onMounted(async () => {
    loading.value = true
    error.value = null

    try {
      const res = await fetch(url, { cache: 'no-store' })
      if (!res.ok) throw new Error(`Failed to load content config: ${res.status}`)
      config.value = (await res.json()) as ReportConfig
    } catch (e) {
      error.value = e
      config.value = null
    } finally {
      loading.value = false
    }
  })

  return { config, loading, error }
}

