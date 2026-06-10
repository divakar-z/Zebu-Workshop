import { ref } from 'vue'

const isOpen = ref(false)
const preselectedWorkshopId = ref(null)

export function useRegisterDialog() {
  return {
    isOpen,
    preselectedWorkshopId,
    open: (workshopId = null) => {
      preselectedWorkshopId.value = workshopId
      isOpen.value = true
    },
    close: () => {
      isOpen.value = false
      preselectedWorkshopId.value = null
    },
  }
}
