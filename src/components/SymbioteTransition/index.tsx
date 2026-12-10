import { useSymbioteTransition } from './hooks/useSymbioteTransition'
import { TransitionCanvas } from './styles'
import type { SymbioteTransitionProps } from './types'

export type {
  SymbioteTransitionDirection,
  SymbioteTransitionProps,
} from './types'

export const SymbioteTransition = (props: SymbioteTransitionProps) => {
  const { canvasRef } = useSymbioteTransition(props)

  if (!props.active) {
    return null
  }

  return <TransitionCanvas ref={canvasRef} aria-hidden='true' />
}
