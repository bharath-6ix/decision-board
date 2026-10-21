
// ---------------- Type Definitions which can be imported from ./RuntimeTypes -------------------------
export interface TableRegistrations extends BaseTableRegistrations {
    "account": account,
    "contact": contact,
    "msdyn_workorder": msdyn_workorder,
    "msdyn_priority": msdyn_priority,
    "bookableresource": bookableresource,
    "bookableresourcebooking": bookableresourcebooking,
    "bookingstatus": bookingstatus,
    "msdyn_resourcerequirement": msdyn_resourcerequirement,
    "cr5c8_partsorder": cr5c8_partsorder,
    "phonecall": phonecall,
    "bookableresourcecharacteristic": bookableresourcecharacteristic,
    "msdyn_requirementcharacteristic": msdyn_requirementcharacteristic,
    "characteristic": characteristic,
    "msdyn_timeoffrequest": msdyn_timeoffrequest,
    "msdyn_resourceterritory": msdyn_resourceterritory,
    "territory": territory,
    "cr5c8_partdependency": cr5c8_partdependency,
    "cr5c8_demoscenario": cr5c8_demoscenario,
    "cr5c8_customerbriefing": cr5c8_customerbriefing,
}

export interface EnumRegistrations extends BaseEnumRegistrations {
    "account-statecode": account_statecode,
    "account-statuscode": account_statuscode,
    "account-accountcategorycode": account_accountcategorycode,
    "account-accountclassificationcode": account_accountclassificationcode,
    "account-accountratingcode": account_accountratingcode,
    "account-address1_addresstypecode": account_address1_addresstypecode,
    "account-address1_freighttermscode": account_address1_freighttermscode,
    "account-address1_shippingmethodcode": account_address1_shippingmethodcode,
    "account-address2_addresstypecode": account_address2_addresstypecode,
    "account-address2_freighttermscode": account_address2_freighttermscode,
    "account-address2_shippingmethodcode": account_address2_shippingmethodcode,
    "account-businesstypecode": account_businesstypecode,
    "account-creditonhold": account_creditonhold,
    "account-customersizecode": account_customersizecode,
    "account-customertypecode": account_customertypecode,
    "account-donotbulkemail": account_donotbulkemail,
    "account-donotbulkpostalmail": account_donotbulkpostalmail,
    "account-donotemail": account_donotemail,
    "account-donotfax": account_donotfax,
    "account-donotphone": account_donotphone,
    "account-donotpostalmail": account_donotpostalmail,
    "account-donotsendmm": account_donotsendmm,
    "account-followemail": account_followemail,
    "account-industrycode": account_industrycode,
    "account-marketingonly": account_marketingonly,
    "account-merged": account_merged,
    "account-msdyn_gdproptout": account_msdyn_gdproptout,
    "account-msdyn_taxexempt": account_msdyn_taxexempt,
    "account-msdyn_travelchargetype": account_msdyn_travelchargetype,
    "account-ownershipcode": account_ownershipcode,
    "account-participatesinworkflow": account_participatesinworkflow,
    "account-paymenttermscode": account_paymenttermscode,
    "account-preferredappointmentdaycode": account_preferredappointmentdaycode,
    "account-preferredappointmenttimecode": account_preferredappointmenttimecode,
    "account-preferredcontactmethodcode": account_preferredcontactmethodcode,
    "account-shippingmethodcode": account_shippingmethodcode,
    "account-territorycode": account_territorycode,
    "contact-statecode": contact_statecode,
    "contact-statuscode": contact_statuscode,
    "contact-accountrolecode": contact_accountrolecode,
    "contact-address1_addresstypecode": contact_address1_addresstypecode,
    "contact-address1_freighttermscode": contact_address1_freighttermscode,
    "contact-address1_shippingmethodcode": contact_address1_shippingmethodcode,
    "contact-address2_addresstypecode": contact_address2_addresstypecode,
    "contact-address2_freighttermscode": contact_address2_freighttermscode,
    "contact-address2_shippingmethodcode": contact_address2_shippingmethodcode,
    "contact-address3_addresstypecode": contact_address3_addresstypecode,
    "contact-address3_freighttermscode": contact_address3_freighttermscode,
    "contact-address3_shippingmethodcode": contact_address3_shippingmethodcode,
    "contact-adx_confirmremovepassword": contact_adx_confirmremovepassword,
    "contact-adx_identity_emailaddress1confirmed": contact_adx_identity_emailaddress1confirmed,
    "contact-adx_identity_locallogindisabled": contact_adx_identity_locallogindisabled,
    "contact-adx_identity_lockoutenabled": contact_adx_identity_lockoutenabled,
    "contact-adx_identity_logonenabled": contact_adx_identity_logonenabled,
    "contact-adx_identity_mobilephoneconfirmed": contact_adx_identity_mobilephoneconfirmed,
    "contact-adx_identity_twofactorenabled": contact_adx_identity_twofactorenabled,
    "contact-adx_profilealert": contact_adx_profilealert,
    "contact-adx_profileisanonymous": contact_adx_profileisanonymous,
    "contact-creditonhold": contact_creditonhold,
    "contact-customersizecode": contact_customersizecode,
    "contact-customertypecode": contact_customertypecode,
    "contact-donotbulkemail": contact_donotbulkemail,
    "contact-donotbulkpostalmail": contact_donotbulkpostalmail,
    "contact-donotemail": contact_donotemail,
    "contact-donotfax": contact_donotfax,
    "contact-donotphone": contact_donotphone,
    "contact-donotpostalmail": contact_donotpostalmail,
    "contact-donotsendmm": contact_donotsendmm,
    "contact-educationcode": contact_educationcode,
    "contact-familystatuscode": contact_familystatuscode,
    "contact-followemail": contact_followemail,
    "contact-gendercode": contact_gendercode,
    "contact-haschildrencode": contact_haschildrencode,
    "contact-isbackofficecustomer": contact_isbackofficecustomer,
    "contact-leadsourcecode": contact_leadsourcecode,
    "contact-marketingonly": contact_marketingonly,
    "contact-merged": contact_merged,
    "contact-msdyn_decisioninfluencetag": contact_msdyn_decisioninfluencetag,
    "contact-msdyn_disablewebtracking": contact_msdyn_disablewebtracking,
    "contact-msdyn_gdproptout": contact_msdyn_gdproptout,
    "contact-msdyn_isassistantinorgchart": contact_msdyn_isassistantinorgchart,
    "contact-msdyn_isminor": contact_msdyn_isminor,
    "contact-msdyn_isminorwithparentalconsent": contact_msdyn_isminorwithparentalconsent,
    "contact-msdyn_orgchangestatus": contact_msdyn_orgchangestatus,
    "contact-mspp_userpreferredlcid": contact_mspp_userpreferredlcid,
    "contact-participatesinworkflow": contact_participatesinworkflow,
    "contact-paymenttermscode": contact_paymenttermscode,
    "contact-preferredappointmentdaycode": contact_preferredappointmentdaycode,
    "contact-preferredappointmenttimecode": contact_preferredappointmenttimecode,
    "contact-preferredcontactmethodcode": contact_preferredcontactmethodcode,
    "contact-shippingmethodcode": contact_shippingmethodcode,
    "contact-territorycode": contact_territorycode,
    "msdyn_workorder-statecode": msdyn_workorder_statecode,
    "msdyn_workorder-statuscode": msdyn_workorder_statuscode,
    "msdyn_workorder-msdyn_followuprequired": msdyn_workorder_msdyn_followuprequired,
    "msdyn_workorder-msdyn_isfollowup": msdyn_workorder_msdyn_isfollowup,
    "msdyn_workorder-msdyn_ismobile": msdyn_workorder_msdyn_ismobile,
    "msdyn_workorder-msdyn_systemstatus": msdyn_workorder_msdyn_systemstatus,
    "msdyn_workorder-msdyn_taxable": msdyn_workorder_msdyn_taxable,
    "msdyn_workorder-msdyn_worklocation": msdyn_workorder_msdyn_worklocation,
    "msdyn_priority-statecode": msdyn_priority_statecode,
    "msdyn_priority-statuscode": msdyn_priority_statuscode,
    "msdyn_priority-msdyn_levelofimportance": msdyn_priority_msdyn_levelofimportance,
    "bookableresource-statecode": bookableresource_statecode,
    "bookableresource-statuscode": bookableresource_statuscode,
    "bookableresource-msdyn_crewstrategy": bookableresource_msdyn_crewstrategy,
    "bookableresource-msdyn_derivecapacity": bookableresource_msdyn_derivecapacity,
    "bookableresource-msdyn_displayonscheduleassistant": bookableresource_msdyn_displayonscheduleassistant,
    "bookableresource-msdyn_displayonscheduleboard": bookableresource_msdyn_displayonscheduleboard,
    "bookableresource-msdyn_enableappointments": bookableresource_msdyn_enableappointments,
    "bookableresource-msdyn_enabledforfieldservicemobile": bookableresource_msdyn_enabledforfieldservicemobile,
    "bookableresource-msdyn_enabledripscheduling": bookableresource_msdyn_enabledripscheduling,
    "bookableresource-msdyn_enableoutlookschedules": bookableresource_msdyn_enableoutlookschedules,
    "bookableresource-msdyn_endlocation": bookableresource_msdyn_endlocation,
    "bookableresource-msdyn_generictype": bookableresource_msdyn_generictype,
    "bookableresource-msdyn_pooltype": bookableresource_msdyn_pooltype,
    "bookableresource-msdyn_startlocation": bookableresource_msdyn_startlocation,
    "bookableresource-msdyn_timeoffapprovalrequired": bookableresource_msdyn_timeoffapprovalrequired,
    "bookableresource-resourcetype": bookableresource_resourcetype,
    "bookableresourcebooking-statecode": bookableresourcebooking_statecode,
    "bookableresourcebooking-statuscode": bookableresourcebooking_statuscode,
    "bookableresourcebooking-bookingtype": bookableresourcebooking_bookingtype,
    "bookableresourcebooking-msdyn_acceptcascadecrewchanges": bookableresourcebooking_msdyn_acceptcascadecrewchanges,
    "bookableresourcebooking-msdyn_allowoverlapping": bookableresourcebooking_msdyn_allowoverlapping,
    "bookableresourcebooking-msdyn_bookingmethod": bookableresourcebooking_msdyn_bookingmethod,
    "bookableresourcebooking-msdyn_cascadecrewchanges": bookableresourcebooking_msdyn_cascadecrewchanges,
    "bookableresourcebooking-msdyn_crewmembertype": bookableresourcebooking_msdyn_crewmembertype,
    "bookableresourcebooking-msdyn_optimizationrank": bookableresourcebooking_msdyn_optimizationrank,
    "bookableresourcebooking-msdyn_preventtimestampcreation": bookableresourcebooking_msdyn_preventtimestampcreation,
    "bookableresourcebooking-msdyn_quickNoteAction": bookableresourcebooking_msdyn_quickNoteAction,
    "bookableresourcebooking-msdyn_restrictto": bookableresourcebooking_msdyn_restrictto,
    "bookableresourcebooking-msdyn_traveltimecalculationtype": bookableresourcebooking_msdyn_traveltimecalculationtype,
    "bookableresourcebooking-msdyn_traveltimerescheduling": bookableresourcebooking_msdyn_traveltimerescheduling,
    "bookableresourcebooking-msdyn_worklocation": bookableresourcebooking_msdyn_worklocation,
    "bookingstatus-statecode": bookingstatus_statecode,
    "bookingstatus-statuscode": bookingstatus_statuscode,
    "bookingstatus-msdyn_fieldservicestatus": bookingstatus_msdyn_fieldservicestatus,
    "bookingstatus-msdyn_optimizationmethod": bookingstatus_msdyn_optimizationmethod,
    "bookingstatus-msdyn_serviceappointmentstatus": bookingstatus_msdyn_serviceappointmentstatus,
    "bookingstatus-msdyn_statuscompletesworkorder": bookingstatus_msdyn_statuscompletesworkorder,
    "bookingstatus-status": bookingstatus_status,
    "msdyn_resourcerequirement-statecode": msdyn_resourcerequirement_statecode,
    "msdyn_resourcerequirement-statuscode": msdyn_resourcerequirement_statuscode,
    "msdyn_resourcerequirement-msdyn_allocationmethod": msdyn_resourcerequirement_msdyn_allocationmethod,
    "msdyn_resourcerequirement-msdyn_isprimary": msdyn_resourcerequirement_msdyn_isprimary,
    "msdyn_resourcerequirement-msdyn_istemplate": msdyn_resourcerequirement_msdyn_istemplate,
    "msdyn_resourcerequirement-msdyn_pooltype": msdyn_resourcerequirement_msdyn_pooltype,
    "msdyn_resourcerequirement-msdyn_resourcetype": msdyn_resourcerequirement_msdyn_resourcetype,
    "msdyn_resourcerequirement-msdyn_worklocation": msdyn_resourcerequirement_msdyn_worklocation,
    "cr5c8_partsorder-statecode": cr5c8_partsorder_statecode,
    "cr5c8_partsorder-statuscode": cr5c8_partsorder_statuscode,
    "cr5c8_partsorder-cr5c8_status": cr5c8_partsorder_cr5c8_status,
    "phonecall-statecode": phonecall_statecode,
    "phonecall-statuscode": phonecall_statuscode,
    "phonecall-directioncode": phonecall_directioncode,
    "phonecall-isbilled": phonecall_isbilled,
    "phonecall-isregularactivity": phonecall_isregularactivity,
    "phonecall-isworkflowcreated": phonecall_isworkflowcreated,
    "phonecall-leftvoicemail": phonecall_leftvoicemail,
    "phonecall-prioritycode": phonecall_prioritycode,
    "bookableresourcecharacteristic-statecode": bookableresourcecharacteristic_statecode,
    "bookableresourcecharacteristic-statuscode": bookableresourcecharacteristic_statuscode,
    "msdyn_requirementcharacteristic-statecode": msdyn_requirementcharacteristic_statecode,
    "msdyn_requirementcharacteristic-statuscode": msdyn_requirementcharacteristic_statuscode,
    "characteristic-statecode": characteristic_statecode,
    "characteristic-statuscode": characteristic_statuscode,
    "characteristic-characteristictype": characteristic_characteristictype,
    "msdyn_timeoffrequest-statecode": msdyn_timeoffrequest_statecode,
    "msdyn_timeoffrequest-statuscode": msdyn_timeoffrequest_statuscode,
    "msdyn_resourceterritory-statecode": msdyn_resourceterritory_statecode,
    "msdyn_resourceterritory-statuscode": msdyn_resourceterritory_statuscode,
    "cr5c8_partdependency-statecode": cr5c8_partdependency_statecode,
    "cr5c8_partdependency-statuscode": cr5c8_partdependency_statuscode,
    "cr5c8_demoscenario-statecode": cr5c8_demoscenario_statecode,
    "cr5c8_demoscenario-statuscode": cr5c8_demoscenario_statuscode,
    "cr5c8_customerbriefing-statecode": cr5c8_customerbriefing_statecode,
    "cr5c8_customerbriefing-statuscode": cr5c8_customerbriefing_statuscode,
}

