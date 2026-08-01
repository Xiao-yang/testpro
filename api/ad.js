import {
	api,
	requestApp
} from "./request.js"

import Vue from 'vue'

const test = Vue.prototype.$test;

/* 广告相关接口 */

export function getAdList(params) {
	return api('advert_location/advert_list', params)
}

// 收费设置列表
export function appListMeal(params) {
	return api('advert_meal/app_list_meal', params)
}


// 商品推广列表
export function productListMeal(params) {
	return api('select_product_location/list_app', params)
}

// 列表图片
export function appImageDetail(params) {
	return api('app_image_setting/app_detail', params)
}

// 创建订单
export function makeOrder(params) {
	return api('advert_extension_code/order_extension_code', params)
}

// 商户积分情况+积分规则
export function internalRule(params) {
	return api('org_integral_api/user_integral_rule', params)
}

export function getAdOrderDetail(params) {
	return api('advert_extension_code/order_detail', params)
}

export function addVr(params) {
	return api('advert/add_vr/v2', params)
}

export function addVideo(params) {
	return api('advert/add_video', params)
}

