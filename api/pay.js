import {
	requestApp,
	api
} from "./request.js"

import Vue from 'vue'

// 扫码收款
export function qrPayCreate(params) {
	return requestApp('api/order_pay_by_code_create/', params)
}

//订单支付
export function qrPayUpdate(params) {
	return requestApp('api/order_pay_by_code_update/', params)
}

//订单支付
export function jsapiPayUpdate(params) {
	return requestApp('api/order_pay_by_jsapi_update/', params)
}

//商户认证
export function companyApplymentWechatPay(params) {
	return requestApp('api/company_applyment_wechat_pay/', params)
}

//商户认证
export function baiduCertOcr(params) {
	return requestApp('api/baidu_cert_ocr/', params)
}

//商户认证
export function companyApplymentWechatPayList(params) {
	return requestApp('api/company_applyment_wechat_pay_list/', params)
}

//商户认证
export function companyApplymentWechatPayResult(params) {
	return requestApp('api/company_applyment_wechat_pay_result/', params)
}

//
export function bankInfoSearch(params) {
	return requestApp('api/bank_info_search/', params)
}

//商家新增经营资质申请
export function addApply(data) {
	return api('business_qualification/apply_add', data);
}
//经营资质设置详情
export function applyDetail(data) {
	return api('business_qualification/apply_detail', data);
}
//商家经营资质申请更新/重新认证
export function updateApply(data) {
	return api('business_qualification/apply_update', data);
}
// 经营资质设置下拉框(过滤掉机构申请成功且有效的认证)
export function getBusinessQualificationSelect(data) {
	return api('business_qualification/select_success', data);
}

// 指定类型最后一次认证申请详情(APP)
export function applyLatest(data) {
	return api('authentication_info/apply/latest', data)
}

// 指定类型最后一次认证申请详情(APP)
export function applyLatestV2(data) {
	return api('authentication_info/apply/latest/v2', data)
}

// 新增申请
export function authenticationAdd(data) {
	return api('authentication_info/apply/add', data, 1)
}

// 是否设置支付密码
export function checkPaymentPassword() {
	return requestApp('api/sys_org/has_payment_password')
}


export function allinPayMerchantApply(data) {
	return requestApp('api/allin_pay_merchant_apply/', data)
}
export function allinPayBankList(data) {
	return requestApp('api/allin_pay_bank_list/', data)
}
export function allinPayMccList(data) {
	return requestApp('api/allin_pay_mcc_list/', data)
}
export function allinPayBankCodeList(data) {
	return requestApp('api/allin_pay_bank_code_list/', data)
}

// 网商银行认证2025.4.2
export function wsMiniMerchantLoginAndRegisterView(data) {
	return requestApp('wx_pay/ws_mini_merchant_login_and_register_view/', data)
}

export function wsMerchantInfoView(data) {
	return requestApp('wx_pay/ws_merchant_info_view/', data)
}

export function wsMerchantAccountUpdateView(data) {
	return requestApp('wx_pay/ws_merchant_account_update_view/', data)
}

export function systemConfigVal(data) {
	return requestApp('api/system_config_val/', data)
}

export function wsMerchantMallOrderPayUrlView(data) {
	return requestApp('wx_pay/ws_merchant_mall_order_pay_url_view/', data)
}

export function mallOrderPayByWs(data) {
	return requestApp('wx_pay/mall_order_pay_by_ws/', data)
}

export function mgBankBranchList(data) {
	return requestApp('mg/mg_bank_branch_list/', data)
}

export function mgAddSaccPayee(data) {
	return requestApp('mg/mg_add_sacc_payee/', data)
}