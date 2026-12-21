import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { createDictionaryStore } from '../../src/client/store/dictionary.ts'
import { DictionarySection } from '../../src/client/ui/DictionarySection.tsx'

afterEach(cleanup)

const t = (key: string): string => key

function jsonFile(text: string): File {
  const file = new File(['unused'], 'dictionary.json', { type: 'application/json' })
  // jsdom's File does not always ship Blob.text(); the component only needs this.
  Object.defineProperty(file, 'text', { value: async () => text })
  return file
}

async function chooseFile(container: HTMLElement, file: File): Promise<void> {
  const input = container.querySelector('input[type="file"]') as HTMLInputElement
  Object.defineProperty(input, 'files', { value: [file], configurable: true })
  await act(async () => {
    fireEvent.change(input)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
}

it('summarizes each entry by the replacement it will actually produce', () => {
  const store = createDictionaryStore(null)
  store.add({ value: 'Alpha', category: 'dictionary' })
  store.add({ value: 'Beta', category: 'identity', note: '公司', replacement: 'placeholder' })
  store.add({ value: 'Gamma', category: 'secret', replacement: 'custom', replacementText: 'REDACTED' })
  store.add({ value: 'Delta', category: 'secret', replacement: 'custom' })

  render(<DictionarySection t={t} store={store} />)

  expect(screen.getByText('dictionary.effect.inherit')).toBeTruthy()
  expect(screen.getByText('dictionary.replacement.placeholder → 【自定义：公司】')).toBeTruthy()
  expect(screen.getByText('dictionary.replacement.custom → REDACTED')).toBeTruthy()
  const missing = screen.getByText('dictionary.effect.customMissing')
  expect(missing.getAttribute('data-warn')).toBe('true')
  expect(screen.getByText('公司')).toBeTruthy()
  expect(screen.getAllByText('category.secret')).toHaveLength(2)
})

it('adds a term with category, note and a per-entry custom replacement', () => {
  const store = createDictionaryStore(null)
  render(<DictionarySection t={t} store={store} />)

  fireEvent.click(screen.getByRole('button', { name: /dictionary\.addNew/ }))
  fireEvent.change(screen.getByLabelText('dictionary.valueLabel'), { target: { value: ' Project X ' } })
  fireEvent.click(screen.getByLabelText('dictionary.categoryLabel'))
  fireEvent.click(screen.getByRole('option', { name: 'category.identity' }))
  fireEvent.click(screen.getByLabelText('dictionary.replacementLabel'))
  fireEvent.click(screen.getByRole('option', { name: 'dictionary.replacement.custom' }))
  fireEvent.change(screen.getByLabelText('dictionary.noteLabel'), { target: { value: '公司名' } })

  // Custom replacement without any text is refused, not silently saved.
  fireEvent.click(screen.getByRole('button', { name: 'dictionary.add' }))
  expect(store.get()).toEqual([])
  expect(screen.getByRole('alert').textContent).toBe('dictionary.error.customRequired')

  fireEvent.change(screen.getByLabelText('dictionary.replacementTextLabel'), { target: { value: '某项目' } })
  fireEvent.click(screen.getByRole('button', { name: 'dictionary.add' }))

  expect(store.get()).toEqual([
    { value: 'Project X', category: 'identity', note: '公司名', replacement: 'custom', replacementText: '某项目' },
  ])
  expect(screen.queryByLabelText('dictionary.valueLabel')).toBeNull()
  expect(screen.getByText('dictionary.replacement.custom → 某项目')).toBeTruthy()
})

it('edits the term, category, note and replacement in place', () => {
  const store = createDictionaryStore(null)
  store.add({ value: 'Alpha', category: 'dictionary' })
  render(<DictionarySection t={t} store={store} />)

  fireEvent.click(screen.getByRole('button', { name: 'dictionary.edit' }))
  fireEvent.change(screen.getByLabelText('dictionary.valueLabel'), { target: { value: 'Beta' } })
  fireEvent.click(screen.getByLabelText('dictionary.categoryLabel'))
  fireEvent.click(screen.getByRole('option', { name: 'category.identity' }))
  fireEvent.click(screen.getByLabelText('dictionary.replacementLabel'))
  fireEvent.click(screen.getByRole('option', { name: 'dictionary.replacement.custom' }))
  fireEvent.change(screen.getByLabelText('dictionary.replacementTextLabel'), { target: { value: '代号' } })
  fireEvent.change(screen.getByLabelText('dictionary.noteLabel'), { target: { value: '公司' } })
  fireEvent.click(screen.getByRole('button', { name: 'dictionary.save' }))

  expect(store.get()).toEqual([
    { value: 'Beta', category: 'identity', note: '公司', replacement: 'custom', replacementText: '代号' },
  ])
  expect(screen.queryByRole('button', { name: 'dictionary.save' })).toBeNull()
  expect(screen.getByText('dictionary.replacement.custom → 代号')).toBeTruthy()
})

it('rejects a rename that collides with another term and can cancel the edit', () => {
  const store = createDictionaryStore(null)
  store.add({ value: 'Alpha', category: 'dictionary' })
  store.add({ value: 'Beta', category: 'dictionary' })
  render(<DictionarySection t={t} store={store} />)

  fireEvent.click(screen.getAllByRole('button', { name: 'dictionary.edit' })[0]!)
  fireEvent.change(screen.getByLabelText('dictionary.valueLabel'), { target: { value: 'beta' } })
  fireEvent.click(screen.getByRole('button', { name: 'dictionary.save' }))

  expect(store.get().map((entry) => entry.value)).toEqual(['Alpha', 'Beta'])
  expect(screen.getByRole('alert').textContent).toBe('dictionary.error.duplicate')

  fireEvent.click(screen.getByRole('button', { name: 'dictionary.cancel' }))
  expect(screen.queryByLabelText('dictionary.valueLabel')).toBeNull()
  expect(screen.getAllByRole('button', { name: 'dictionary.edit' })).toHaveLength(2)
})

it('can switch an entry back to following the global replacement', () => {
  const store = createDictionaryStore(null)
  store.add({ value: 'Alpha', category: 'dictionary', replacement: 'custom', replacementText: 'X' })
  render(<DictionarySection t={t} store={store} />)

  fireEvent.click(screen.getByRole('button', { name: 'dictionary.edit' }))
  fireEvent.click(screen.getByLabelText('dictionary.replacementLabel'))
  fireEvent.click(screen.getByRole('option', { name: 'dictionary.replacement.inherit' }))
  expect(screen.queryByLabelText('dictionary.replacementTextLabel')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'dictionary.save' }))

  expect(store.get()).toEqual([{ value: 'Alpha', category: 'dictionary' }])
})