export type account = TableRow<{
    // Primary Key Column
    readonly accountid: string,
    // This is an image encoded as a base64 string
    entityimage: string,
    name: string,
    processid: string,
    statecode: account_statecode,
    statuscode: account_statuscode,
    accountcategorycode: account_accountcategorycode,
    accountclassificationcode: account_accountclassificationcode,
    accountnumber: string,
    accountratingcode: account_accountratingcode,
    address1_addressid: string,
    address1_addresstypecode: account_address1_addresstypecode,
    address1_city: string,
        readonly address1_composite: string,
    address1_country: string,
    address1_county: string,
    address1_fax: string,
    address1_freighttermscode: account_address1_freighttermscode,
    address1_latitude: number,
    address1_line1: string,
    address1_line2: string,
    address1_line3: string,
    address1_longitude: number,
    address1_name: string,
    address1_postalcode: string,
    address1_postofficebox: string,
    address1_primarycontactname: string,
    address1_shippingmethodcode: account_address1_shippingmethodcode,
    address1_stateorprovince: string,
    address1_telephone1: string,
    address1_telephone2: string,
    address1_telephone3: string,
    address1_upszone: string,
    address1_utcoffset: number,
    address2_addressid: string,
    address2_addresstypecode: account_address2_addresstypecode,
    address2_city: string,
        readonly address2_composite: string,
    address2_country: string,
    address2_county: string,
    address2_fax: string,
    address2_freighttermscode: account_address2_freighttermscode,
    address2_latitude: number,
    address2_line1: string,
    address2_line2: string,
    address2_line3: string,
    address2_longitude: number,
    address2_name: string,
    address2_postalcode: string,
    address2_postofficebox: string,
    address2_primarycontactname: string,
    address2_shippingmethodcode: account_address2_shippingmethodcode,
    address2_stateorprovince: string,
    address2_telephone1: string,
    address2_telephone2: string,
    address2_telephone3: string,
    address2_upszone: string,
    address2_utcoffset: number,
    adx_createdbyipaddress: string,
    adx_createdbyusername: string,
    adx_modifiedbyipaddress: string,
    adx_modifiedbyusername: string,
        readonly aging30: number,
        readonly aging30_base: number,
        readonly aging60: number,
        readonly aging60_base: number,
        readonly aging90: number,
        readonly aging90_base: number,
    businesstypecode: account_businesstypecode,
        // Foreign Key Column
        readonly _createdbyexternalparty_value: `/externalparty(${string})`,
    creditlimit: number,
        readonly creditlimit_base: number,
    creditonhold: account_creditonhold,
    customersizecode: account_customersizecode,
    customertypecode: account_customertypecode,
        // Foreign Key Column
        readonly _defaultpricelevelid_value: `/pricelevel(${string})`,
    description: string,
    donotbulkemail: account_donotbulkemail,
    donotbulkpostalmail: account_donotbulkpostalmail,
    donotemail: account_donotemail,
    donotfax: account_donotfax,
    donotphone: account_donotphone,
    donotpostalmail: account_donotpostalmail,
    donotsendmm: account_donotsendmm,
    emailaddress1: string,
    emailaddress2: string,
    emailaddress3: string,
        readonly exchangerate: number,
    fax: string,
    followemail: account_followemail,
    ftpsiteurl: string,
    industrycode: account_industrycode,
    lastonholdtime: Date,
    lastusedincampaign: Date,
    marketcap: number,
        readonly marketcap_base: number,
    marketingonly: account_marketingonly,
        // Foreign Key Column
        readonly _masterid_value: `/account(${string})`,
        readonly merged: account_merged,
        // Foreign Key Column
        readonly _modifiedbyexternalparty_value: `/externalparty(${string})`,
        // Foreign Key Column
    _msa_managingpartnerid_value: `/account(${string})`,
        // Foreign Key Column
        readonly _msdyn_accountkpiid_value: `/msdyn_accountkpiitem(${string})`,
        // Foreign Key Column
    _msdyn_billingaccount_value: `/account(${string})`,
    msdyn_gdproptout: account_msdyn_gdproptout,
        // Foreign Key Column
    _msdyn_preferredresource_value: `/bookableresource(${string})`,
    msdyn_primarytimezone: number,
        // Foreign Key Column
        readonly _msdyn_salesaccelerationinsightid_value: `/msdyn_salesaccelerationinsight(${string})`,
        // Foreign Key Column
        readonly _msdyn_salestaxcode_value: `/msdyn_taxcode(${string})`,
        // Foreign Key Column
        readonly _msdyn_segmentid_value: `/msdyn_segment(${string})`,
        // Foreign Key Column
    _msdyn_serviceterritory_value: `/territory(${string})`,
    msdyn_taxexempt: account_msdyn_taxexempt,
    msdyn_taxexemptnumber: string,
    msdyn_travelcharge: number,
        readonly msdyn_travelcharge_base: number,
    msdyn_travelchargetype: account_msdyn_travelchargetype,
        // Foreign Key Column
        readonly _msdyn_workhourtemplate_value: `/msdyn_workhourtemplate(${string})`,
    msdyn_workorderinstructions: string,
    numberofemployees: number,
        readonly onholdtime: number,
        readonly opendeals: number,
        readonly opendeals_date: Date,
        readonly opendeals_state: number,
        readonly openrevenue: number,
        readonly openrevenue_base: number,
        readonly openrevenue_date: Date,
        readonly openrevenue_state: number,
        // Foreign Key Column
        readonly _originatingleadid_value: `/lead(${string})`,
    ownershipcode: account_ownershipcode,
        // Foreign Key Column
    _parentaccountid_value: `/account(${string})`,
    participatesinworkflow: account_participatesinworkflow,
    paymenttermscode: account_paymenttermscode,
    preferredappointmentdaycode: account_preferredappointmentdaycode,
    preferredappointmenttimecode: account_preferredappointmenttimecode,
    preferredcontactmethodcode: account_preferredcontactmethodcode,
        // Foreign Key Column
        readonly _preferredequipmentid_value: `/equipment(${string})`,
        // Foreign Key Column
        readonly _preferredserviceid_value: `/service(${string})`,
        // Foreign Key Column
        readonly _preferredsystemuserid_value: `/systemuser(${string})`,
        // Foreign Key Column
    _primarycontactid_value: `/contact(${string})`,
    primarysatoriid: string,
    primarytwitterid: string,
    revenue: number,
        readonly revenue_base: number,
    sharesoutstanding: number,
    shippingmethodcode: account_shippingmethodcode,
    sic: string,
        // Foreign Key Column
        readonly _slaid_value: `/sla(${string})`,
        // Foreign Key Column
        readonly _slainvokedid_value: `/sla(${string})`,
    stageid: string,
    stockexchange: string,
    teamsfollowed: number,
    telephone1: string,
    telephone2: string,
    telephone3: string,
    territorycode: account_territorycode,
        // Foreign Key Column
    _territoryid_value: `/territory(${string})`,
    tickersymbol: string,
        readonly timespentbymeonemailandmeetings: string,
        // Foreign Key Column
        readonly _transactioncurrencyid_value: `/transactioncurrency(${string})`,
    traversedpath: string,
    websiteurl: string,
    yominame: string,
}>
export type contact = TableRow<{
    // Primary Key Column
    readonly contactid: string,
    // This is an image encoded as a base64 string
    entityimage: string,
        readonly fullname: string,
    processid: string,
    statecode: contact_statecode,
    statuscode: contact_statuscode,
        // Foreign Key Column
        readonly _accountid_value: `/account(${string})`,
    accountrolecode: contact_accountrolecode,
    address1_addressid: string,
    address1_addresstypecode: contact_address1_addresstypecode,
    address1_city: string,
        readonly address1_composite: string,
    address1_country: string,
    address1_county: string,
    address1_fax: string,
    address1_freighttermscode: contact_address1_freighttermscode,
    address1_latitude: number,
    address1_line1: string,
    address1_line2: string,
    address1_line3: string,
    address1_longitude: number,
    address1_name: string,
    address1_postalcode: string,
    address1_postofficebox: string,
    address1_primarycontactname: string,
    address1_shippingmethodcode: contact_address1_shippingmethodcode,
    address1_stateorprovince: string,
    address1_telephone1: string,
    address1_telephone2: string,
    address1_telephone3: string,
    address1_upszone: string,
    address1_utcoffset: number,
    address2_addressid: string,
    address2_addresstypecode: contact_address2_addresstypecode,
    address2_city: string,
        readonly address2_composite: string,
    address2_country: string,
    address2_county: string,
    address2_fax: string,
    address2_freighttermscode: contact_address2_freighttermscode,
    address2_latitude: number,
    address2_line1: string,
    address2_line2: string,
    address2_line3: string,
    address2_longitude: number,
    address2_name: string,
    address2_postalcode: string,
    address2_postofficebox: string,
    address2_primarycontactname: string,
    address2_shippingmethodcode: contact_address2_shippingmethodcode,
    address2_stateorprovince: string,
    address2_telephone1: string,
    address2_telephone2: string,
    address2_telephone3: string,
    address2_upszone: string,
    address2_utcoffset: number,
    address3_addressid: string,
    address3_addresstypecode: contact_address3_addresstypecode,
    address3_city: string,
        readonly address3_composite: string,
    address3_country: string,
    address3_county: string,
    address3_fax: string,
    address3_freighttermscode: contact_address3_freighttermscode,
    address3_latitude: number,
    address3_line1: string,
    address3_line2: string,
    address3_line3: string,
    address3_longitude: number,
    address3_name: string,
    address3_postalcode: string,
    address3_postofficebox: string,
    address3_primarycontactname: string,
    address3_shippingmethodcode: contact_address3_shippingmethodcode,
    address3_stateorprovince: string,
    address3_telephone1: string,
    address3_telephone2: string,
    address3_telephone3: string,
    address3_upszone: string,
    address3_utcoffset: number,
    adx_confirmremovepassword: contact_adx_confirmremovepassword,
    adx_createdbyipaddress: string,
    adx_createdbyusername: string,
    adx_identity_accessfailedcount: number,
    adx_identity_emailaddress1confirmed: contact_adx_identity_emailaddress1confirmed,
    adx_identity_lastsuccessfullogin: Date,
    adx_identity_locallogindisabled: contact_adx_identity_locallogindisabled,
    adx_identity_lockoutenabled: contact_adx_identity_lockoutenabled,
    adx_identity_lockoutenddate: Date,
    adx_identity_logonenabled: contact_adx_identity_logonenabled,
    adx_identity_mobilephoneconfirmed: contact_adx_identity_mobilephoneconfirmed,
    adx_identity_newpassword: string,
    adx_identity_passwordhash: string,
    adx_identity_securitystamp: string,
    adx_identity_twofactorenabled: contact_adx_identity_twofactorenabled,
    adx_identity_username: string,
    adx_modifiedbyipaddress: string,
    adx_modifiedbyusername: string,
    adx_organizationname: string,
    adx_preferredlcid: number,
    adx_profilealert: contact_adx_profilealert,
    adx_profilealertdate: Date,
    adx_profilealertinstructions: string,
    adx_profileisanonymous: contact_adx_profileisanonymous,
    adx_profilelastactivity: Date,
    adx_profilemodifiedon: Date,
    adx_publicprofilecopy: string,
    adx_timezone: number,
        readonly aging30: number,
        readonly aging30_base: number,
        readonly aging60: number,
        readonly aging60_base: number,
        readonly aging90: number,
        readonly aging90_base: number,
    anniversary: Date,
    annualincome: number,
        readonly annualincome_base: number,
    assistantname: string,
    assistantphone: string,
    birthdate: Date,
    business2: string,
    businesscard: string,
    businesscardattributes: string,
    callback: string,
    childrensnames: string,
    company: string,
        // Foreign Key Column
        readonly _createdbyexternalparty_value: `/externalparty(${string})`,
    creditlimit: number,
        readonly creditlimit_base: number,
    creditonhold: contact_creditonhold,
    customersizecode: contact_customersizecode,
    customertypecode: contact_customertypecode,
        // Foreign Key Column
        readonly _defaultpricelevelid_value: `/pricelevel(${string})`,
    department: string,
    description: string,
    donotbulkemail: contact_donotbulkemail,
    donotbulkpostalmail: contact_donotbulkpostalmail,
    donotemail: contact_donotemail,
    donotfax: contact_donotfax,
    donotphone: contact_donotphone,
    donotpostalmail: contact_donotpostalmail,
    donotsendmm: contact_donotsendmm,
    educationcode: contact_educationcode,
    emailaddress1: string,
    emailaddress2: string,
    emailaddress3: string,
    employeeid: string,
        readonly exchangerate: number,
    externaluseridentifier: string,
    familystatuscode: contact_familystatuscode,
    fax: string,
    firstname: string,
    followemail: contact_followemail,
    ftpsiteurl: string,
    gendercode: contact_gendercode,
    governmentid: string,
    haschildrencode: contact_haschildrencode,
    home2: string,
    isbackofficecustomer: contact_isbackofficecustomer,
    jobtitle: string,
    lastname: string,
    lastonholdtime: Date,
    lastusedincampaign: Date,
    leadsourcecode: contact_leadsourcecode,
    managername: string,
    managerphone: string,
    marketingonly: contact_marketingonly,
        // Foreign Key Column
        readonly _masterid_value: `/contact(${string})`,
        readonly merged: contact_merged,
    middlename: string,
    mobilephone: string,
        // Foreign Key Column
        readonly _modifiedbyexternalparty_value: `/externalparty(${string})`,
        // Foreign Key Column
    _msa_managingpartnerid_value: `/account(${string})`,
        // Foreign Key Column
        readonly _msdyn_contactkpiid_value: `/msdyn_contactkpiitem(${string})`,
    msdyn_decisioninfluencetag: contact_msdyn_decisioninfluencetag,
    msdyn_disablewebtracking: contact_msdyn_disablewebtracking,
    msdyn_gdproptout: contact_msdyn_gdproptout,
    msdyn_isassistantinorgchart: contact_msdyn_isassistantinorgchart,
    msdyn_isminor: contact_msdyn_isminor,
    msdyn_isminorwithparentalconsent: contact_msdyn_isminorwithparentalconsent,
    msdyn_orgchangestatus: contact_msdyn_orgchangestatus,
    msdyn_portaltermsagreementdate: Date,
    msdyn_primarytimezone: number,
    mspp_userpreferredlcid: contact_mspp_userpreferredlcid,
    nickname: string,
    numberofchildren: number,
        readonly onholdtime: number,
        // Foreign Key Column
        readonly _originatingleadid_value: `/lead(${string})`,
    pager: string,
        // Foreign Key Column
        readonly _parentcontactid_value: `/contact(${string})`,
        // Foreign Key Column
    _parentcustomerid_value: `/account(${string})` | `/contact(${string})`,
    participatesinworkflow: contact_participatesinworkflow,
    paymenttermscode: contact_paymenttermscode,
    preferredappointmentdaycode: contact_preferredappointmentdaycode,
    preferredappointmenttimecode: contact_preferredappointmenttimecode,
    preferredcontactmethodcode: contact_preferredcontactmethodcode,
        // Foreign Key Column
        readonly _preferredequipmentid_value: `/equipment(${string})`,
        // Foreign Key Column
        readonly _preferredserviceid_value: `/service(${string})`,
        // Foreign Key Column
        readonly _preferredsystemuserid_value: `/systemuser(${string})`,
    salutation: string,
    shippingmethodcode: contact_shippingmethodcode,
        // Foreign Key Column
        readonly _slaid_value: `/sla(${string})`,
        // Foreign Key Column
        readonly _slainvokedid_value: `/sla(${string})`,
    spousesname: string,
    stageid: string,
    suffix: string,
    teamsfollowed: number,
    telephone1: string,
    telephone2: string,
    telephone3: string,
    territorycode: contact_territorycode,
        readonly timespentbymeonemailandmeetings: string,
        // Foreign Key Column
        readonly _transactioncurrencyid_value: `/transactioncurrency(${string})`,
    traversedpath: string,
    websiteurl: string,
    yomifirstname: string,
        readonly yomifullname: string,
    yomilastname: string,
    yomimiddlename: string,
}>
export type msdyn_workorder = TableRow<{
    // Primary Key Column
    readonly msdyn_workorderid: string,
    msdyn_name: string,
    processid: string,
    statecode: msdyn_workorder_statecode,
    statuscode: msdyn_workorder_statuscode,
        readonly exchangerate: number,
    msdyn_address1: string,
    msdyn_address2: string,
    msdyn_address3: string,
    msdyn_addressname: string,
        // Foreign Key Column
        readonly _msdyn_agreement_value: `/msdyn_agreement(${string})`,
    msdyn_autonumbering: string,
        // Foreign Key Column
    _msdyn_billingaccount_value: `/account(${string})`,
    msdyn_bookingsummary: string,
    msdyn_childindex: number,
    msdyn_city: string,
        // Foreign Key Column
        readonly _msdyn_closedby_value: `/systemuser(${string})`,
    msdyn_completedon: Date,
    msdyn_costntepercent: number,
    msdyn_country: string,
        // Foreign Key Column
        readonly _msdyn_customerasset_value: `/msdyn_customerasset(${string})`,
    msdyn_datewindowend: Date,
    msdyn_datewindowstart: Date,
        readonly msdyn_displayaddress: string,
    msdyn_estimatesubtotalamount: number,
        readonly msdyn_estimatesubtotalamount_base: number,
    msdyn_firstarrivedon: Date,
    msdyn_followupnote: string,
    msdyn_followuprequired: msdyn_workorder_msdyn_followuprequired,
        // Foreign Key Column
        readonly _msdyn_functionallocation_value: `/msdyn_functionallocation(${string})`,
    msdyn_instructions: string,
    msdyn_internalflags: string,
        // Foreign Key Column
        readonly _msdyn_iotalert_value: `/msdyn_iotalert(${string})`,
    msdyn_isfollowup: msdyn_workorder_msdyn_isfollowup,
    msdyn_ismobile: msdyn_workorder_msdyn_ismobile,
    msdyn_latitude: number,
    msdyn_longitude: number,
        readonly msdyn_mapcontrol: string,
    msdyn_nottoexceedcostamount: number,
        readonly msdyn_nottoexceedcostamount_base: number,
    msdyn_nottoexceedpriceamount: number,
        readonly msdyn_nottoexceedpriceamount_base: number,
        // Foreign Key Column
        readonly _msdyn_opportunityid_value: `/opportunity(${string})`,
        // Foreign Key Column
    _msdyn_parentworkorder_value: `/msdyn_workorder(${string})`,
    msdyn_phoneNumber: string,
    msdyn_postalcode: string,
        // Foreign Key Column
    _msdyn_preferredresource_value: `/bookableresource(${string})`,
        // Foreign Key Column
        readonly _msdyn_pricelist_value: `/pricelevel(${string})`,
    msdyn_pricentepercent: number,
    msdyn_primaryincidentdescription: string,
    msdyn_primaryincidentestimatedduration: number,
        // Foreign Key Column
        readonly _msdyn_primaryincidenttype_value: `/msdyn_incidenttype(${string})`,
        // Foreign Key Column
        readonly _msdyn_primaryresolution_value: `/msdyn_resolution(${string})`,
        // Foreign Key Column
    _msdyn_priority_value: `/msdyn_priority(${string})`,
    msdyn_productsservicescost: number,
    msdyn_productsservicescost_base: number,
    msdyn_productsservicesestimatedcost: number,
    msdyn_productsservicesestimatedcost_base: number,
        // Foreign Key Column
    _msdyn_reportedbycontact_value: `/contact(${string})`,
        // Foreign Key Column
    _msdyn_serviceaccount_value: `/account(${string})`,
        // Foreign Key Column
        readonly _msdyn_servicerequest_value: `/incident(${string})`,
        // Foreign Key Column
    _msdyn_serviceterritory_value: `/territory(${string})`,
    msdyn_stateorprovince: string,
        // Foreign Key Column
        readonly _msdyn_substatus_value: `/msdyn_workordersubstatus(${string})`,
    msdyn_subtotalamount: number,
        readonly msdyn_subtotalamount_base: number,
        // Foreign Key Column
    _msdyn_supportcontact_value: `/bookableresource(${string})`,
    msdyn_systemstatus: msdyn_workorder_msdyn_systemstatus,
    msdyn_taxable: msdyn_workorder_msdyn_taxable,
        // Foreign Key Column
        readonly _msdyn_taxcode_value: `/msdyn_taxcode(${string})`,
    msdyn_timeclosed: Date,
    msdyn_timefrompromised: Date,
        // Foreign Key Column
        readonly _msdyn_timegroup_value: `/msdyn_timegroup(${string})`,
        // Foreign Key Column
        readonly _msdyn_timegroupdetailselected_value: `/msdyn_timegroupdetail(${string})`,
    msdyn_timetopromised: Date,
    msdyn_timewindowend: Date,
    msdyn_timewindowstart: Date,
    msdyn_totalamount: number,
        readonly msdyn_totalamount_base: number,
    msdyn_totalestimatedaftertaxprice: number,
    msdyn_totalestimatedaftertaxprice_base: number,
    msdyn_totalestimatedduration: number,
    msdyn_totalsalestax: number,
        readonly msdyn_totalsalestax_base: number,
        // Foreign Key Column
        readonly _msdyn_trade_value: `/msdyn_trade(${string})`,
        // Foreign Key Column
        readonly _msdyn_workhourtemplate_value: `/msdyn_workhourtemplate(${string})`,
    msdyn_worklocation: msdyn_workorder_msdyn_worklocation,
        // Foreign Key Column
        readonly _msdyn_workorderarrivaltimekpiid_value: `/slakpiinstance(${string})`,
        // Foreign Key Column
        readonly _msdyn_workorderresolutionkpiid_value: `/slakpiinstance(${string})`,
    msdyn_workordersummary: string,
    cr5c8_requiredskill: string,
        // Foreign Key Column
        readonly _msdyn_workordertype_value: `/msdyn_workordertype(${string})`,
    stageid: string,
        // Foreign Key Column
        readonly _transactioncurrencyid_value: `/transactioncurrency(${string})`,
    traversedpath: string,
}>
export type msdyn_priority = TableRow<{
    // Primary Key Column
    readonly msdyn_priorityid: string,
    msdyn_name: string,
    statecode: msdyn_priority_statecode,
    statuscode: msdyn_priority_statuscode,
    msdyn_levelofimportance: msdyn_priority_msdyn_levelofimportance,
    msdyn_prioritycolor: string,
    msdyn_priorityvalue: number,
}>
export type bookableresource = TableRow<{
    // Primary Key Column
    readonly bookableresourceid: string,
    name: string,
    processid: string,
    statecode: bookableresource_statecode,
    statuscode: bookableresource_statuscode,
        // Foreign Key Column
    _accountid_value: `/account(${string})`,
        // Foreign Key Column
        readonly _calendarid_value: `/calendar(${string})`,
        // Foreign Key Column
    _contactid_value: `/contact(${string})`,
        readonly exchangerate: number,
    msdyn_bookingstodrip: number,
    msdyn_crewstrategy: bookableresource_msdyn_crewstrategy,
    msdyn_derivecapacity: bookableresource_msdyn_derivecapacity,
    msdyn_displayonscheduleassistant: bookableresource_msdyn_displayonscheduleassistant,
    msdyn_displayonscheduleboard: bookableresource_msdyn_displayonscheduleboard,
    msdyn_enableappointments: bookableresource_msdyn_enableappointments,
    msdyn_enabledforfieldservicemobile: bookableresource_msdyn_enabledforfieldservicemobile,
    msdyn_enabledripscheduling: bookableresource_msdyn_enabledripscheduling,
    msdyn_enableoutlookschedules: bookableresource_msdyn_enableoutlookschedules,
    msdyn_endlocation: bookableresource_msdyn_endlocation,
        // Foreign Key Column
        readonly _msdyn_facilityequipmentid_value: `/equipment(${string})`,
    msdyn_generictype: bookableresource_msdyn_generictype,
    msdyn_hourlyrate: number,
        readonly msdyn_hourlyrate_base: number,
    msdyn_internalflags: string,
    msdyn_latitude: number,
    msdyn_locationtimestamp: Date,
    msdyn_longitude: number,
    msdyn_optimalcrewsize: number,
        // Foreign Key Column
        readonly _msdyn_organizationalunit_value: `/msdyn_organizationalunit(${string})`,
    msdyn_pooltype: bookableresource_msdyn_pooltype,
    msdyn_primaryemail: string,
    msdyn_startlocation: bookableresource_msdyn_startlocation,
    msdyn_targetutilization: number,
    msdyn_timeoffapprovalrequired: bookableresource_msdyn_timeoffapprovalrequired,
    msdyn_travelafterworkinghoursminutes: number,
    msdyn_travelbeforeworkinghoursminutes: number,
        // Foreign Key Column
        readonly _msdyn_warehouse_value: `/msdyn_warehouse(${string})`,
        readonly resourcetype: bookableresource_resourcetype,
    stageid: string,
    timezone: number,
        // Foreign Key Column
        readonly _transactioncurrencyid_value: `/transactioncurrency(${string})`,
    traversedpath: string,
        // Foreign Key Column
        readonly _userid_value: `/systemuser(${string})`,
}>
export type bookableresourcebooking = TableRow<{
    // Primary Key Column
    readonly bookableresourcebookingid: string,
    name: string,
    processid: string,
    statecode: bookableresourcebooking_statecode,
    statuscode: bookableresourcebooking_statuscode,
        // Foreign Key Column
    _bookingstatus_value: `/bookingstatus(${string})`,
    bookingtype: bookableresourcebooking_bookingtype,
    duration: number,
    endtime: Date,
        readonly exchangerate: number,
        // Foreign Key Column
        readonly _header_value: `/bookableresourcebookingheader(${string})`,
    msdyn_acceptcascadecrewchanges: bookableresourcebooking_msdyn_acceptcascadecrewchanges,
    msdyn_actualarrivaltime: Date,
    msdyn_actualtravelduration: number,
        // Foreign Key Column
        readonly _msdyn_agreementbookingdate_value: `/msdyn_agreementbookingdate(${string})`,
    msdyn_allowoverlapping: bookableresourcebooking_msdyn_allowoverlapping,
        // Foreign Key Column
        readonly _msdyn_appointmentbookingid_value: `/appointment(${string})`,
    msdyn_basetravelduration: number,
    msdyn_bookingmethod: bookableresourcebooking_msdyn_bookingmethod,
        // Foreign Key Column
        readonly _msdyn_bookingsetupmetadataid_value: `/msdyn_bookingsetupmetadata(${string})`,
    msdyn_cascadecrewchanges: bookableresourcebooking_msdyn_cascadecrewchanges,
        // Foreign Key Column
    _msdyn_crew_value: `/bookableresource(${string})`,
    msdyn_crewmembertype: bookableresourcebooking_msdyn_crewmembertype,
    msdyn_effort: number,
    msdyn_estimatedarrivaltime: Date,
    msdyn_estimatedtravelduration: number,
    msdyn_globalobjectid: string,
    msdyn_internalflags: string,
    msdyn_latitude: number,
    msdyn_longitude: number,
    msdyn_milestraveled: number,
    msdyn_offlinetimestamp: Date,
    msdyn_optimizationrank: bookableresourcebooking_msdyn_optimizationrank,
    msdyn_preventtimestampcreation: bookableresourcebooking_msdyn_preventtimestampcreation,
    msdyn_quickNoteAction: bookableresourcebooking_msdyn_quickNoteAction,
        // Foreign Key Column
        readonly _msdyn_requirementgroupid_value: `/msdyn_requirementgroup(${string})`,
    msdyn_requirementgroupset: string,
        // Foreign Key Column
    _msdyn_resourcegroup_value: `/bookableresource(${string})`,
        // Foreign Key Column
    _msdyn_resourcerequirement_value: `/msdyn_resourcerequirement(${string})`,
    msdyn_restrictto: bookableresourcebooking_msdyn_restrictto,
        // Foreign Key Column
        readonly _msdyn_serviceappointment_value: `/serviceappointment(${string})`,
    msdyn_signature: string,
    msdyn_slottext: string,
        // Foreign Key Column
        readonly _msdyn_timegroupdetailselected_value: `/msdyn_timegroupdetail(${string})`,
    msdyn_totalbillableduration: number,
    msdyn_totalbreakduration: number,
    msdyn_totalcost: number,
        readonly msdyn_totalcost_base: number,
    msdyn_totaldurationinprogress: number,
    msdyn_traveltimecalculationtype: bookableresourcebooking_msdyn_traveltimecalculationtype,
    msdyn_traveltimerescheduling: bookableresourcebooking_msdyn_traveltimerescheduling,
    msdyn_tzaendtime: Date,
    msdyn_tzastarttime: Date,
    msdyn_ursinternalflags: string,
    msdyn_worklocation: bookableresourcebooking_msdyn_worklocation,
        // Foreign Key Column
    _msdyn_workorder_value: `/msdyn_workorder(${string})`,
        // Foreign Key Column
    _resource_value: `/bookableresource(${string})`,
    stageid: string,
    starttime: Date,
        // Foreign Key Column
        readonly _transactioncurrencyid_value: `/transactioncurrency(${string})`,
    traversedpath: string,
}>
export type bookingstatus = TableRow<{
    // Primary Key Column
    readonly bookingstatusid: string,
    name: string,
    statecode: bookingstatus_statecode,
    statuscode: bookingstatus_statuscode,
    description: string,
        readonly exchangerate: number,
    msdyn_fieldservicestatus: bookingstatus_msdyn_fieldservicestatus,
    msdyn_iconname: string,
    msdyn_imageurl: string,
    msdyn_internalflags: string,
    msdyn_optimizationmethod: bookingstatus_msdyn_optimizationmethod,
    msdyn_serviceappointmentstatus: bookingstatus_msdyn_serviceappointmentstatus,
    msdyn_statuscolor: string,
    msdyn_statuscompletesworkorder: bookingstatus_msdyn_statuscompletesworkorder,
    status: bookingstatus_status,
        // Foreign Key Column
        readonly _transactioncurrencyid_value: `/transactioncurrency(${string})`,
}>
export type msdyn_resourcerequirement = TableRow<{
    // Primary Key Column
    readonly msdyn_resourcerequirementid: string,
    msdyn_name: string,
    statecode: msdyn_resourcerequirement_statecode,
    statuscode: msdyn_resourcerequirement_statuscode,
    msdyn_allocationmethod: msdyn_resourcerequirement_msdyn_allocationmethod,
        // Foreign Key Column
        readonly _msdyn_appointmentrequirementid_value: `/appointment(${string})`,
        // Foreign Key Column
        readonly _msdyn_bookingsetupmetadataid_value: `/msdyn_bookingsetupmetadata(${string})`,
    msdyn_calendarid: string,
    msdyn_duration: number,
    msdyn_effort: number,
    msdyn_fromdate: Date,
    msdyn_fulfilledduration: number,
    msdyn_internalflags: string,
    msdyn_isprimary: msdyn_resourcerequirement_msdyn_isprimary,
    msdyn_istemplate: msdyn_resourcerequirement_msdyn_istemplate,
    msdyn_latitude: number,
    msdyn_longitude: number,
    msdyn_percentage: number,
    msdyn_pooltype: msdyn_resourcerequirement_msdyn_pooltype,
        // Foreign Key Column
    _msdyn_priority_value: `/msdyn_priority(${string})`,
    msdyn_proposedduration: number,
    msdyn_remainingduration: number,
    msdyn_requirementgroupcontrolviewid: string,
        // Foreign Key Column
        readonly _msdyn_requirementgroupid_value: `/msdyn_requirementgroup(${string})`,
        // Foreign Key Column
        readonly _msdyn_requirementrelationshipid_value: `/msdyn_requirementrelationship(${string})`,
    msdyn_resourcetype: msdyn_resourcerequirement_msdyn_resourcetype,
        // Foreign Key Column
        readonly _msdyn_serviceappointment_value: `/serviceappointment(${string})`,
    msdyn_sortoptions: string,
        // Foreign Key Column
        readonly _msdyn_status_value: `/msdyn_requirementstatus(${string})`,
    msdyn_templaterequirementid: string,
        // Foreign Key Column
    _msdyn_territory_value: `/territory(${string})`,
    msdyn_timefrompromised: Date,
        // Foreign Key Column
        readonly _msdyn_timegroup_value: `/msdyn_timegroup(${string})`,
    msdyn_timetopromised: Date,
    msdyn_timewindowend: Date,
    msdyn_timewindowstart: Date,
    msdyn_timezonefortimewindow: number,
    msdyn_todate: Date,
    msdyn_tzafromdate: Date,
    msdyn_tzatodate: Date,
        // Foreign Key Column
        readonly _msdyn_workhourtemplate_value: `/msdyn_workhourtemplate(${string})`,
    msdyn_worklocation: msdyn_resourcerequirement_msdyn_worklocation,
        // Foreign Key Column
    _msdyn_workorder_value: `/msdyn_workorder(${string})`,
}>
export type cr5c8_partsorder = TableRow<{
    // Primary Key Column
    readonly cr5c8_partsorderid: string,
    cr5c8_partname: string,
    statecode: cr5c8_partsorder_statecode,
    statuscode: cr5c8_partsorder_statuscode,
        // Foreign Key Column
    _cr5c8_account_value: `/account(${string})`,
    cr5c8_expecteddate: Date,
    cr5c8_lastupdated: Date,
    cr5c8_partordernumber: string,
    cr5c8_quantity: number,
    cr5c8_status: cr5c8_partsorder_cr5c8_status,
}>
export type phonecall = TableRow<{
    // Primary Key Column
    readonly activityid: string,
    readonly createdon: Date,
    processid: string,
    statecode: phonecall_statecode,
    statuscode: phonecall_statuscode,
    subject: string,
    activityadditionalparams: string,
        readonly activitytypecode: string,
    actualdurationminutes: number,
    actualend: Date,
    actualstart: Date,
    category: string,
    description: string,
    directioncode: phonecall_directioncode,
        readonly exchangerate: number,
    isbilled: phonecall_isbilled,
        readonly isregularactivity: phonecall_isregularactivity,
    isworkflowcreated: phonecall_isworkflowcreated,
    lastonholdtime: Date,
    leftvoicemail: phonecall_leftvoicemail,
        readonly onholdtime: number,
    phonenumber: string,
    prioritycode: phonecall_prioritycode,
        // Foreign Key Column
    _regardingobjectid_value: `/account(${string})` | `/adx_invitation(${string})` | `/bookableresourcebooking(${string})` | `/bookableresourcebookingheader(${string})` | `/bulkoperation(${string})` | `/campaign(${string})` | `/campaignactivity(${string})` | `/contact(${string})` | `/contract(${string})` | `/entitlement(${string})` | `/entitlementtemplate(${string})` | `/incident(${string})` | `/invoice(${string})` | `/knowledgearticle(${string})` | `/knowledgebaserecord(${string})` | `/lead(${string})` | `/msdyn_agreement(${string})` | `/msdyn_agreementbookingdate(${string})` | `/msdyn_agreementbookingincident(${string})` | `/msdyn_agreementbookingproduct(${string})` | `/msdyn_agreementbookingservice(${string})` | `/msdyn_agreementbookingservicetask(${string})` | `/msdyn_agreementbookingsetup(${string})` | `/msdyn_agreementinvoicedate(${string})` | `/msdyn_agreementinvoiceproduct(${string})` | `/msdyn_agreementinvoicesetup(${string})` | `/msdyn_bookingalertstatus(${string})` | `/msdyn_bookingrule(${string})` | `/msdyn_bookingtimestamp(${string})` | `/msdyn_customerasset(${string})` | `/msdyn_emailthread(${string})` | `/msdyn_fieldservicesetting(${string})` | `/msdyn_incidenttypecharacteristic(${string})` | `/msdyn_incidenttypeproduct(${string})` | `/msdyn_incidenttypeservice(${string})` | `/msdyn_inventoryadjustment(${string})` | `/msdyn_inventoryadjustmentproduct(${string})` | `/msdyn_inventoryjournal(${string})` | `/msdyn_inventorytransfer(${string})` | `/msdyn_payment(${string})` | `/msdyn_paymentdetail(${string})` | `/msdyn_paymentmethod(${string})` | `/msdyn_paymentterm(${string})` | `/msdyn_playbookinstance(${string})` | `/msdyn_postalbum(${string})` | `/msdyn_postalcode(${string})` | `/msdyn_productinventory(${string})` | `/msdyn_purchaseorder(${string})` | `/msdyn_purchaseorderbill(${string})` | `/msdyn_purchaseorderproduct(${string})` | `/msdyn_purchaseorderreceipt(${string})` | `/msdyn_purchaseorderreceiptproduct(${string})` | `/msdyn_purchaseordersubstatus(${string})` | `/msdyn_quotebookingincident(${string})` | `/msdyn_quotebookingproduct(${string})` | `/msdyn_quotebookingservice(${string})` | `/msdyn_quotebookingservicetask(${string})` | `/msdyn_resourceterritory(${string})` | `/msdyn_rma(${string})` | `/msdyn_rmaproduct(${string})` | `/msdyn_rmareceipt(${string})` | `/msdyn_rmareceiptproduct(${string})` | `/msdyn_rmasubstatus(${string})` | `/msdyn_rtv(${string})` | `/msdyn_rtvproduct(${string})` | `/msdyn_rtvsubstatus(${string})` | `/msdyn_salessuggestion(${string})` | `/msdyn_shipvia(${string})` | `/msdyn_swarm(${string})` | `/msdyn_systemuserschedulersetting(${string})` | `/msdyn_timegroup(${string})` | `/msdyn_timegroupdetail(${string})` | `/msdyn_timeoffrequest(${string})` | `/msdyn_warehouse(${string})` | `/msdyn_workorder(${string})` | `/msdyn_workordercharacteristic(${string})` | `/msdyn_workorderincident(${string})` | `/msdyn_workorderproduct(${string})` | `/msdyn_workorderresourcerestriction(${string})` | `/msdyn_workorderservice(${string})` | `/msdyn_workorderservicetask(${string})` | `/mspp_adplacement(${string})` | `/mspp_pollplacement(${string})` | `/mspp_publishingstatetransitionrule(${string})` | `/mspp_redirect(${string})` | `/mspp_shortcut(${string})` | `/mspp_website(${string})` | `/opportunity(${string})` | `/quote(${string})` | `/salesorder(${string})` | `/site(${string})`,
        readonly scheduleddurationminutes: number,
    scheduledend: Date,
    scheduledstart: Date,
        // Foreign Key Column
        readonly _serviceid_value: `/service(${string})`,
        // Foreign Key Column
        readonly _slaid_value: `/sla(${string})`,
        // Foreign Key Column
        readonly _slainvokedid_value: `/sla(${string})`,
    sortdate: Date,
    stageid: string,
    subcategory: string,
        // Foreign Key Column
        readonly _transactioncurrencyid_value: `/transactioncurrency(${string})`,
    traversedpath: string,
}>
export type bookableresourcecharacteristic = TableRow<{
    // Primary Key Column
    readonly bookableresourcecharacteristicid: string,
    name: string,
    processid: string,
    statecode: bookableresourcecharacteristic_statecode,
    statuscode: bookableresourcecharacteristic_statuscode,
        // Foreign Key Column
    _characteristic_value: `/characteristic(${string})`,
        readonly exchangerate: number,
    msdyn_characteristicsupportinginfoid: string,
    msdyn_description: string,
    msdyn_expirationdate: Date,
    msdyn_issuedate: Date,
        // Foreign Key Column
        readonly _ratingvalue_value: `/ratingvalue(${string})`,
        // Foreign Key Column
    _resource_value: `/bookableresource(${string})`,
    stageid: string,
        // Foreign Key Column
        readonly _transactioncurrencyid_value: `/transactioncurrency(${string})`,
    traversedpath: string,
}>
export type msdyn_requirementcharacteristic = TableRow<{
    // Primary Key Column
    readonly msdyn_requirementcharacteristicid: string,
    msdyn_name: string,
    statecode: msdyn_requirementcharacteristic_statecode,
    statuscode: msdyn_requirementcharacteristic_statuscode,
        // Foreign Key Column
    _msdyn_characteristic_value: `/characteristic(${string})`,
        // Foreign Key Column
        readonly _msdyn_ratingvalue_value: `/ratingvalue(${string})`,
        // Foreign Key Column
    _msdyn_requirementsystemuse_value: `/msdyn_resourcerequirement(${string})`,
        // Foreign Key Column
    _msdyn_resourcerequirement_value: `/msdyn_resourcerequirement(${string})`,
        // Foreign Key Column
    _msdyn_workorder_value: `/msdyn_workorder(${string})`,
        // Foreign Key Column
        readonly _msdyn_workorderincident_value: `/msdyn_workorderincident(${string})`,
}>
export type characteristic = TableRow<{
    // Primary Key Column
    readonly characteristicid: string,
    name: string,
    statecode: characteristic_statecode,
    statuscode: characteristic_statuscode,
    characteristictype: characteristic_characteristictype,
    description: string,
        readonly exchangerate: number,
        // Foreign Key Column
        readonly _transactioncurrencyid_value: `/transactioncurrency(${string})`,
}>
export type msdyn_timeoffrequest = TableRow<{
    // Primary Key Column
    readonly msdyn_timeoffrequestid: string,
    msdyn_name: string,
    statecode: msdyn_timeoffrequest_statecode,
    statuscode: msdyn_timeoffrequest_statuscode,
        // Foreign Key Column
        readonly _msdyn_approvedby_value: `/systemuser(${string})`,
    msdyn_duration: number,
    msdyn_endtime: Date,
    msdyn_internalflags: string,
        // Foreign Key Column
    _msdyn_resource_value: `/bookableresource(${string})`,
    msdyn_starttime: Date,
}>
export type msdyn_resourceterritory = TableRow<{
    // Primary Key Column
    readonly msdyn_resourceterritoryid: string,
    msdyn_name: string,
    statecode: msdyn_resourceterritory_statecode,
    statuscode: msdyn_resourceterritory_statuscode,
        // Foreign Key Column
    _msdyn_resource_value: `/bookableresource(${string})`,
        // Foreign Key Column
    _msdyn_territory_value: `/territory(${string})`,
}>
export type territory = TableRow<{
    // Primary Key Column
    readonly territoryid: string,
    // This is an image encoded as a base64 string
    entityimage: string,
    name: string,
    description: string,
        readonly exchangerate: number,
        // Foreign Key Column
        readonly _managerid_value: `/systemuser(${string})`,
        // Foreign Key Column
        readonly _organizationid_value: `/organization(${string})`,
        // Foreign Key Column
    _parentterritoryid_value: `/territory(${string})`,
        // Foreign Key Column
        readonly _transactioncurrencyid_value: `/transactioncurrency(${string})`,
}>
export type cr5c8_partdependency = TableRow<{
    // Primary Key Column
    readonly cr5c8_partdependencyid: string,
    cr5c8_name: string,
    statecode: cr5c8_partdependency_statecode,
    statuscode: cr5c8_partdependency_statuscode,
    cr5c8_notes: string,
        // Foreign Key Column
    _cr5c8_partsorderid_value: `/cr5c8_partsorder(${string})`,
    cr5c8_requiredquantity: number,
        // Foreign Key Column
    _cr5c8_workorderid_value: `/msdyn_workorder(${string})`,
}>
export type cr5c8_demoscenario = TableRow<{
    // Primary Key Column
    readonly cr5c8_demoscenarioid: string,
    cr5c8_name: string,
    statecode: cr5c8_demoscenario_statecode,
    statuscode: cr5c8_demoscenario_statuscode,
    cr5c8_baseline: string,
    cr5c8_capturedon: Date,
    cr5c8_payload: string,
}>
export type cr5c8_customerbriefing = TableRow<{
    // Primary Key Column
    readonly cr5c8_customerbriefingid: string,
    cr5c8_name: string,
    statecode: cr5c8_customerbriefing_statecode,
    statuscode: cr5c8_customerbriefing_statuscode,
        // Foreign Key Column
    _cr5c8_accountid_value: `/account(${string})`,
    cr5c8_body: string,
    cr5c8_generatedon: Date,
    cr5c8_sources: string,
}>

