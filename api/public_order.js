import {
	api,
	api1,
	requestApp
} from "./request.js"

import Vue from 'vue'

const test = Vue.prototype.$test;

/* 公域商品相关接口 */

/* 获取公域订单列表 */
export function publicOrderList(data) {
	return api1('business_order/order_list/app', data);
}
/* 获取购物车列表 */
export function getShopcartList(params) {
	return api1('sale/shopcart/list', params);
}
//更新购物车里面的产品
export function editShopcart(params) {
	return api1('sale/shopcart/update/', params);
}
//更新购物车里面的产品
export function updateShopcart(params) {
	return api1('sale/shopcart/update/product_info', params);
}
//删除购物车商品
export function deleteShopcart(params) {
	return api1('sale/shopcart/delete/', params);
}
//计算商品总额
export function calculationPrice(params) {
	return api('business_order/calculation_price', params);
}
//获取购物车数量
export function getShopCartNum(params) {
	return api1('sale/goods/', params);
}
export function buy(params) {
	return api1('relations/add/default/relation', params);
}
//创建订单获取商品数据
export function getProduct(params) {
	return api1('business_order/get_product/app/v2', params);
}
//计算商品价格
export function getPriceCount(params) {
	return api('business_order/calculation_price/v2', params);
}
// 积分商品扣减信息
export function getOrderIntegralList(params) {
	return api('business_order/order_integral_list', params);
} 

export function createBusinessOrder(params) {
	return api1('business_order/create_order/v2', params);
}



