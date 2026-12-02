import { test } from '@playwright/test'
import { stubComponents } from '../../../integration_tests/mockApis/componentsApi'
import { login, resetStubs } from '../../../integration_tests/testUtils'
import { AccessibilityStatementHomepage } from './test.page'
import auth from '../../../integration_tests/mockApis/hmppsAuth'

test.describe('accessibility-statement', () => {
  test.beforeEach(async () => {
    await Promise.all([auth.stubSignInPage(), stubComponents()])
  })

  test.afterEach(async () => {
    await resetStubs()
  })

  test('should render accessibility statement page without role check', async ({ page }) => {
    await login(page, { name: 'A TestUser', roles: [] })
    await page.goto('/accessibility-statement')
    await new AccessibilityStatementHomepage(page).verifyContent()
  })
})
