import {
	requestApp,
	api
} from "./request.js"

import Vue from 'vue'

export function ledgerList(params) {
	return requestApp('api/ledger_list/', params)
}

export function ledgerDownload(params) {
	return requestApp('api/ledger_download/', params)
}

export function ledgerCompanyGdUpdate(params) {
	return requestApp('api/ledger_company_gd_update/', params)
}

export function ledgerCompanyGdDetail(params) {
	return requestApp('api/ledger_company_gd_detail/', params)
}

export function ledgerRecordGdCreate(params) {
	return requestApp('api/ledger_record_gd_create/', params)
}

export function suggestPesticideCompanyList(params) {
	return requestApp('api/suggest_pesticide_company_list/', params)
}

export function ledgerRecordGdList(params) {
	return requestApp('api/ledger_record_gd_list/', params)
}

export function ledgerLawInfoList(params) {
	return requestApp('api/ledger_law_info_list/', params)
}

export function ledgerFeedBackAdd(params) {
	return requestApp('api/ledger_feed_back_add/', params)
}

export function ledgerFeedBackList(params) {
	return requestApp('api/ledger_feed_back_list/', params)
}

export function ledgerFeedBackDetail(params) {
	return requestApp('api/ledger_feed_back_detail/', params)
}
