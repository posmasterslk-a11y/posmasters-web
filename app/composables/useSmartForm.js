export const useSmartForm = () => {
  const isOpen = useState('smart-form-open', () => false)
  const hasShown = useState('smart-form-shown', () => false)

  const openForm = () => {
    isOpen.value = true
    hasShown.value = true
  }
  
  const closeForm = () => {
    isOpen.value = false
  }

  return { isOpen, hasShown, openForm, closeForm }
}
