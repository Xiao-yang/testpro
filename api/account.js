import {
	requestApp,
	api,
	api1
} from "./request.js"

import Vue from 'vue'

export function authenticationEdit(data) {
	return api('authentication_info/apply/edit', data)
}

// 新增申请
export function authenticationAdd(data) {
	return api('authentication_info/apply/add', data, 1)
}

//
export function authenticationOrderAdd(data) {
	return api('authentication_order/add', data)
}

// 是否设置支付密码
export function checkPaymentPassword(data) {
	return api1('sys_org/has_payment_password', data)
}

// 指定类型最后一次认证申请详情(APP)
export function applyLatest(data) {
	return api('authentication_info/apply/latest', data)
}

// 指定类型最后一次认证申请详情(APP)
export function applyLatestV2(data) {
	return api('authentication_info/apply/latest/v2', data)
}

export function getMerchantInfo(data) {
	return api1('wallet/balance', data)
}

// 绑定提现银行卡
export function bindWithdrawCard(params) {
	return api1('ws_merchant/bind_withdraw_card', params)
}

// 银行卡列表
export function getCardList(data) {
	return api1('tl/get_bank_list',data)
}

export function paySetting(data) {
	return api1('pay/pay_setting',data)
}

export function hasMerchantWallet(data) {
	return api1('sys_org/has_merchant_wallet',data)
}

export function checkPayAuth(data) {
	return api1('pay/check_merchant',data)
}

// 查询支付状态
export function payStatus(data) {
	return api1('pay/query',data)
}

// 快捷支付
export function payQuick(data) {
	return api1('pay/tl_quick_confirm',data,1)
}

// 对账明细--选择单据列表
export function repayBalanceList(data) {
	return api('check_account/repay_balance_list', data)
}

// 预支付
export function payPrepay(data) {
	return api1('pay/prepay_confirm',data)
}

// 0元支付
export function onlinePay(data) {
	return api1('pay/online', data)
}

export function payUnified(data) {
	return api1('pay/unified',data)
}

// 获取商户电子钱包信息（类型+编码+状态）
export function getOrgMerchantInfo(data) {
	return api1('wallet/org_merchant_info', data)
}

// 更新云资金账户
export function updateCloudMoneyAccount(data) {
	return requestApp('api/update_cloud_money_account/', data)
}