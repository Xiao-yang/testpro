import {
	requestApp
} from "./request.js"

//添加商品
export function addGoods(params) {
	return requestApp('api/goods_create/', params)
}

//编辑商品
export function editGoods(params) {
	return requestApp('api/goods_update/', params)
}

//商品列表
export function goodsList(params) {
	return requestApp('api/goods_list/', params)
}

//扫码获取商品信息
export function codeSearch(params) {
	return requestApp('api/code_search/', params)
}

// 商品详情
export function detailGoods(params) {
	return requestApp('api/goods_detail/', params)
}

// 商品搜索
export function searchGoods(params) {
	return requestApp('api/goods_search/', params)
}

export function goodsSuggest(params) {
	return requestApp('api/goods_suggest/', params)
}

export function goodsPackageUpdate(params) {
	return requestApp('api/goods_package_update/', params)
}

export function goodsPackageList(params) {
	return requestApp('api/goods_package_list/', params)
}

export function goodsPackageDetail(params) {
	return requestApp('api/goods_package_detail/', params)
}

export function goodsPackageCreate(params) {
	return requestApp('api/goods_package_create/', params)
}

export function statisticsGoodsList(params) {
	return requestApp('api/statistics_goods_list/', params)
}

export function goodsExport(params) {
	return requestApp('api/goods_export/', params)
}

export function goodsSpecCreate(params) {
	return requestApp('api/goods_spec_create/', params)
}

export function goodsSpecUpdate(params) {
	return requestApp('api/goods_spec_update/', params)
}

export function goodsSpecDetail(params) {
	return requestApp('api/goods_spec_detail/', params)
}

export function goodsSpecDelete(params) {
	return requestApp('api/goods_spec_delete/', params)
}

export function goodsSpecList(params) {
	return requestApp('api/goods_spec_list/', params)
}