/**
 * Test stand-in for `@deepseek-ai/dsh-client-ui-primitives`.
 *
 * The real package is a platform seed the DSH Web shell injects at runtime; it
 * is not on npm and not in this package's node_modules. Vitest aliases the
 * bare specifier here so importing the merged client works in jsdom. The
 * gateway half's own widgets are not under test here — glassbox's suite only
 * needs the module to evaluate and the controls to render as inert elements.
 */
import { createElement, forwardRef, type ReactNode } from 'react'

type Props = Record<string, unknown> & { children?: ReactNode }

function el(tag: string) {
  const Component = forwardRef<HTMLElement, Props>(function Stub(props, ref) {
    const { children, ...rest } = props
    return createElement(tag, { ...rest, ref }, children as ReactNode)
  })
  Component.displayName = `Stub(${tag})`
  return Component
}

const Div = el('div')
const Button = el('button')
const Input = el('input')
const Checkbox = el('input')
const Switch = el('button')
const Tag = el('span')
const HoverCard = Div
const Menu = Div
const SegmentedControl = Div
const SegmentedTabs = Div

function icon(): null {
  return null
}

const IconChevronDownOutlineRegular = icon
const IconChevronLeftOutlineRegular = icon
const IconChevronRightOutlineRegular = icon
const IconCloseOutlineRegular = icon
const IconCloseSmallOutlineRegular = icon
const IconInfoOutlineRegular = icon
const IconPlusOutlineRegular = icon
const IconRefreshOutlineRegular = icon
const IconTrashOutlineRegular = icon
const IconWarningOutlineRegular = icon

function RiskConfirmation(props: Props): ReactNode {
  const { children, confirmLabel, onConfirm, onCancel } = props
  if (children !== undefined) return children as ReactNode
  return createElement(
    'span',
    { 'data-stub': 'risk-confirmation' },
    createElement('button', { type: 'button', onClick: onConfirm as () => void }, String(confirmLabel ?? 'confirm')),
    createElement('button', { type: 'button', onClick: onCancel as () => void }, 'cancel'),
  )
}

export {
  Button,
  Checkbox,
  HoverCard,
  IconChevronDownOutlineRegular,
  IconChevronLeftOutlineRegular,
  IconChevronRightOutlineRegular,
  IconCloseOutlineRegular,
  IconCloseSmallOutlineRegular,
  IconInfoOutlineRegular,
  IconPlusOutlineRegular,
  IconRefreshOutlineRegular,
  IconTrashOutlineRegular,
  IconWarningOutlineRegular,
  Input,
  Menu,
  RiskConfirmation,
  SegmentedControl,
  SegmentedTabs,
  Switch,
  Tag,
}
