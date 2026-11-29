export const formatProjectAddress = (projectName: string): string => {
  return `pedrovidal.dev/projects/${projectName.toLowerCase().replace(/\s+/g, '-')}`
}

export const getShiftedProjectIndex = (
  currentIndex: number,
  direction: number,
  total: number,
): number => {
  return (currentIndex + direction + total) % total
}
