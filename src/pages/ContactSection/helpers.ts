export const formatPhoneNumber = (value: string) => {
  const numbers = value.replace(/\D/g, '')

  if (numbers.length <= 2) {
    return numbers
  }

  if (numbers.length <= 7) {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`
  }

  return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`
}

export const isValidEmail = (email: string) => /\S+@\S+\.\S+/.test(email)
