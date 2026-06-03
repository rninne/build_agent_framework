import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import kitchenSinkPage from '../../client/kitchen-sink.html'

export const kitchen_sink_page = UiPage({
    $id: Now.ID['kitchen-sink-page'],
    endpoint: 'x_snc_rn_comp_lib_kitchen_sink.do',
    description: 'Component Library - Kitchen Sink Showcase',
    category: 'general',
    html: kitchenSinkPage,
    direct: true,
})
