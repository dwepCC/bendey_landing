import { ref, computed, onMounted, watch } from 'vue'
import { apiFetch } from './useApi.js'
import { getStoredReferral } from './useReferral.js'

/** Planes de un país. Con un enlace de aliado guardado, los de ese aliado (el servidor decide si vale). */
export function fetchPlans(iso) {
  const code = getStoredReferral()
  return apiFetch(`/api/public/plans?country=${iso}${code ? `&ref=${code}` : ''}`)
}

/** Plan asignado cuando el usuario se registra sin elegir uno en la landing. */
export function resolveDefaultSignupPlan(plans) {
  if (!plans?.length) return null
  const marked = plans.find((p) => p.is_default_signup)
  if (marked) return marked
  const free = plans.find((p) => p.is_free || p.price === 0)
  return free ?? null
}

export function usePlans() {
  const plans = ref([])
  const loading = ref(true)
  const error = ref(null)

  const defaultSignupPlan = computed(() => resolveDefaultSignupPlan(plans.value))

  // Planes del país de la página (Ecuador en dólares); en la portada general y en Perú, los de Perú.
  const { cc } = useCountry()
  async function load() {
    loading.value = true
    error.value = null
    try {
      const res = await fetchPlans(cc.value.iso)
      plans.value = res.data || []
    } catch (e) {
      plans.value = []
      error.value = e.message
    } finally {
      loading.value = false
    }
  }
  onMounted(load)
  watch(() => cc.value.iso, load)

  return { plans, loading, error, defaultSignupPlan }
}
