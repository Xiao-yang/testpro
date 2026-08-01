import {
	api,
	api1,
	requestApp
} from "./request"

//获取收货地址
export function getAddressList(params) {
	return api1('auth/get_user_address', params,1)
}

//删除地址
export function delAddress(params) {
	return api1('user_center/receive_address/delete/',params)
}

//设置默认地址
export function setDefaulAddress(params) {
	return api1('user_center/receive_address/default/',params)
}

/* 获取所有省市区地址 */
export function getAllAddress(data) {
	return requestApp('api/area_list_detail/', data);
}

export function areaByParent(params) {
	return requestApp('api/area_by_parent/',params)
}

//新增地址
export function createAddress(params) {
	return api1('user_center/receive_address/add/info/',params, 1)
}

//获取地址详情
export function getAddressDetail(params) {
	return api1('user_center/receive_address/detaile/',params)
}

//更新地址
export function updateDetail(params) {
	return api1('user_center/receive_address/update/info/',params)
}

export function mgAreaListDetail(params) {
	return requestApp('mg/mg_area_list_detail/',params)
}