const enum account_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum account_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum account_accountcategorycode {
"Preferred Customer" = 1,
"Standard" = 2,
}
const enum account_accountclassificationcode {
"Default Value" = 1,
}
const enum account_accountratingcode {
"Default Value" = 1,
}
const enum account_address1_addresstypecode {
"Bill To" = 1,
"Ship To" = 2,
"Primary" = 3,
"Other" = 4,
}
const enum account_address1_freighttermscode {
"FOB" = 1,
"No Charge" = 2,
}
const enum account_address1_shippingmethodcode {
"Airborne" = 1,
"DHL" = 2,
"FedEx" = 3,
"UPS" = 4,
"Postal Mail" = 5,
"Full Load" = 6,
"Will Call" = 7,
}
const enum account_address2_addresstypecode {
"Default Value" = 1,
}
const enum account_address2_freighttermscode {
"Default Value" = 1,
}
const enum account_address2_shippingmethodcode {
"Default Value" = 1,
}
const enum account_businesstypecode {
"Default Value" = 1,
}
const enum account_creditonhold {
"No" = 0,
"Yes" = 1,
}
const enum account_customersizecode {
"Default Value" = 1,
}
const enum account_customertypecode {
"Competitor" = 1,
"Consultant" = 2,
"Customer" = 3,
"Investor" = 4,
"Partner" = 5,
"Influencer" = 6,
"Press" = 7,
"Prospect" = 8,
"Reseller" = 9,
"Supplier" = 10,
"Vendor" = 11,
"Other" = 12,
"Insurance carrier" = 13,
}
const enum account_donotbulkemail {
"Allow" = 0,
"Do Not Allow" = 1,
}
const enum account_donotbulkpostalmail {
"No" = 0,
"Yes" = 1,
}
const enum account_donotemail {
"Allow" = 0,
"Do Not Allow" = 1,
}
const enum account_donotfax {
"Allow" = 0,
"Do Not Allow" = 1,
}
const enum account_donotphone {
"Allow" = 0,
"Do Not Allow" = 1,
}
const enum account_donotpostalmail {
"Allow" = 0,
"Do Not Allow" = 1,
}
const enum account_donotsendmm {
"Send" = 0,
"Do Not Send" = 1,
}
const enum account_followemail {
"Do Not Allow" = 0,
"Allow" = 1,
}
const enum account_industrycode {
"Accounting" = 1,
"Agriculture and Non-petrol Natural Resource Extraction" = 2,
"Broadcasting Printing and Publishing" = 3,
"Brokers" = 4,
"Building Supply Retail" = 5,
"Business Services" = 6,
"Consulting" = 7,
"Consumer Services" = 8,
"Design, Direction and Creative Management" = 9,
"Distributors, Dispatchers and Processors" = 10,
"Doctor's Offices and Clinics" = 11,
"Durable Manufacturing" = 12,
"Eating and Drinking Places" = 13,
"Entertainment Retail" = 14,
"Equipment Rental and Leasing" = 15,
"Financial" = 16,
"Food and Tobacco Processing" = 17,
"Inbound Capital Intensive Processing" = 18,
"Inbound Repair and Services" = 19,
"Insurance" = 20,
"Legal Services" = 21,
"Non-Durable Merchandise Retail" = 22,
"Outbound Consumer Service" = 23,
"Petrochemical Extraction and Distribution" = 24,
"Service Retail" = 25,
"SIG Affiliations" = 26,
"Social Services" = 27,
"Special Outbound Trade Contractors" = 28,
"Specialty Realty" = 29,
"Transportation" = 30,
"Utility Creation and Distribution" = 31,
"Vehicle Retail" = 32,
"Wholesale" = 33,
}
const enum account_marketingonly {
"No" = 0,
"Yes" = 1,
}
const enum account_merged {
"No" = 0,
"Yes" = 1,
}
const enum account_msdyn_gdproptout {
"No" = 0,
"Yes" = 1,
}
const enum account_msdyn_taxexempt {
"No" = 0,
"Yes" = 1,
}
const enum account_msdyn_travelchargetype {
"Hourly" = 690970000,
"Mileage" = 690970001,
"Fixed" = 690970002,
"None" = 690970003,
}
const enum account_ownershipcode {
"Public" = 1,
"Private" = 2,
"Subsidiary" = 3,
"Other" = 4,
}
const enum account_participatesinworkflow {
"No" = 0,
"Yes" = 1,
}
const enum account_paymenttermscode {
"Net 30" = 1,
"2% 10, Net 30" = 2,
"Net 45" = 3,
"Net 60" = 4,
}
const enum account_preferredappointmentdaycode {
"Sunday" = 0,
"Monday" = 1,
"Tuesday" = 2,
"Wednesday" = 3,
"Thursday" = 4,
"Friday" = 5,
"Saturday" = 6,
}
const enum account_preferredappointmenttimecode {
"Morning" = 1,
"Afternoon" = 2,
"Evening" = 3,
}
const enum account_preferredcontactmethodcode {
"Any" = 1,
"Email" = 2,
"Phone" = 3,
"Fax" = 4,
"Mail" = 5,
}
const enum account_shippingmethodcode {
"Default Value" = 1,
}
const enum account_territorycode {
"Default Value" = 1,
}
const enum contact_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum contact_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum contact_accountrolecode {
"Decision Maker" = 1,
"Employee" = 2,
"Influencer" = 3,
}
const enum contact_address1_addresstypecode {
"Bill To" = 1,
"Ship To" = 2,
"Primary" = 3,
"Other" = 4,
}
const enum contact_address1_freighttermscode {
"FOB" = 1,
"No Charge" = 2,
}
const enum contact_address1_shippingmethodcode {
"Airborne" = 1,
"DHL" = 2,
"FedEx" = 3,
"UPS" = 4,
"Postal Mail" = 5,
"Full Load" = 6,
"Will Call" = 7,
}
const enum contact_address2_addresstypecode {
"Default Value" = 1,
}
const enum contact_address2_freighttermscode {
"Default Value" = 1,
}
const enum contact_address2_shippingmethodcode {
"Default Value" = 1,
}
const enum contact_address3_addresstypecode {
"Default Value" = 1,
}
const enum contact_address3_freighttermscode {
"Default Value" = 1,
}
const enum contact_address3_shippingmethodcode {
"Default Value" = 1,
}
const enum contact_adx_confirmremovepassword {
"No" = 0,
"Yes" = 1,
}
const enum contact_adx_identity_emailaddress1confirmed {
"No" = 0,
"Yes" = 1,
}
const enum contact_adx_identity_locallogindisabled {
"No" = 0,
"Yes" = 1,
}
const enum contact_adx_identity_lockoutenabled {
"No" = 0,
"Yes" = 1,
}
const enum contact_adx_identity_logonenabled {
"No" = 0,
"Yes" = 1,
}
const enum contact_adx_identity_mobilephoneconfirmed {
"No" = 0,
"Yes" = 1,
}
const enum contact_adx_identity_twofactorenabled {
"No" = 0,
"Yes" = 1,
}
const enum contact_adx_profilealert {
"No" = 0,
"Yes" = 1,
}
const enum contact_adx_profileisanonymous {
"No" = 0,
"Yes" = 1,
}
const enum contact_creditonhold {
"No" = 0,
"Yes" = 1,
}
const enum contact_customersizecode {
"Default Value" = 1,
}
const enum contact_customertypecode {
"Default Value" = 1,
}
const enum contact_donotbulkemail {
"Allow" = 0,
"Do Not Allow" = 1,
}
const enum contact_donotbulkpostalmail {
"No" = 0,
"Yes" = 1,
}
const enum contact_donotemail {
"Allow" = 0,
"Do Not Allow" = 1,
}
const enum contact_donotfax {
"Allow" = 0,
"Do Not Allow" = 1,
}
const enum contact_donotphone {
"Allow" = 0,
"Do Not Allow" = 1,
}
const enum contact_donotpostalmail {
"Allow" = 0,
"Do Not Allow" = 1,
}
const enum contact_donotsendmm {
"Send" = 0,
"Do Not Send" = 1,
}
const enum contact_educationcode {
"Default Value" = 1,
}
const enum contact_familystatuscode {
"Single" = 1,
"Married" = 2,
"Divorced" = 3,
"Widowed" = 4,
}
const enum contact_followemail {
"Do Not Allow" = 0,
"Allow" = 1,
}
const enum contact_gendercode {
"Male" = 1,
"Female" = 2,
}
const enum contact_haschildrencode {
"Default Value" = 1,
}
const enum contact_isbackofficecustomer {
"No" = 0,
"Yes" = 1,
}
const enum contact_leadsourcecode {
"Default Value" = 1,
}
const enum contact_marketingonly {
"No" = 0,
"Yes" = 1,
}
const enum contact_merged {
"No" = 0,
"Yes" = 1,
}
const enum contact_msdyn_decisioninfluencetag {
"Decision maker" = 0,
"Influencer" = 1,
"Blocker" = 2,
"Unknown" = 3,
}
const enum contact_msdyn_disablewebtracking {
"No" = 0,
"Yes" = 1,
}
const enum contact_msdyn_gdproptout {
"No" = 0,
"Yes" = 1,
}
const enum contact_msdyn_isassistantinorgchart {
"No" = 0,
"Yes" = 1,
}
const enum contact_msdyn_isminor {
"No" = 0,
"Yes" = 1,
}
const enum contact_msdyn_isminorwithparentalconsent {
"No" = 0,
"Yes" = 1,
}
const enum contact_msdyn_orgchangestatus {
"No Feedback" = 0,
"Not at Company" = 1,
"Ignore" = 2,
}
const enum contact_mspp_userpreferredlcid {
"Arabic" = 1025,
"Bulgarian - Bulgaria" = 1026,
"Catalan - Catalan" = 1027,
"Chinese - Traditional" = 1028,
"Czech - Czech Republic" = 1029,
"Danish - Denmark" = 1030,
"German - Germany" = 1031,
"Greek - Greece" = 1032,
"English" = 1033,
"Finnish - Finland" = 1035,
"French - France" = 1036,
"Hebrew" = 1037,
"Hungarian - Hungary" = 1038,
"Italian - Italy" = 1040,
"Japanese - Japan" = 1041,
"Korean - Korea" = 1042,
"Dutch - Netherlands" = 1043,
"Norwegian (Bokmål) - Norway" = 1044,
"Polish - Poland" = 1045,
"Portuguese - Brazil" = 1046,
"Romanian - Romania" = 1048,
"Russian - Russia" = 1049,
"Croatian - Croatia" = 1050,
"Slovak - Slovakia" = 1051,
"Swedish - Sweden" = 1053,
"Thai - Thailand" = 1054,
"Turkish - Türkiye" = 1055,
"Indonesian - Indonesia" = 1057,
"Ukrainian - Ukraine" = 1058,
"Slovenian - Slovenia" = 1060,
"Estonian - Estonia" = 1061,
"Latvian - Latvia" = 1062,
"Lithuanian - Lithuania" = 1063,
"Vietnamese - Vietnam" = 1066,
"Basque - Basque" = 1069,
"Hindi - India" = 1081,
"Malay - Malaysia" = 1086,
"Kazakh - Kazakhstan" = 1087,
"Galician - Spain" = 1110,
"Chinese - China" = 2052,
"Portuguese - Portugal" = 2070,
"Serbian (Latin) - Serbia" = 2074,
"Chinese - Hong Kong SAR" = 3076,
"Spanish (Traditional Sort) - Spain" = 3082,
"Serbian (Cyrillic) - Serbia" = 3098,
}
const enum contact_participatesinworkflow {
"No" = 0,
"Yes" = 1,
}
const enum contact_paymenttermscode {
"Net 30" = 1,
"2% 10, Net 30" = 2,
"Net 45" = 3,
"Net 60" = 4,
}
const enum contact_preferredappointmentdaycode {
"Sunday" = 0,
"Monday" = 1,
"Tuesday" = 2,
"Wednesday" = 3,
"Thursday" = 4,
"Friday" = 5,
"Saturday" = 6,
}
const enum contact_preferredappointmenttimecode {
"Morning" = 1,
"Afternoon" = 2,
"Evening" = 3,
}
const enum contact_preferredcontactmethodcode {
"Any" = 1,
"Email" = 2,
"Phone" = 3,
"Fax" = 4,
"Mail" = 5,
}
const enum contact_shippingmethodcode {
"Default Value" = 1,
}
const enum contact_territorycode {
"Default Value" = 1,
}
const enum msdyn_workorder_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum msdyn_workorder_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum msdyn_workorder_msdyn_followuprequired {
"No" = 0,
"Yes" = 1,
}
const enum msdyn_workorder_msdyn_isfollowup {
"No" = 0,
"Yes" = 1,
}
const enum msdyn_workorder_msdyn_ismobile {
"No" = 0,
"Yes" = 1,
}
const enum msdyn_workorder_msdyn_systemstatus {
"Unscheduled" = 690970000,
"Scheduled" = 690970001,
"In Progress" = 690970002,
"Completed" = 690970003,
"Posted" = 690970004,
"Canceled" = 690970005,
}
const enum msdyn_workorder_msdyn_taxable {
"No" = 0,
"Yes" = 1,
}
const enum msdyn_workorder_msdyn_worklocation {
"Onsite" = 690970000,
"Facility" = 690970001,
"Location Agnostic" = 690970002,
}
const enum msdyn_priority_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum msdyn_priority_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum msdyn_priority_msdyn_levelofimportance {
"Level1" = 1,
"Level2" = 2,
"Level3" = 3,
"Level4" = 4,
"Level5" = 5,
"Level6" = 6,
"Level7" = 7,
"Level8" = 8,
"Level9" = 9,
"Level10" = 10,
}
const enum bookableresource_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum bookableresource_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum bookableresource_msdyn_crewstrategy {
"Cascade and Accept Cascade Completely (Not Recommended)" = 192350000,
"Crew Leader Management" = 192350001,
"Crew Member Self-Management" = 192350002,
}
const enum bookableresource_msdyn_derivecapacity {
"No" = 0,
"Yes" = 1,
}
const enum bookableresource_msdyn_displayonscheduleassistant {
"No" = 0,
"Yes" = 1,
}
const enum bookableresource_msdyn_displayonscheduleboard {
"No" = 0,
"Yes" = 1,
}
const enum bookableresource_msdyn_enableappointments {
"No" = 192350000,
"Yes" = 192350001,
}
const enum bookableresource_msdyn_enabledforfieldservicemobile {
"No" = 0,
"Yes" = 1,
}
const enum bookableresource_msdyn_enabledripscheduling {
"No" = 0,
"Yes" = 1,
}
const enum bookableresource_msdyn_enableoutlookschedules {
"No" = 192350000,
"Yes" = 192350001,
}
const enum bookableresource_msdyn_endlocation {
"Resource Address" = 690970000,
"Organizational Unit Address" = 690970001,
"Location Agnostic" = 690970002,
}
const enum bookableresource_msdyn_generictype {
"Service Center" = 690970000,
}
const enum bookableresource_msdyn_pooltype {
"Account" = 192350000,
"Contact" = 192350001,
"User" = 192350002,
"Equipment" = 192350003,
"Facility" = 192350004,
}
const enum bookableresource_msdyn_startlocation {
"Resource Address" = 690970000,
"Organizational Unit Address" = 690970001,
"Location Agnostic" = 690970002,
}
const enum bookableresource_msdyn_timeoffapprovalrequired {
"No" = 0,
"Yes" = 1,
}
const enum bookableresource_resourcetype {
"Generic" = 1,
"Contact" = 2,
"User" = 3,
"Equipment" = 4,
"Account" = 5,
"Crew" = 6,
"Facility" = 7,
"Pool" = 8,
}
const enum bookableresourcebooking_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum bookableresourcebooking_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum bookableresourcebooking_bookingtype {
"Solid" = 1,
"Liquid" = 2,
}
const enum bookableresourcebooking_msdyn_acceptcascadecrewchanges {
"No" = 0,
"Yes" = 1,
}
const enum bookableresourcebooking_msdyn_allowoverlapping {
"No" = 0,
"Yes" = 1,
}
const enum bookableresourcebooking_msdyn_bookingmethod {
"Optimization" = 192350000,
"Schedule Board" = 690970001,
"Mobile" = 690970002,
"Manual" = 690970003,
"Schedule Assistant" = 690970004,
"System - Agreement Schedule" = 690970005,
}
const enum bookableresourcebooking_msdyn_cascadecrewchanges {
"No" = 0,
"Yes" = 1,
}
const enum bookableresourcebooking_msdyn_crewmembertype {
"Leader" = 192350000,
"Member" = 192350001,
"None" = 192350002,
}
const enum bookableresourcebooking_msdyn_optimizationrank {
"Ignore" = 772020000,
"Optimize" = 772020001,
"Schedule if feasible" = 772020002,
"Do not move" = 772020003,
"Use booking status (default)" = 772020004,
}
const enum bookableresourcebooking_msdyn_preventtimestampcreation {
"No" = 0,
"Yes" = 1,
}
const enum bookableresourcebooking_msdyn_quickNoteAction {
"none" = 100000000,
"text" = 100000001,
"photo" = 100000002,
"video" = 100000003,
"audio" = 100000004,
"file" = 100000005,
}
const enum bookableresourcebooking_msdyn_restrictto {
"None" = 772020000,
"Arrival time" = 772020001,
"Shift" = 772020002,
"Resource" = 772020003,
"Resource + Arrival time" = 772020004,
}
const enum bookableresourcebooking_msdyn_traveltimecalculationtype {
"Bing Maps without historical traffic" = 192350000,
"Bing Maps with historical traffic" = 192350001,
"Custom Map Provider" = 192350002,
"Approximate" = 192350003,
}
const enum bookableresourcebooking_msdyn_traveltimerescheduling {
"No" = 0,
"Yes" = 1,
}
const enum bookableresourcebooking_msdyn_worklocation {
"Onsite" = 690970000,
"Facility" = 690970001,
"Location Agnostic" = 690970002,
}
const enum bookingstatus_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum bookingstatus_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum bookingstatus_msdyn_fieldservicestatus {
"Scheduled" = 690970000,
"Traveling" = 690970001,
"On Break" = 690970002,
"In Progress" = 690970003,
"Completed" = 690970004,
"Canceled" = 690970005,
}
const enum bookingstatus_msdyn_optimizationmethod {
"Optimize" = 192350000,
"Do Not Move" = 192350001,
"Ignore" = 192350002,
}
const enum bookingstatus_msdyn_serviceappointmentstatus {
"Pending" = 3,
"Reserved" = 4,
"In Progress" = 6,
"Arrived" = 7,
"Completed" = 8,
"Canceled" = 9,
"No Show" = 10,
}
const enum bookingstatus_msdyn_statuscompletesworkorder {
"Off" = 0,
"On" = 1,
}
const enum bookingstatus_status {
"Proposed" = 1,
"Committed" = 2,
"Canceled" = 3,
}
const enum msdyn_resourcerequirement_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum msdyn_resourcerequirement_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum msdyn_resourcerequirement_msdyn_allocationmethod {
"None" = 192350000,
"Full capacity" = 192350001,
"Distribute evenly" = 192350003,
"Percentage capacity" = 192350004,
"Front load" = 192350005,
}
const enum msdyn_resourcerequirement_msdyn_isprimary {
"No" = 0,
"Yes" = 1,
}
const enum msdyn_resourcerequirement_msdyn_istemplate {
"No" = 0,
"Yes" = 1,
}
const enum msdyn_resourcerequirement_msdyn_pooltype {
"Account" = 192350000,
"Contact" = 192350001,
"User" = 192350002,
"Equipment" = 192350003,
"Facility" = 192350004,
}
const enum msdyn_resourcerequirement_msdyn_resourcetype {
"Generic" = 1,
"Contact" = 2,
"User" = 3,
"Equipment" = 4,
"Account" = 5,
"Crew" = 6,
"Facility" = 7,
"Pool" = 8,
}
const enum msdyn_resourcerequirement_msdyn_worklocation {
"Onsite" = 690970000,
"Facility" = 690970001,
"Location Agnostic" = 690970002,
}
const enum cr5c8_partsorder_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum cr5c8_partsorder_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum cr5c8_partsorder_cr5c8_status {
"On Truck" = 500340000,
"At Warehouse" = 500340001,
"Backordered" = 500340002,
"Delivered" = 500340003,
}
const enum phonecall_statecode {
"Open" = 0,
"Completed" = 1,
"Canceled" = 2,
}
const enum phonecall_statuscode {
"Open" = 1,
"Made" = 2,
"Canceled" = 3,
"Received" = 4,
}
const enum phonecall_directioncode {
"Incoming" = 0,
"Outgoing" = 1,
}
const enum phonecall_isbilled {
"No" = 0,
"Yes" = 1,
}
const enum phonecall_isregularactivity {
"No" = 0,
"Yes" = 1,
}
const enum phonecall_isworkflowcreated {
"No" = 0,
"Yes" = 1,
}
const enum phonecall_leftvoicemail {
"No" = 0,
"Yes" = 1,
}
const enum phonecall_prioritycode {
"Low" = 0,
"Normal" = 1,
"High" = 2,
}
const enum bookableresourcecharacteristic_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum bookableresourcecharacteristic_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum msdyn_requirementcharacteristic_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum msdyn_requirementcharacteristic_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum characteristic_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum characteristic_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum characteristic_characteristictype {
"Skill" = 1,
"Certification" = 2,
}
const enum msdyn_timeoffrequest_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum msdyn_timeoffrequest_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum msdyn_resourceterritory_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum msdyn_resourceterritory_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum cr5c8_partdependency_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum cr5c8_partdependency_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum cr5c8_demoscenario_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum cr5c8_demoscenario_statuscode {
"Active" = 1,
"Inactive" = 2,
}
const enum cr5c8_customerbriefing_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum cr5c8_customerbriefing_statuscode {
"Active" = 1,
"Inactive" = 2,
}


