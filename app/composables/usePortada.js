import { computed } from 'vue'

// Aplicación que se está mostrando en la portada: 'tienda' (Bendey) o 'resto' (Bendey Resto). La comparten la
// maqueta, los equipos y los videos: al cambiarla en uno, cambian todos.
export function usePortada() {
  const modo = useState('portada-modo', () => 'tienda')
  const { country } = useCountry()
  return {
    modo,
    esTienda: computed(() => modo.value === 'tienda'),
    nombreApp: computed(() => (modo.value === 'tienda' ? 'Bendey' : 'Bendey Resto')),
    /** 'pe' | 'ec' | null (portada general) */
    pais: computed(() => country.value?.code || null),
  }
}

export const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
