import {
	api,
	requestApp
} from "./request.js"

import Vue from 'vue'

const test = Vue.prototype.$test;
/* 获取会员详情 */
export function getPermissionDetail() {
	return api('member_permission/mine_permission_detail', {})
}

/* 获取赠送记录 */
export function getVipGiveRecord(params) {
	return requestApp('business_exchange_code/list_exchange_code', params)
}

//赠送会员
export function sendRermission(params) {
	return requestApp('auth/send_permission_exchange_code', params)
}

//获取宝乡通套餐
export function getMealDetail(params) {
	return requestApp('business_exhibition/meal_detail', params)
}

//用户当前套餐

export function getMealMeal(params) {
	return requestApp('business_exhibition/mine_meal', params)
}

/* 宝乡通应用入口列表 */
export function homeGrid(params) {

	return api('bxt_app_entrance/list_app', params)
}

// 
export function memberProductList(params) {

	return api('member_permission/member_product_list', params)
}

// 通过名额入驻的市场或原产地共同列表
export function permissionMarketList(params) {

	return api('member_permission/permission_market_list', params)
}

// 当前和下一个会员权益信息
export function normalNextPermission(params) {

	return api('member_permission/normal_next_permission', params)
}

// 用户选择市场和原产地 进行会员权益切换
export function switchPermission(params) {

	return api('member_permission/switch_permission', params)
}

// 用户收到的有效邀请记录
export function inviteRecordUser(params) {
	return requestApp('channel_business/distributor/invite_record_user', params)
}

// 创建未支付会员订单(支付或兑换前调用)
export function memberCreateOrder(params) {

	return api('member_permission/create_order', params)
}

// 支付成功后会员购买订单详情
export function memberOrderDetail(params) {
	return requestApp('member_server/member_order_detail', params)
}
/* 获取赠送记录 */
export function permissionGiveRecord(params) {
	return api('member_permission/permission_give_record', params)
}

// 获取等级
export function permissionProductByLevel(params) {
	return api('member_permission/permission_product_by_level', params)
}
// 领取会员
export function acceptInviteRecord(params) {
	return api('member_permission/accept_invite_record', params)
}

// 赠送记录
export function giveMemberRecordList(params) {
	return api('member_permission/give_member_record_list', params)
}
//入驻记录
export function normalMarketList(params) {
	return api('member_permission/normal_market_list', params)
}

//兑换码兑换
export function payOrderSuccess(params) {
	return api('member_permission/pay_order_success', params)
}

//兑换码兑换的会员权益详情
export function getExchangeCodeDetail(params) {
	return api('member_permission/exchange_code_detail', params)
}