/**
 * Possible scalar values of a data column in a data row.
 */
export type DataColumnValue = string | number | boolean | Date | null;

/**
 * Represents the type for the value of a primary key column, typically a string.
 */
export type RowKeyDataColumnValue = string;

/**
 * Represents the row of a table
 */
export interface DataRow {
  /**
   * A column can be a simple field value
   */
  [column: string]: DataColumnValue;
}

/**
 * Represents a table type with the given row typing
 */
export type TableRow<R extends DataRow = DataRow> = R;

/**
 * Represents a collection of rows for a table
 */
export interface DataTable<T> {
  rows: T[];
  hasMoreRows: boolean;
  loadMoreRows?: () => Promise<DataTable<T>>;
}

// Type equality check utility - leverages assignability of extends
// See https://stackoverflow.com/a/52473108 for detailed explanation
export type IfTypeEquals<X, Y, A, B> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2
  ? A
  : B;

export type ExcludeReadonly<T> =
  // For every property, we are checking if a type with just that property (whether readonly or writable) is assignable to a type which requires that property to be writable
  // If it does, then the property is inferred to be writable and is kept in the mapped keys
  // If not, it is removed from the mapped keys
  { [P in keyof T as IfTypeEquals<{ [Q in P]: T[P] }, { -readonly [Q in P]: T[P] }, P, never>]: T[P] };

