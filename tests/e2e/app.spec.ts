import { expect, test } from '@playwright/test'

test('application loads with an accessible input and MCA verification caveat', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'RegiLens' })).toBeVisible()
  await expect(page.getByText('CIN & LLPIN Intelligence Checker')).toBeVisible()
  await expect(
    page.getByText(
      'Validates official MCA structural and code-table rules. Does not query live MCA Master Data for active/struck-off status.',
    ),
  ).toBeVisible()

  const input = page.getByRole('textbox', { name: 'Identifiers, one per line' })
  await expect(input).toHaveAttribute('aria-describedby', 'identifier-input-help')
  await expect(page.getByText('Blank lines are ignored.', { exact: false })).toBeVisible()
})

test('CIN and LLPIN candidate input updates results', async ({ page }) => {
  await page.goto('/')
  const input = page.getByRole('textbox', { name: 'Identifiers, one per line' })

  await input.fill('U51101DL2007PTC157336')
  await expect(page.getByRole('status')).toContainText('1 identifier processed.')
  await expect(page.getByRole('row').filter({ hasText: 'U51101DL2007PTC157336' })).toHaveCount(1)
  await expect(page.getByText('Pattern Match', { exact: true })).toBeVisible()

  await input.fill('AAA-3273')
  await expect(page.getByRole('row').filter({ hasText: 'U51101DL2007PTC157336' })).toHaveCount(0)
  await expect(page.getByRole('row').filter({ hasText: 'AAA-3273' })).toHaveCount(1)
  await expect(page.getByText('Pattern Match', { exact: true })).toBeVisible()
})

test('editing input removes stale results and clearing input restores the empty state', async ({
  page,
}) => {
  await page.goto('/')
  const input = page.getByRole('textbox', { name: 'Identifiers, one per line' })

  await input.fill('U51101DL2007PTC157336')
  await expect(page.getByRole('row').filter({ hasText: 'U51101DL2007PTC157336' })).toHaveCount(1)

  await input.fill('AAA-3273')
  await expect(page.getByRole('row').filter({ hasText: 'U51101DL2007PTC157336' })).toHaveCount(0)

  await input.fill('')
  await expect(page.getByText('No non-empty identifiers were parsed.')).toBeVisible()
})

test('mixed batches render valid, invalid, unsupported, and unknown results', async ({ page }) => {
  await page.goto('/')
  await page
    .getByRole('textbox', { name: 'Identifiers, one per line' })
    .fill('U51101DL2007PTC157336\nAAA-3273\nU51101DL2007PTC15733\nAAA3273\nFLLPIN\nbad')

  await expect(page.getByRole('status')).toContainText('6 identifiers processed.')
  await expect(page.getByText('Pattern Match', { exact: true })).toHaveCount(2)
  await expect(page.getByText('Pattern Mismatch', { exact: true })).toHaveCount(1)
  await expect(page.getByText('Unsupported format')).toHaveCount(1)
  await expect(page.getByText('Unknown identifier type')).toHaveCount(2)
})

test('duplicates and blank lines preserve source traceability', async ({ page }) => {
  await page.goto('/')
  await page
    .getByRole('textbox', { name: 'Identifiers, one per line' })
    .fill('AAA-3273\n\n  AAA-3273  \nbad')

  await expect(page.getByText('Ignored blank line: 2')).toBeVisible()
  await expect(page.getByText('First seen on line 1')).toBeVisible()

  const badRow = page.getByRole('row').filter({ hasText: 'bad' })
  await expect(badRow.locator('td').nth(0)).toHaveText('4')
})

test('long input does not crash the application', async ({ page }) => {
  await page.goto('/')
  const input = Array.from({ length: 500 }, (_, index) =>
    index % 2 === 0 ? 'AAA-3273' : 'BAD',
  ).join('\n')

  await page.getByRole('textbox', { name: 'Identifiers, one per line' }).fill(input)

  await expect(page.getByRole('status')).toContainText('500 identifiers processed.')
  await expect(page.getByRole('row')).toHaveCount(501)
})

test('result summary is announced and table region is keyboard accessible', async ({ page }) => {
  await page.goto('/')
  const input = page.getByRole('textbox', { name: 'Identifiers, one per line' })
  await input.fill('AAA-3273')

  await expect(page.getByRole('status')).toContainText('1 identifier processed.')

  await input.focus()
  await page.keyboard.press('Tab')

  const tableRegion = page.getByRole('region', { name: 'Validation results table' })
  await expect(tableRegion).toBeFocused()
  await expect(tableRegion).toHaveAttribute('tabindex', '0')
  await expect(tableRegion).toHaveCSS('outline-style', 'solid')
})

test('page-level overflow stays contained at mobile, tablet, and desktop widths', async ({
  page,
}) => {
  await page.goto('/')
  await page
    .getByRole('textbox', { name: 'Identifiers, one per line' })
    .fill(`U51101DL2007PTC157336\nAAA-3273\n${'X'.repeat(200)}\nbad`)

  const viewports = [
    { width: 320, height: 720 },
    { width: 375, height: 812 },
    { width: 768, height: 1024 },
    { width: 1280, height: 800 },
  ]

  for (const viewport of viewports) {
    await page.setViewportSize(viewport)

    const overflow = await page.evaluate(() => ({
      pageScrollWidth: document.documentElement.scrollWidth,
      pageClientWidth: document.documentElement.clientWidth,
    }))

    expect(overflow.pageScrollWidth).toBeLessThanOrEqual(overflow.pageClientWidth)
    await expect(page.getByRole('region', { name: 'Validation results table' })).toBeVisible()
  }
})
