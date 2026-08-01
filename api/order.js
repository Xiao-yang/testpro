import {
	api,
	api1,
	requestApp
} from "./request.js"

/* 获取订单的订单状态,支付状态,物流状态(APP) */
export function all_order_status(params) {
	return api1('order_index/all_order_status', params);
}
/* 更新订单状态 */
export function update_edit_status(params) {
	return api1('order_index/update_edit_status', params);
}

/* 获取协议订单的商品 */
export function getPruchaseCarProduct(params) {
	return api1('order/inquiry/get_product/app', params,1);
}

/* 获取订单商品价格 */
export function getProductPrice(params) {
	return api1('order_index/calculation_order', params);
}

export function createOrder(params,type) {
	return api1('order_index/create_order', params,type);
}
export function createReplaceOrder(params,type) {
	return api1('order_index/create_order_replace', params,type);
}

// 添加商品时获取机构商品列表
export function getProList(params,type) {
	return api1('order_index/pro_list', params,type);
}

export function permissionOrderDetail(params) {
	return api('business_exhibition/detail_permission_order', params);
}

//获取宝乡通订单详情
export function getBusinessOrderDetail(params) {
	return api1('business_order/detail', params);
}

//取消订单
export function cancelOrder(params) {
	return api1('group_order/cancel_order', params);
}

//取消订单
export function groupOrderCheck(params) {
	return api1('group_order/check_order_stock', params);
}

export function businessOrderStatus(params) {
	return api1('business_order/all_order_status', params);
}

export function resetEditASatus(params) {
	return api1('business_order/reset_edit_status', params);
}

//设置运费金额
export function resetExpressAmount(params) {
	return api1('business_order/reset_express_amount', params);
}

//设置运费金额
export function selfExtractSign(params) {
	return api1('fetch_order/ensure', params);
}

//设置运费金额
export function checkGFroupSuccess(params) {
	return api1('group_order/check_group_success', params);
}
// 添加收款记录
export function createOrderPayment(params) {
	return api1('order_payment/create_order_payment', params);
}

// 第三方物流签收
export function buyerExpressConfirm(params) {
	return api1('express_order/business_buyer_express_confirm', params);
}

// 取消物流配送
export function cancelExpress(params) {
	return api1('express_order/express_cancel', params);
}


// 
export function selfOrderDetail(params) {
	return api1('fetch_order/detail', params);
}

// 应收单汇总
export function receivableSummary(params) {
	return api('finance_center/balance/receivable_summary', params);
}

// 应付单汇总
export function payableSummary(params) {
	return api('finance_center/balance/payable_summary', params);
}

// 订单未打包出库商品
export function orderProductList(params) {
	return api1('order_index/order_pro_list', params);
}

// 订单选择物流方式
export function selectOrderDelivery(params) {
	return api1('order_index/select_shipping_method', params);
}

// 订单选择物流方式
export function getDeliverList(params) {
	return api1('order_index/seller_deliver_list', params);
}

// 获取售后原因
export function getAfterSaleReasons() {
	return api1('after_sale/after_sale_type');
}

// 获取售后商品数量
export function getAfterSaleProducts(params) {
	return api1('after_sale/product', params);
}

// 申请售后
export function addAfterSale(params) {
	return api1('after_sale/add', params);
}

// 取消售后申请
export function cancelAfterSale(params) {
	return api1('after_sale/cancel', params);
}

// 修改售后申请
export function updateAfterSale(params) {
	return api1('after_sale/update', params);
}

// 去补货
export function addOrderProd(params) {
	return api1('after_sale/create_order', params);
}

// 获取优惠券列表
export function getCouponList(params) {
	return api1('profit_coupon/order_coupon_list', params);
}