/**
 * Extracts a sub-type with only the fields of the table (simple values, but not nav props)
 * @template T The original type representing a table row.
 * @template FieldType The base type for fields to extract (defaults to DataColumnValue).
 */
export type ExtractFields<T, FieldType = DataColumnValue> = {
  [K in keyof T as Required<T>[K] extends FieldType ? K : never]: T[K];
};

/**
 * Extracts the properties from type E that represent selectable scalar fields.
 * @template E The entity type.
 */
export type ExtractSelectable<E> = {
  // All simple value fields get included as the actual value
  [K in keyof ExtractFields<E, DataColumnValue>]: E[K];
};

/**
 * Extracts properties representing the OData formatted values for display purposes.
 * Creates properties like `<fieldName>@OData.Community.Display.V1.FormattedValue`.
 * @template E The entity type.
 */
export type ExtractReadonly<E> = {
  // For all field values, include a <prop-name>@OData.Community.Display.V1.FormattedValue string property that holds the formatted value of the field
  [K in keyof ExtractFields<E, DataColumnValue> as `${Extract<
    K,
    string
  >}@OData.Community.Display.V1.FormattedValue`]?: string;
};

/**
 * Retrieved record definition is projected from the defined typing structure for the table
 */
export type ReadableTableRow<E> = ExtractSelectable<E> & ExtractReadonly<E>;

