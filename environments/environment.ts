

export const environment = {
  production: false,

  baseAuth: 'https://apidev-sdk.iserveu.online',
  baseAauthCamunda:'https://apidev-sdk.iserveu.online/cloudActive',
  baseNoAuth: 'https://services-v2.iserveu.online',
  camunda:'https://services.iserveu.online',
  camunda_base:'https://services-onprem.iserveu.online',
  // tokenApi:'https://services.iserveu.online/dev/common/usermgmt/oauth/token',
  tokenApi:'https://services-v2.iserveu.online/dev/common/usermgmt/user/login',



  endpoints: {
    fetch_all_fee: 'common/FMS/fetchAllFee',
    insert_fee: 'common/FMS/createFee',
    delete_fee: 'common/FMS/deleteFee',
    update_fee: 'common/FMS/updateFee',
    fetch_program: 'common/programManagement/fetchProgram',
    insert_program: 'common/programManagement/insertProgram',
    fetch_mcc:'NSDLMA/commission-admin/admin_service/mcc_list',
    pre_auth: 'hyper-mid/preAuth',
    payment_capture: 'hyper-mid/capture',
    fetch_all_merchant_details: 'common/payment-switch-onboarding/fetch_all_details',
    fetch_mcc_details:'common/payment-switch-onboarding/fetch_lim_details',
    fetch_fee_by_mcc:'common/fee_Mapping/fetchUnmapFee',
    decide_gateway: 'common/rental/decide-gateway',
    create_rental:'common/rental/create',
    fetchall_rental:'common/rental/fetchall', 
    fetch_all_settlement_reports:'common/FMS/fetchTxnFeeLogs',
    program_config:'common/programManagement/admPrmMap',
    fetch_programs_by_category:'fetchProgramsByCategory',
    fetch_prog_category:'common/programManagement/fetchCategory',
    admin_prog_fetch:'common/programManagement/admPrmFetch',
    unmap_prog:'common/programManagement/admPrmUnMap',
    fetch_fee_by_mid:'common/FMS/fetchFeeByMid',
    single_fee_map:'common/feeMapping/singleFeeMap',
    rental_report:'common/rental/ledger',
  
    //merchant onboard
    start_process:'common/camunda/startProcessInstance',
    get_form_schema:'common/camunda/getFormSchema',
    search_process_instance:'common/camunda/searchProcessInstances',
    complete_task:'common/camunda/completeTask',

    
  },

  encr_key:'a6T8tOCYiSzDTrcqPvCbJfy0wSQOVcfaevH0gtwCtoU=',
  pass_key:'QC62FQKXT2DQTO43LMWH5A44UKVPQ7LK5Y6HVHRQ3XTIKLDTB6HA',
  token:'Y29tbW9uLWFkbWlucy1vYXV0aDItY2xpZW50OmNvbW1vbi1hZG1pbnMtb2F1dGgtcGFzc3dvcmQ='

};
