import { reactive, ref } from 'vue'

export function useForm(endpoint = null) {
  const fields = reactive({})
  const loading = ref(false)
  const success = ref(false)
  const error = ref(null)

  async function submit() {
    loading.value = true
    error.value = null
    try {
      if (endpoint) {
        // BACKEND HOOK: POST to endpoint
        // const res = await fetch(endpoint, {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(fields),
        // })
        // if (!res.ok) throw new Error('Submission failed')
        await new Promise((r) => setTimeout(r, 800)) // simulate network
      } else {
        console.log('[useForm] Mock submit:', { endpoint, fields: { ...fields } })
        await new Promise((r) => setTimeout(r, 600))
      }
      success.value = true
    } catch (e) {
      error.value = e?.message || 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  function reset() {
    Object.keys(fields).forEach((k) => delete fields[k])
    success.value = false
    error.value = null
    loading.value = false
  }

  return { fields, submit, loading, success, error, reset }
}