/**
 * Writable record definition is projected from the defined typing structure for the table
 */
export type WritableTableRow<E extends TableRow> = {
  // All non readonly fields get included as the actual value type
  [K in keyof ExcludeReadonly<ExtractFields<E, DataColumnValue>>]: E[K];
};

/**
 * Base options for fetching row data, allowing selection of specific fields.
 * @template E The entity type extending TableRow.
 */
export interface FetchRowOptions<E extends TableRow> {
  /**
   * List of fields to select (not allowed to select from related)
   */
  select?: Array<keyof ExtractSelectable<E>>;
}

/**
 * Options for table query operation
 */
export interface QueryTableOptions<E extends TableRow> extends FetchRowOptions<E> {
  /**
   * Optionally specifies the page size for fetching records
   */
  pageSize?: number;
  /**
   * ODATA filter expression for the table
   */
  filter?: string;

  /**
   * ODATA orderby expression for the table
   */
  orderBy?: string;
}

/**
 * Options for fetching a single record operation
 */
export interface RetrieveRowOptions<E extends TableRow> extends FetchRowOptions<E> {
  /**
   * ID of the row
   */
  id: string;
}

/**
 * Base interface for table registrations. Specific implementations should extend this.
 */
export interface BaseTableRegistrations {
  [tableName: string]: TableRow;
}

