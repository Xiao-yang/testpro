import {
	requestApp,
	api,
	api1
} from "./request.js"

export function wasteGoodsList(params) {
	return requestApp('api/waste_goods_list/', params)
}
export function wasteBuyOrderList(params) {
	return requestApp('api/waste_buy_order_list/', params)
}
export function wasteSaleOrderList(params) {
	return requestApp('api/waste_sale_order_list/', params)
}
export function wasteBuyOrderCreate(params) {
	return requestApp('api/waste_buy_order_create/', params)
}
export function wasteSaleOrderCreate(params) {
	return requestApp('api/waste_sale_order_create/', params)
}
export function wasteBuyOrderUpdate(params) {
	return requestApp('api/waste_buy_order_update/', params)
}
export function wasteSaleOrderUpdate(params) {
	return requestApp('api/waste_sale_order_update/', params)
}
export function wasteBuyOrderDetail(params) {
	return requestApp('api/waste_buy_order_detail/', params)
}
export function wasteSaleOrderDetail(params) {
	return requestApp('api/waste_sale_order_detail/', params)
}