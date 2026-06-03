import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '05ea711d763c410a8c533e012165d6f5'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'a0940579eab64545b2f88d6c1ff38372'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '05cdd96577dd4a3ab5cebe5065ef35e4'
                        key: {
                            application_file: 'e5a2bc1a303a4e09954a5e13e8c21996'
                            source_artifact: 'fbad2c3ae9a04713b03649bc8e393c16'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '1c7e1c183c68492289bc239872a96099'
                        key: {
                            name: 'x_snc_rn_comp_lib/kitchen-sink-main.js.map'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '347ae442d5de407d838987546853edbd'
                        key: {
                            name: 'x_snc_rn_comp_lib/kitchen-sink-main'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '50e09a1010f04173876c75529813935c'
                        key: {
                            name: 'x_snc_rn_comp_lib/main.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '6468c74f6f704f339c9cb09b20bbd32e'
                        key: {
                            endpoint: 'x_snc_rn_comp_lib_colour_schemes.do'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '854f24c814c14592ad2b91a82389a419'
                        key: {
                            name: 'x_snc_rn_comp_lib_kitchen_sink.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '8a1aecc6e59b48b082fc76464cce3219'
                        key: {
                            application_file: '1c7e1c183c68492289bc239872a96099'
                            source_artifact: '854f24c814c14592ad2b91a82389a419'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '8f970ce1453f455fa515c94ea33633ce'
                        key: {
                            application_file: '347ae442d5de407d838987546853edbd'
                            source_artifact: '854f24c814c14592ad2b91a82389a419'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'bdebe469653c4d46a1586e6f46ff3e41'
                        key: {
                            application_file: '50e09a1010f04173876c75529813935c'
                            source_artifact: 'fbad2c3ae9a04713b03649bc8e393c16'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'ce980b4372da473c9a2e4e5103b79001'
                        key: {
                            application_file: '6468c74f6f704f339c9cb09b20bbd32e'
                            source_artifact: 'fbad2c3ae9a04713b03649bc8e393c16'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'e308780478c94f7d93f947083c324900'
                        key: {
                            endpoint: 'x_snc_rn_comp_lib_kitchen_sink.do'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'e5a2bc1a303a4e09954a5e13e8c21996'
                        key: {
                            name: 'x_snc_rn_comp_lib/main'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e5cf8846e4ef4225a45ab6d2d9df13ba'
                        key: {
                            application_file: 'e308780478c94f7d93f947083c324900'
                            source_artifact: '854f24c814c14592ad2b91a82389a419'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'fbad2c3ae9a04713b03649bc8e393c16'
                        key: {
                            name: 'x_snc_rn_comp_lib_colour_schemes.do - BYOUI Files'
                        }
                    },
                ]
            }
        }
    }
}
