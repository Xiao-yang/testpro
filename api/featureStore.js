import {
	api,
	api1,
	requestApp
} from "./request.js"

import Vue from 'vue'


// 示例接口
export function getTestList(params) {
	// return api('supply_information/mine_list_app',params)
	return Promise.resolve({
		list:  []
	})
}

//申请的推广站列表
export function getFeatureList(params) {
	return api('characteristic/list', params)
}

//推广站列表
export function getFeaturePlaceList(params) {
	return api('characteristic/place_list', params)
}

//推广站详情
export function getFeatureDetail(params) {
	return api('characteristic/place_detail', params)
}

// 申请记录详情
export function getCharacteristicDetail(params) {
	return api('characteristic/detail', params)
}

// 获取管理商品的商品数据
export function getCharacteristicApplyProductList(params) {
	return api('characteristic/apply_product_list', params)
}

// 推广站商品上架/下架/删除
export function setCharacteristicProductStatus(params) {
	return api('characteristic/set_product_status', params)
}

// 添加推广站商品
export function addCharacteristicProduct(params) {
	return api('characteristic/add_product', params)
}

// 添加推广站商品
export function getPlaceProductList(params) {
	return api('characteristic/place_product_list', params)
}

// 推广站关联商品
export function addPlace(params) {
	return api('characteristic/add', params)
}

// 推广站关联商品
export function exitPlace(params) {
	return api('characteristic/exit', params)
}

// 	一件代发推广站列表
export function getOnePieceList(params) {
	return api('characteristic/sale_place_list', params)
}

// 推广站新品推荐列表
export function newArrivals(params) {
	return api('characteristic/new_arrivals', params)
}

// 推广站商品列表
export function getProductList(params) {
	return api('characteristic/product_list', params)
}


 








 



