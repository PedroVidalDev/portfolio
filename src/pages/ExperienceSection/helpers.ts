const isScrollableY = (element: HTMLElement): boolean => {
  const { overflowY } = window.getComputedStyle(element)
  return (
    (overflowY === 'auto' || overflowY === 'scroll') &&
    element.scrollHeight > element.clientHeight
  )
}

export const scrollElementWithinContainer = (
  element: HTMLElement,
  topOffsetPx = 0,
): void => {
  let ancestor = element.parentElement

  while (ancestor && ancestor !== document.documentElement) {
    if (isScrollableY(ancestor)) {
      const elementTop = element.getBoundingClientRect().top
      const containerTop = ancestor.getBoundingClientRect().top
      const targetScrollTop = Math.max(
        0,
        ancestor.scrollTop + (elementTop - containerTop) - topOffsetPx,
      )

      ancestor.scrollTo({
        top: targetScrollTop,
        behavior: 'smooth',
      })
      return
    }

    ancestor = ancestor.parentElement
  }
}
