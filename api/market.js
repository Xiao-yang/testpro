import {
	api,
	api1,
	requestApp
} from "./request.js"

import Vue from 'vue'


const test = Vue.prototype.$test;

/* 专业市场相关接口 */

// 选择专业市场列表
export function getMarketList(data) {
	return api('profession_market/select_market_app', data);
}

// 选择专业市场tab
export function tabsList(data) {
	return api('profession_market/level/all', data, '', 'get');
}

// 选择专业市场列表
export function marketInfo(data) {
	return api('profession_market/market_info', data);
}

// 专业市场分类 
export function marketClassify(data) {
	return api('category_classify/app_list', data);
}

// 专业市场广告
export function getAdvertise(data) {
	return api('advert_location/market_advert_list', data);
}

// 市场商家列表
export function getMarketorgList(data) {
	return api('market_charge_org/list_org_app', data);
}
// 市场商家列表
export function getMarketorgListV2(data) {
	return api('market_charge_org/list_org_app/v2', data);
}

/* 附近专业市场列表 */
export function nearbyMarketList(params) {

	return api('profession_market/nearby_market', params)
}

/* 特供列表 */
export function specialProvideList(params) {

	return api('home/setting/list/market/info', params, 2, 'get')
}

// 搜索商品（精选）
export function searchProduct(params) {

	return api1('select_product/search_product', params)
}

// 城市列表
export function nationalMarketList(params) {

	return api('nation_key_market/list', params)
}

// 专业市场搜索
export function marketSearch(params) {

	return api('market_charge_org/product_list_app', params)
}

// 专业市场搜索
export function searchMarket(params) {
	return api('profession_market/market_list_app', params)
}
// 获取分类
export function getAllIndustry(params) {

	return api('app_industry/all_industry', params)
}

// 市场详情（运营） 
export function operationDetail(params) {
	return api('operation/info/detail', params)
}

//获取市场价格
export function getMarketPrice(params) {
	return api('propaganda_articles/price', params)
}

//判断是否入驻市场
export function judgeChargeOrg(params) {
	return api('market_charge_org/judge_charge_org', params)
}

//获取市场信息
export function getMarketDetail(params) {
	return api('profession_market/market_detail', params)
}

//市场入驻
export function addMarket(params) {
	return api('market_charge_order/add', params)
}


export function advisoryList(params) {
	return api1('advisory/get_advisory', params)
}

// 招募文章详情
export function recruiteArticles(params) {
	return api('propaganda_articles/detail', params)
}

// 招募申请
export function supplyAdd(params) {
	return api('market_manage_supply/add', params)
}
//获取分区下二级分类列表(app)
export function getCategoryClassify(params) {
	return api('category_classify/app_category_classify', params)
}

//获取分区下二级分类列表(app)
export function getCategoryClassifyDetail(params) {
	return api('category_classify/special_theme_detail', params)
}

//物流专线申请
export function applyLogistics(params) {
	return api('market_logistics/apply_add', params)
}

//市场行情列表
export function getStatisticsList(params) {
	return api('market_product_statistics/daily/list', params)
}

//市场行情列表
export function getStatisticsDetail(params) {
	return api('market_product_statistics/daily/detail', params)
}
//市场行情走势
export function getStatisticsTrend(params) {
	return api('market_product_statistics/daily/trend', params)
}

//市场行情走势
export function searchMarketClassify(params) {
	return api('search/market_classify', params)
}

 