/**
 * Base interface for enum registrations. Specific implementations should extend this.
 */
export interface BaseEnumRegistrations {
  [enumName: string]: number;
}

/**
 * Extract all available table names from a given TableRegistrations type
 * @template TR The type extending BaseTableRegistrations.
 * @template E The base entity type constraint (defaults to TableRow).
 */
export type TableName<TR extends BaseTableRegistrations, E extends TableRow = TableRow> = keyof {
  [K in keyof TR as TR[K] extends E ? K : never]: TR[K];
};

/**
 * Extracts all available enum names from a given EnumRegistrations type
 * @template ER The type extending BaseEnumRegistrations.
 */
export type EnumName<ER extends BaseEnumRegistrations> = keyof {
  [K in keyof ER as ER[K] extends number ? K : never]: ER[K];
};

/**
 * Represents a single choice for an enum, containing a display label and its corresponding value.
 * @template E The specific enum name.
 * @template ER The type extending BaseEnumRegistrations.
 */
export interface EnumChoice<E extends EnumName<ER>, ER extends BaseEnumRegistrations> {
  label: string;
  value: ER[E];
}

/**
 * Gets the table row type of a table given its name and optional TableRegistrations type
 * @template T The name of the table.
 * @template TR The type extending BaseTableRegistrations.
 */
