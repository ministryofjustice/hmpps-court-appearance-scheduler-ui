import { BaseTestPage } from '../../../integration_tests/pages/baseTestPage'

export class AccessibilityStatementHomepage extends BaseTestPage {
  async verifyContent() {
    return this.verify({
      pageUrl: /\/accessibility-statement/,
      title: 'Accessibility statement - Schedule a court appearance for a prisoner - DPS',
      heading: 'Accessibility statement',
    })
  }
}
