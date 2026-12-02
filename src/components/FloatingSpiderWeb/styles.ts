import styled from 'styled-components'

export const FloatingSvg = styled.svg<{
  $size: number
  $opacity: number
  $top?: string
  $right?: string
  $bottom?: string
  $left?: string
  $rotate: number
}>`
  position: absolute;
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  opacity: ${({ $opacity }) => $opacity};
  pointer-events: none;
  z-index: 1;

  ${({ $top }) => ($top ? `top: ${$top};` : '')}
  ${({ $right }) => ($right ? `right: ${$right};` : '')}
  ${({ $bottom }) => ($bottom ? `bottom: ${$bottom};` : '')}
  ${({ $left }) => ($left ? `left: ${$left};` : '')}
  transform: rotate(${({ $rotate }) => `${$rotate}deg`});
`
