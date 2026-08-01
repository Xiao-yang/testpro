import {
	requestApp,
	api,
	api1
} from "./request.js"
import config from '@/api/config.js'
import Vue from 'vue'

//获取用户协议articles_code
export function getAgreementDetail(params) {
	return requestApp('api/agreement_article_detail/', params)
}

//获取用户信息
export function authInfo(params) {
	return requestApp('api/userinfo/', params)
}

// 获取手机号
export function authSecret(params) {
	return requestApp('api/haracteristic/auth_secret', params)
}

//验证码登录
export function moblieLogin(params) {
	return requestApp('api/login_with_sms/', params)
}

//获取验证码
export function getSmsCode(params) {
	return requestApp('api/send_login_sms/', params)
}

//退出登录
export function logout(params) {
	return requestApp('api/logout/', params)
}

export function logoff(params) {
	return requestApp('api/logoff/', params)
}

//获取供应商
export function getSupplier(params) {
	return requestApp('api/supplier_list/', params)
}

//获取供应商
export function addSupplier(params) {
	return requestApp('api/supplier_create/', params)
}

//获取供应商
export function updateSupplier(params) {
	return requestApp('api/supplier_update/', params)
}

//获取供应商
export function detailSupplier(params) {
	return requestApp('api/supplier_detail/', params)
}

//搜索供应商
export function searchSupplier(params) {
	return requestApp('api/supplier_search/', params)
}

//获取客户
export function getCustomer(params) {
	return requestApp('api/customer_list/', params)
}

//获取客户
export function addCustomer(params) {
	return requestApp('api/customer_create/', params)
}

//获取客户
export function updateCustomer(params) {
	return requestApp('api/customer_update/', params)
}

//获取客户
export function detailCustomer(params) {
	return requestApp('api/customer_detail/', params)
}

//搜索供应商
export function searchCustomer(params) {
	return requestApp('api/customer_search/', params)
}

//采购订单创建
export function purchaseOrderCreate(params) {
	return requestApp('api/purchase_order_create/', params)
}

//采购订单创建
export function purchaseOrderList(params) {
	return requestApp('api/purchase_order_list/', params)
}

//采购订单创建
export function purchaseOrderUpdate(params) {
	return requestApp('api/purchase_order_update/', params)
}

//采购订单创建
export function purchaseOrderDetail(params) {
	return requestApp('api/purchase_order_detail/', params)
}

//销售订单创建
export function saleOrderCreate(params) {
	return requestApp('api/sale_order_create/', params)
}

//销售订单创建
export function saleOrderList(params) {
	return requestApp('api/sale_order_list/', params)
}

//销售订单创建
export function saleOrderUpdate(params) {
	return requestApp('api/sale_order_update/', params)
}

//销售订单创建
export function saleOrderDetail(params) {
	return requestApp('api/sale_order_detail/', params)
}
//订单支付
export function payOrderCreate(params) {
	return requestApp('api/order_pay_create/', params)
}

//订单支付
export function payOrderList(params) {
	return requestApp('api/order_pay_list/', params)
}

//订单支付
export function payOrderUpdate(params) {
	return requestApp('api/order_pay_update/', params)
}

//订单支付
export function payOrderDetail(params) {
	return requestApp('api/order_pay_detail/', params)
}

//图表
export function statistics(params) {
	return requestApp('api/statistics/', params)
}

//订收款记录
export function orderPayList(params) {
	return requestApp('api/order_pay_list/', params)
}

// app更新
export function appUodate(params) {
	return requestApp('api/app_update/', params)
}

// 帮助视频
export function helpVideo(params) {
	return requestApp('api/help_video_list/', params)
}

// 根据order_code获取订单详情
export function orderScanDetail(params) {
	return requestApp('api/order_scan_detail/', params)
}

// 根据order_code获取订单详情
export function orderScanCreate(params) {
	return requestApp('api/order_scan_create/', params,1)
}

// 根据order_code获取订单详情
export function statisticsClientList(params) {
	return requestApp('api/statistics_client_list/', params)
}

// 根据order_code获取订单详情/api//
export function statisticsSupplierList(params) {
	return requestApp('api/statistics_supplier_list/', params)
}

// 绑定CID，消息推送
export function pushDeviceBind(params) {
	return requestApp('api/push_device_bind/', params)
}

// 绑定CID，消息推送
export function pushMessageList(params) {
	return requestApp('api/push_message_list/', params)
}

// 绑定CID，消息推送
export function pushMessageDetail(params) {
	return requestApp('api/push_message_detail/', params)
}

// 绑定CID，消息推送
export function pushMessageDelete(params) {
	return requestApp('api/push_message_delete/', params)
}

/* 获取用户信息 */
export function getUserInfo(user_code) {
	return api1('sys_user/user_summary_info', {
		user_code
	})
}

// ws图片上传接口
export function wsUpload(filePath, type) {
	return new Promise((resolve, reject) => {
		uni.uploadFile({
			url: config.apiUrl1 + 'ws/upload_img',
			filePath: filePath,
			formData: {type: type}, // 01 身份证正面 02 身份证反面 03 营业执照
			name: 'files',
			header: {
				['auth-token']: uni.getStorageSync('sys_org_data').auth_token
			},
			success: (uploadFileRes) => {
				let {
					code,data,msg
				} = JSON.parse(uploadFileRes.data)
				
				// console.error(JSON.parse(uploadFileRes.data).code === '0',"code")
				if (code === '0') {
					resolve(data)
				} else {
					reject(msg)
				}
			},
			fail(err) {
				console.error(err);
				reject(err)
			}
		});
	})	
}

