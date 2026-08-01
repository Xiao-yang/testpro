import {
	api,
	api1,
	requestApp
} from "./request.js"

import Vue from 'vue'

//创建优惠券
export function createOrgCoupon(params) {
	return api1('profit_coupon/create_org_coupon', params)
}
//优惠券列表
export function getOrgCouponList(params) {
	return api1('profit_coupon/list_org_coupon', params)
}
//优惠券详情
export function getOrgCouponDetail(params) {
	return api1('profit_coupon/org_coupon_detail', params)
}

//优惠券详情
export function updateOrgCoupon(params) {
	return api1('profit_coupon/update_org_coupon', params)
}

//结束机构优惠券领取
export function endOrgCoupon(params) {
	return api1('profit_coupon/end_org_coupon', params)
}

//商家优惠券使用数据列表
export function getUsageList(params) {
	return api1('profit_coupon/usage_data_list', params)
}

//商家可以领取的机构优惠券
export function getAvailableCoupons(params) {
	return api1('profit_coupon/available_org_coupon', params)
}

//领取机构优惠券
export function getReceiveCoupons(params) {
	return api1('profit_coupon/receive_org_coupon', params)
}

//通过机构优惠券code获取用户对应code的优惠券信息
export function getCouponByCode(params) {
	return api1('profit_coupon/coupon_by_code', params)
}





 