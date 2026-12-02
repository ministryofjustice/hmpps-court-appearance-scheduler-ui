import { Request, Response } from 'express'
import { Breadcrumbs } from '../../middleware/history/breadcrumbs'

export class AccessibilityStatementController {
  GET = async (_req: Request, res: Response): Promise<void> => {
    return res.render('accessibility-statement/view', {
      showBreadcrumbs: true,
      breadcrumbs: new Breadcrumbs(res),
    })
  }
}