it('asks before replacing the list from a JSON import and reports skipped entries', async () => {
  const withCounts = (key: string): string => {
    if (key === 'dictionary.import.confirmBody') return '{count} terms replace {current}'
    if (key === 'dictionary.import.done') return 'imported {count}'
    if (key === 'dictionary.import.skippedDone') return 'skipped {count}'
    return key
  }
  const store = createDictionaryStore(null)
  store.add({ value: 'Old', category: 'dictionary' })
  const { container } = render(<DictionarySection t={withCounts} store={store} />)

  await chooseFile(container, jsonFile(JSON.stringify([
    { value: 'New 1', category: 'identity' },
    { value: 'New 2', category: 'dictionary' },
    { value: '', category: 'dictionary' },
  ])))

  expect(screen.getByRole('group', { name: 'dictionary.import.confirmTitle' })).toBeTruthy()
  expect(screen.getByText('2 terms replace 1')).toBeTruthy()
  expect(store.get().map((entry) => entry.value)).toEqual(['Old'])

  fireEvent.click(screen.getByRole('button', { name: 'dictionary.import.confirmAction' }))
  expect(store.get()).toEqual([
    { value: 'New 1', category: 'identity' },
    { value: 'New 2', category: 'dictionary' },
  ])
  expect(screen.queryByRole('group', { name: 'dictionary.import.confirmTitle' })).toBeNull()
  expect(screen.getByRole('status').textContent).toBe('imported 2 skipped 1')
})

it('leaves the list untouched when an import preview is cancelled or the file is invalid', async () => {
  const store = createDictionaryStore(null)
  store.add({ value: 'Old', category: 'dictionary' })
  const { container } = render(<DictionarySection t={t} store={store} />)

  await chooseFile(container, jsonFile(JSON.stringify([{ value: 'New', category: 'identity' }])))
  expect(screen.getByRole('group', { name: 'dictionary.import.confirmTitle' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'dictionary.cancel' }))
  expect(screen.queryByRole('group', { name: 'dictionary.import.confirmTitle' })).toBeNull()
  expect(store.get().map((entry) => entry.value)).toEqual(['Old'])

  await chooseFile(container, jsonFile('{oops'))
  expect(screen.getByRole('alert').textContent).toBe('dictionary.error.importInvalid')
  expect(store.get().map((entry) => entry.value)).toEqual(['Old'])
})

it('clears the dictionary only after a second, explicit confirmation', () => {
  const store = createDictionaryStore(null)
  store.add({ value: 'Alpha', category: 'dictionary' })
  store.add({ value: 'Beta', category: 'dictionary' })
  render(<DictionarySection t={t} store={store} />)

  fireEvent.click(screen.getByRole('button', { name: 'dictionary.clear' }))
  expect(store.get()).toHaveLength(2)
  expect(screen.getByRole('button', { name: 'dictionary.clearConfirm' })).toBeTruthy()

  fireEvent.click(screen.getByRole('button', { name: 'dictionary.clearConfirm' }))
  expect(store.get()).toEqual([])
  expect(screen.getByRole('status').textContent).toBe('dictionary.clearDone')
  const clear = screen.getByRole('button', { name: 'dictionary.clear' }) as HTMLButtonElement
  expect(clear.disabled).toBe(true)
})
