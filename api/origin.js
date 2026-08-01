import {
	requestApp,
	api,
	api1
} from "./request.js"

import Vue from 'vue'

const test = Vue.prototype.$test;

/* 热门原产地列表 */
export function originRecommendList(params) {
	return api('origin_place_market/recommend_list_app', params)
}

/* 地标商品列表 */
export function localProductList(params) {
	return api('origin_place_product/list_app', params)
}

/* 地标商品详情 */
export function localProductListDetail(params) {
	return api('origin_place_product/product_zone_detail', params)
}



/* 选择原产地 */
export function getSelectOrigin(params) {
	return api('origin_place_market/select_market_app', params)
}

/* 原产地详情 */
export function getOriginDetail(params) {
	return api('origin_place_market/market_detail', params)
}

/* 原产地专题 */
export function getSpecial(params) {
	return api('category_classify/special_theme_list', params)
}

/* 获取精选商品列表 */
export function marketProductList(params) {
	return api('select_product/market_product_list', params)
}

/* 获取行业列表 */
export function orgClassifyList(params) {
	return api('market_charge_org/org_classify_list', params)
}

/* 获取商品品类列表 */
export function allIndustry(params) {
	return api('app_industry/all_industry', params)
}

/* 推广信息文案列表,按应用范围(app) */
export function propagandaArticles(params) {
	return api('propaganda_articles/all', params)
}

/* 政府公告（专业市场/原产地市场）*/
export function governmentAnnounced(params) {
	return api1('advisory/government/announced', params)
}

/* 是否入驻市场 */
export function judgeChargeOrg(params) {
	return api('market_charge_org/judge_charge_org', params)
}

/* 判断用户是否需要在对应全国市场购买宝乡通 */
export function judgeMarketPermission(params) {
	return api('profession_market/judge_market_permission', params)
}

/* 市场商品列表 */
export function originProductList(params) {
	return api('market_charge_org/product_list_app', params)
}

/* 市场商品列表 */
export function originProductListV2(params) {
	return api('market_charge_org/product_list_app/v2', params)
}

export function classifyList(params) {
	return api('select_product/market_product_classify_list', params)
}

 // 添加市场访问记录
export function addMarketUv(params) {
	return api('statistics/add_market_uv', params)
}