export function getSmsCode1(phone_number, template_id) {
	return api1('send/sms/code/', {
		phone_number: phone_number,
		template_id: template_id||'5'
	})
}

//校验验证码
export function checkCode(params) {
	return api1('check_code', params)
}

export function purchaseReturnOrderList(params) {
	return requestApp('api/purchase_return_order_list/', params)
}

export function purchaseReturnOrderCreate(params) {
	return requestApp('api/purchase_return_order_create/', params)
}

export function purchaseReturnOrderUpdate(params) {
	return requestApp('api/purchase_return_order_update/', params)
}

export function purchaseReturnOrderDetail(params) {
	return requestApp('api/purchase_return_order_detail/', params)
}

export function saleReturnOrderList(params) {
	return requestApp('api/sale_return_order_list/', params)
}

export function saleReturnOrderCreate(params) {
	return requestApp('api/sale_return_order_create/', params)
}

export function saleReturnOrderUpdate(params) {
	return requestApp('api/sale_return_order_update/', params)
}

export function saleReturnOrderDetail(params) {
	return requestApp('api/sale_return_order_detail/', params)
}

// 客户积分
export function customerCreditList(params) {
	return requestApp('api/customer_credit_list/', params)
}

export function customerCreditUpdate(params) {
	return requestApp('api/customer_credit_update/', params)
}

export function orderExport(params) {
	return requestApp('api/order_export/', params)
}

export function setKeyValue(params) {
	return requestApp('api/set_key_value/', params)
}

export function getKeyValue(params) {
	return requestApp('api/get_key_value/', params)
}

export function getKeyValueList(params) {
	return requestApp('api/get_key_value_list/', params)
}

export function statisticsGoodsRelationVustomerList(params) {
	return requestApp('api/statistics_goods_relation_customer_list/', params)
}

export function userinfoUpdate(params) {
	return requestApp('api/userinfo_update/', params)
}

export function purchaseOrderUpdateOrderInfo (params) {
  return requestApp('api/purchase_order_update_order_info/', params)
}

export function merchantPromotionTransferListCreateView(params) {
	return requestApp('api/merchant_promotion_transfer_list_create_view/', params)
}

export function merchantPromotionTransferListView(params) {
	return requestApp('api/merchant_promotion_transfer_list_view/', params)
}

export function merchantPromotionSharingBindingCreateView(params) {
	return requestApp('api/merchant_promotion_sharing_binding_create_view/', params)
}

export function merchantPromotionSharingBindingApplyCreateView(params) {
	return requestApp('api/merchant_promotion_sharing_binding_apply_create_view/', params)
}

export function merchantPromotionSharingBindingListView(params) {
	return requestApp('api/merchant_promotion_sharing_binding_list_view/', params)
}

export function userPromotionAmountView(params) {
	return requestApp('api/user_promotion_amount_view/', params)
}

export function shopOrderPromotionList(data) {
	return requestApp('shop/shop_order_promotion_list/', data)
}

export function shopOrderDetail(data) {
	return requestApp('shop/shop_order_detail/', data)
}

export function purchaseOrderCancel(params) {
	return requestApp('api/purchase_order_cancel/', params)
}

export function saleOrderCancel(params) {
	return requestApp('api/sale_order_cancel/', params)
}

export function purchaseReturnOrderCancel(params) {
	return requestApp('api/purchase_return_order_cancel/', params)
}

export function saleReturnOrderCancel(params) {
	return requestApp('api/sale_return_order_cancel/', params)
}

export function offlineOrderList (params) {
  return requestApp('api/offline_order_list/', params)
}

export function offlineOrderCreate (params) {
  return requestApp('api/offline_order_create/', params)
}

export function offlineOrderUpdate (params) {
  return requestApp('api/offline_order_update/', params)
}

export function offlineOrderCancel (params) {
  return requestApp('api/offline_order_cancel/', params)
}

export function offlineOrderDetail (params) {
  return requestApp('api/offline_order_detail/', params)
}

export function offlineOrderUpdateOrderInfo (params) {
  return requestApp('api/offline_order_update_order_info/', params)
}

export function offlineOrderImagesUpload (params) {
  return requestApp('api/offline_order_images_upload/', params)
}

export function offlineOrderPayCreate (params) {
  return requestApp('api/offline_order_pay_create/', params)
}

export function offlineOrderPayList (params) {
  return requestApp('api/offline_order_pay_list/', params)
}

export function offlineOrderExpressCreate (params) {
  return requestApp('api/offline_order_express_create/', params)
}

export function offlineOrderOutbound (params) {
  return requestApp('api/offline_order_outbound/', params)
}

export function aliVerify(params) {
	return requestApp('api/ali_verify/', params)
}

export function companySettleIn(params) {
	return requestApp('api/company_settle_in/', params)
}

export function companySettleInList(params) {
	return requestApp('api/company_settle_in_list/', params)
}

export function cropProtectionManagerApply(params) {
	return requestApp('api/crop_protection_manager_apply/', params)
}

export function cropProtectionManagerDetail(params) {
	return requestApp('api/crop_protection_manager_detail/', params)
}