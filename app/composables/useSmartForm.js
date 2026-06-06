import { useLocalStorage } from '@vueuse/core'

export const useSmartForm = () => {
  const isOpen = useState('smart-form-open', () => false)
  const hasShown = useLocalStorage('smart-form-shown', false)

  const openForm = () => {
    isOpen.value = true
    hasShown.value = true
  }
  
  const closeForm = () => {
    isOpen.value = false
  }

  return { isOpen, hasShown, openForm, closeForm }
}