export type RowOf<T extends TableName<TR>, TR extends BaseTableRegistrations> = TR[T];

/**
 * The input for a page, which may include an optional record ID, entity name, and additional data.
 */
export interface PageInput {
  recordId?: string;
  entityName?: string;
  data?: object;
}

/**
 * Represents the base interface for a UX Agent Data API, providing CRUD operations for table data
 * and retrieval of enum choices. This generic interface is designed to be extended for specific
 * table and enum registrations.
 *
 * @template TR - The type representing table registrations, mapping table names to their row types.
 * @template ER - The type representing enum registrations, mapping enum names to their value types.
 *
 * @interface
 */
export interface BaseUxAgentDataApi<TR extends BaseTableRegistrations, ER extends BaseEnumRegistrations> {
  /**
   * Creates a new row in the specified table.
   * @template T - The name of the table.
   * @param tableName - The name of the table to create the row in.
   * @param row - The data for the new row.
   * @returns A promise that resolves with the ID of the newly created row.
   */
  createRow<T extends keyof TR>(tableName: T, row: WritableTableRow<TR[T]>): Promise<RowKeyDataColumnValue>;
  /**
   * Updates an existing row in the specified table.
   * @template T - The name of the table.
   * @param tableName - The name of the table containing the row to update.
   * @param rowId - The ID of the row to update.
   * @param row - The updated data for the row.
   * @returns A promise that resolves when the update is complete.
   */
  updateRow<T extends keyof TR>(
    tableName: T,
    rowId: RowKeyDataColumnValue,
    row: WritableTableRow<TR[T]>
  ): Promise<void>;
  /**
   * Deletes a row from the specified table.
   * @template T - The name of the table.
   * @param tableName - The name of the table to delete the row from.
   * @param rowId - The ID of the row to delete.
   * @returns A promise that resolves when the deletion is complete.
   */
  deleteRow<T extends keyof TR>(tableName: T, rowId: RowKeyDataColumnValue): Promise<void>;
  /**
   * Retrieves a single row from the specified table based on the provided options.
   * @template T - The name of the table.
   * @param tableName - The name of the table to retrieve the row from.
   * @param options - The options for retrieving the row, including the row ID and selected fields.
   * @returns A promise that resolves with the retrieved row data.
   */
  retrieveRow<T extends keyof TR>(
    tableName: T,
    options: RetrieveRowOptions<TR[T]>
  ): Promise<ReadableTableRow<TR[T]>>;
  /**
   * Queries a table based on the specified options.
   * @template T - The name of the table.
   * @param tableName - The name of the table to query.
   * @param query - The query options, including select, filter, sorting and pagination settings.
   * @returns A promise that resolves with a DataTable containing the query results.
   */
  queryTable<T extends keyof TR>(
    tableName: T,
    query: QueryTableOptions<TR[T]>
  ): Promise<DataTable<ReadableTableRow<TR[T]>>>;
  /**
   * Retrieves the available choices for a specified enum.
   * @template E - The name of the enum.
   * @param enumName - The name of the enum to retrieve choices for.
   * @returns A promise that resolves with an array of enum choices, each containing a label and value.
   */
  getChoices<E extends EnumName<ER>>(enumName: E): Promise<Array<EnumChoice<E, ER>>>;
}

export interface UxAgentDataApi extends BaseUxAgentDataApi<TableRegistrations, EnumRegistrations> {}

export interface GeneratedComponentProps {
    dataApi: UxAgentDataApi;
    pageInput?: PageInput;
}
