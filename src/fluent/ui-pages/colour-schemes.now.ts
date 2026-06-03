import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import colourSchemesPage from '../../client/index.html'

export const colour_schemes_page = UiPage({
    $id: Now.ID['colour-schemes-page'],
    endpoint: 'x_snc_rn_comp_lib_colour_schemes.do',
    description: 'Component Library - Seasonal Colour Scheme Showcase',
    category: 'general',
    html: colourSchemesPage,
    direct: true,
})
