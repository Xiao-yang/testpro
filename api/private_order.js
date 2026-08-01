import {
	requestApp,
	api,
	api1
} from "./request.js"
import Vue from 'vue'

const test = Vue.prototype.$test;

/* 私域商品相关接口 */

/* 获取进货单数量 */
export async function getPurchaseNum(params) {
	return requestApp('sale/goods/',params)
}

/* 获取采购榜单 */
export function getPurchaseTop(params = {}) {
	if (!params.page || params.page < 1) {
		params.page = 1
	}
	
	if (!params.per_page || params.per_page < 1) {
		params.per_page = 4
	}
	
	return api('top_procurement/list_app',params)
}


/* 进货单列表 */
export function getPurchaseCar(params) {
	return api1('sale/shopcart/list',params)
}

/* 计算进货单价格 */
export function getPurchaseCarPrice(params) {
	return api1('sale/shopcart/calculation_sum',params)
}

/* 添加商品到进货单 */
export function addPurchaseCar(params) {
	return api1('sale/shopcart/update/product_info',params)
}

/* 删除进货单的商品 */
export function removePurchaseCar(params) {
	return api1('sale/shopcart/delete/',params)
}
/* 更新进货单的商品 */
export function updatePurchaseCar(params) {
	return api1('sale/shopcart/update/',params)
}
// 获取宝乡通订单
export async function getBusinessOrder(params) {
	return api1('business_order/order_list/app',params)
}

// 获取协议订单
export async function getOrderList(params) {
	return api1('order_index/order_list/app',params)
}

// 获取订单未读数
export async function getOrderNum(params) {
	return api1('order_index/untreated_sale_order',params)
}

// 获取采购订单数量
export function getPurchaseOrderNum(params){
	return api1('order_index/untreated_order',params)
}

// 获取用户最后的协议订单id
export function getPurchaseLastOrder(params) {
	return api1('order_index/last_order',params);
}

// 获取修改订单页面的数据 ……
export function getUpdateOrderDetail(params) {
	return api1('order_index/update_order_msg', params);
}
// 修改协议订单
export function talkUpdateOrder(params) {
	return api1('order_index/talk_update_order', params);
}
// 自提单列表(APP)
export function fetchOrderList(params) {
	return api1('fetch_order/query/list', params);
}

// 自营发货单列表
export function invoiceListSearch(params) {
	return api1('invoice/list_search', params);
}

// 第三方发货单列表(APP)
export function thirdOutboundList(params) {
	return api1('third_outbound/outbound/list', params);
}

// 货损单列表(APP)
export function expressLossList(params) {
	return api1('express_loss/query/list', params);
}

// 卖家/买家端 查看销售单列表(APP)
export function aftersaleList(params) {
	return api1('after_sale/query/list', params);
}

// 受理售后单(APP)
export function aftersaleAccept(params) {
	return api1('after_sale/accept', params);
}

// 受理货损单(APP)
export function expressLossAccept(params) {
	return api1('express_loss/accept', params);
}

/* 获取协议订单状态 */
export function getOrderStatus(params) {
	return api1('business_order/all_order_status', params);
}
/* 确认下单 */
export function orderConfirm(params) {
	return api1('order_index/order_confirm', params);
}
// 取消协议订单
export function cancelOrder(params) {
	return api1('business_order/cancel', params);
}
// 判断是否为物流商
export function isExpressOrg(params) {
	return api1('sys_org/is_express_org', params);
}
//获取订单详情
export function getOrderDetail(params) {
	return api1('order_index/detail', params);
}

//获取第三方发货单详情
export function getThirdOrderDetail(params) {
	return api1('third_outbound/outbound/detail', params);
}

// 修改第三方物流状态
export function changeExpressStatus(params) {
	return api1('express_order/change_express_status', params);
}
// 修改自营物流状态
export function changeInvoiceStatus(params) {
	return api1('invoice/change_status', params);
}
// 确认发货(物流委托方或物流运输方确认物流单)
export function orderExpressConfirm(params) {
	return api1('express_order/order_express_confirm', params);
}

//删除第三方物流发货单
export function deleteThirdPartyDeliveryOrder(params) {
	return api1('third_outbound/del_outbound', params);
}

//删除第三方物流发货单
export function deleteSelfDeliveryOrder(params) {
	return api1('invoice/delete', params);
}

// 第三方物流签收
export function buyerExpressConfirm(params) {
	return api1('express_order/buyer_express_confirm', params);
}

// 自营物流签收
export function selfSignOrder(params) {
	return api1('self_transport/sign', params);
}
//线下物流签收
export function signOffline(params) {
	return api1('order_index/sign_offline', params);
}
 
// 受理售后单
export function acceptAfterSales(params) {
	return api1('after_sale/accept', params);
}

//受理货损单
export function acceptCargoDamage(params) {
	return api1('express_loss/accept', params);
}
//拒绝售后单
export function refuseToReturn(params) {
	return api1('after_sale/refuse', params);
}

//拒绝货损单
export function refuseReplenish(params) {
	return api1('express_loss/refuse', params);
}

//同意售后单
export function agreeToReturn(params) {
	return api1('after_sale/agree', params);
}

//同意货损单
export function agreedReplenish(params) {
	return api1('express_loss/agree', params);
}

//退款验证码
export function sendSms(params) {
	return api1('fund_account/payment/send_sms', params);
}

//校验验证码
export function checkSms(params) {
	return api1('fund_account/payment/check_sms', params);
}

//余额支付
export function balancePayment(params) {
	return api1('fund_account/pay/order/balance_payment', params);
}

//检查余额是否够支付
export function checkBalance(params) {
	return api1('fund_account/check_balance', params);
}

//检查余额是否够支付
export function changeOrderStatus(params) {
	return api1('order_index/change_order_status', params);
}

// 获取合同商品下单内容
export function getContractProductList(params) {
	return api1('order/contract_order/get_product/app', params);
}

// 获取合同商品下单内容
export function createContractOrder(params) {
	return api1('order_index/create_contract_private_order', params);
}
//查询自营运输单卖家列表(根据状态)
export function getSelfList(params) {
	return api1('self_transport/status', params);
}
//工作台货损单列表
export function getLossList(params) {
	return api1('express_loss/worker/bench', params);
}

//售后单详情
export function afterSaleDetail(params) {
	return api1('after_sale/detail', params);
}

//货损详情
export function expressLossDetail(params) {
	return api1('express_loss/detail', params);
}

// 线下物流发货
export function offlineDeliver(params) {
	return api1('order_index/offline_deliver', params);
}

// 卖家确定物流商的报价
export function confirmExpress(params) {
	return api1('express_order/confirm_express', params);
}

export function getWalletBalance(params) {
	return api1('wallet/balance', params);
}