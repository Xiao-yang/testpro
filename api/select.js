import {
	api,
	requestApp
} from "./request.js"

import Vue from 'vue'

const test = Vue.prototype.$test;

/* 选择类相关接口 */

/* 获取所有省市区地址 */
export function getAllAddress(data) {
	return requestApp('api/area_list_detail/', data);
}

/* 获取经营行业 */
export function getAllIndustry(data) {
	return api('app_industry/set_org_industry', data);
}

/* 获取经营行业-过滤 */
export function getAllFilterIndustry(data) {
	return api('app_industry/filter_org_industry', data);
}

/* 二级分类下拉列表 */
export function getIndustryLevel2(data) {
	return api('app_industry/get_lev1_by_app_industry', data);
}

/* 二级分类下拉列表-过滤 */
export function getIndustryFilterLevel2(data) {
	return api('app_industry/filter_org_classify', data);
}

/* 二级行业分类 */
export function classifyList(params) {
	return api('app_industry/industry_classify', params)
}

/* 市场过滤的品类 */
export function classifyFilterList(params) {
	return api('market_charge_org/filter_org_classify', params)
}

/* 行业列表 */
export function industryList(params) {
	return api('app_industry/select_product_all', params)
}

/* 获取所有城市，用于首页城市索引 */
export function getAllCity(params) {
	return api('area/region_level_area', params)
}

/* 获取热门城市 */
export function getHotCity() {
	return api('area/region_hot_area')
}

/* 获取热门城市 */
export function getAllArea(params) {
	return requestApp('api/area_list_detail/',params)
}

/* 城市名转code */
export function cityToCode(params) {
	return api('area/city_msg',params)
}

/* 区域三级联动 */
export function getAreaList(params) {
	return api('origin_place_market/area_list',params)
}

/* 全国名优特分类 */
export function selectClassifylist(params) {
	return api('select_product/select_classify_list',params)
}

/* 全国名优特分类 */
export function searchArea(params) {
	return api('area/search_area',params)
}

/* 本地配送分类 */
export function getLocalIndustry(params) {
	return api('origin_place_market/industry_by_operator',params)
}

/* 本地配送分类 */
export function getLocalProuct(params) {
	return api('origin_place_market/org_by_operator',params)
}

/* 本地配送分类 */
export function getBaiduLocation(params) {
	return requestApp('baidu_location',params)
}

/* 获取店铺地址 */
export function getGpsAddress (params) {
	return requestApp('gps_address',params)
}

/* 本地配送分类 */
export function getAreaByOperateOrg(params) {
	return api('origin_place_market/area_by_operate_org',params)
}

/* 获取对应机构存在上架商品的分类 */
export function getProductClassify(params) {
	return api('select_product/put_on_product_classify',params)
}










