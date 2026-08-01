import {
	requestApp,
	api,
	api1
} from "./request.js"

import Vue from 'vue'

const test = Vue.prototype.$test;

/* 市场、原产地活动 */
export function marketActivityList(params) {
	return api('place_market_activity/product/list', params)
}

/* 市场、原产地活动配置 */
export function marketActivitySetting(params) {
	return api('market_activity_conf/conf_list', params)
}

/* 拼团用户 */
export function groupUserDetail(params) {
	return api1('group_user/detail', params)
}
export function createActivity(params) {
	return api1('profit_activity/create_activity', params)
}

export function getActivityList(params) {
	return api1('profit_activity/user_activity_list', params)
}

export function endActivity(params) {
	return api1('profit_activity/end_activity', params)
}

export function resetStatus(params) {
	return api1('profit_activity/reset_status', params)
}

export function getActivityDetail(params) {
	return api1('profit_activity/activity_detail', params)
}
export function updateActivity(params) {
	return api1('profit_activity/update_activity', params)
}

export function getActivityStatistics(params) {
	return api1('profit_activity/activity_statistics', params)
}

export function getProfitOrderList(params) {
	return api1('profit/profit_order_list', params)
}
export function getOrderDetail(params) {
	return api1('profit/order_detail', params)
}




