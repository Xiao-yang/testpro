import {
	requestApp
} from "./request.js"

// 首页
export function mallHome(params) {
	return requestApp('api/mall_home/', params)
}
export function mallHomeV3(params) {
	return requestApp('api/mall_home_v3/', params)
}
export function mallActivityPage(params) {
	return requestApp('api/mall_activity_page/', params)
}
export function shopList(params) {
	return requestApp('shop/shop_list/', params)
}
export function shopCategoryList(params) {
	return requestApp('shop/shop_category_list/', params)
}
export function mallCategoryList(params) {
	return requestApp('api/mall_category_list/', params)
}
export function shopGoodsList(params) {
	return requestApp('shop/shop_goods_list/', params)
}
export function shopGoodsInfo(params) {
	return requestApp('shop/shop_info/', params)
}
export function mallPesticideCertTagInfo(params) {
	return requestApp('api/mall_pesticide_cert_tag_info/', params)
}

// 购物车
export function mallCartList(params) {
	return requestApp('api/mall_cart_list_v2/', params)
}
export function mallCartAdd(params) {
	return requestApp('api/mall_cart_add/', params)
}
export function mallCartUpdate(params) {
	return requestApp('api/mall_cart_update/', params)
}
export function mallCartDelete(params) {
	return requestApp('api/mall_cart_delete/', params)
}
export function mallCartClean(params) {
	return requestApp('api/mall_cart_clean/', params)
}

// 订单
export function mallPreOrder(data) {
	return requestApp('api/mall_pre_order/', data)
}
export function mallOrderList(data) {
	return requestApp('api/mall_order_list/', data)
}
export function mallOrderCreate(data) {
	return requestApp('api/mall_order_create/', data)
}
export function mallOrderDetail(data) {
	return requestApp('api/mall_order_detail/', data)
}
export function mallOrderCancel(data) {
	return requestApp('api/mall_order_cancel/', data)
}
export function mallOrderReceive(data) {
	return requestApp('api/mall_order_receive/', data)
}

// 商品
export function getProduceDetail(params) {
	return requestApp('shop/shop_goods_detail/', params)
}
export function shopGoodsTag(params) {
	return requestApp('shop/shop_goods_tag/', params);
}

// 地址
export function userCompanyDeliverAddressList(params) {
	return requestApp('api/user_company_deliver_address_list/', params);
}
export function userCompanyDeliverAddressCreate(params) {
	return requestApp('api/user_company_deliver_address_create/', params);
}
export function userCompanyDeliverAddressUpdate(params) {
	return requestApp('api/user_company_deliver_address_update/', params);
}

// 活动
export function mallActivityDetail(params) {
	return requestApp('api/mall_activity_detail/', params);
}

// 优惠券
export function mallCouponList(params) {
	return requestApp('api/mall_coupon_list/', params);
}
export function mallCouponDetail(params) {
	return requestApp('api/mall_coupon_detail/', params);
}
export function mallCouponUserRelationList(params) {
	return requestApp('api/mall_coupon_user_relation_list/', params);
}
export function mallCouponUserRelationDetail(params) {
	return requestApp('api/mall_coupon_user_relation_detail/', params);
}
export function mallGetCoupon(params) {
	return requestApp('api/mall_get_coupon/', params);
}
export function mallGoodsAliveCoupon(params) {
	return requestApp('api/mall_goods_alive_coupon/', params);
}
export function mallCouponListBestByCompany(params) {
	return requestApp('api/mall_coupon_list_best_by_company/', params);
}

// 搜索
export function mallSearch(params) {
	return requestApp('api/mall_search/', params);
}
export function mallSearchTag(params) {
	return requestApp('api/mall_search_tag/', params);
}

// 身份认证
export function mallEntryApply(params) {
	return requestApp('api/mall_entry_apply/', params);
}
export function mallEntryApplyUpdate(params) {
	return requestApp('api/mall_entry_apply_update/', params);
}
export function mallEntryApplyDetail(params) {
	return requestApp('api/mall_entry_apply_detail/', params);
}

// 支付
export function mallPayByCode(params) {
	return requestApp('api/mall_pay_by_code/', params);
}
export function mallPayByJsapiCreate(params) {
	return requestApp('api/mall_pay_by_jsapi_create/', params);
}
export function mallPayByJsapiUpdate(params) {
	return requestApp('api/mall_pay_by_jsapi_update/', params);
}
export function mallPayByCodeUpdate(params) {
	return requestApp('api/mall_pay_by_code_update/', params);
}
export function mallPayByAllinCreate(params) {
	return requestApp('api/mall_pay_by_allin_create/', params);
}
export function mallPayByAllinUpdate(params) {
	return requestApp('api/mall_pay_by_allin_update/', params);
}

export function wxLocation(params) {
	return requestApp('wx/location/', params)
}


export function userAddressList(params) {
	return requestApp('api/user_address_list/', params)
}

export function mallGoodsSpec(params) {
	return requestApp('api/mall_goods_spec/', params)
}

export function mallOrderRefundApply(params) {
	return requestApp('api/mall_order_refund_apply_v2/', params)
}

export function mallOrderRefund(params) {
	return requestApp('api/mall_order_refund/', params, 1)
}

export function mallReturnOrderCompute(params) {
	return requestApp('zr/mall_return_order_compute/', params, 1)
}

export function mallUserValueCardList(params) {
	return requestApp('api/mall_user_value_card_list/', params)
}

export function mallUserValueCardDetail(params) {
	return requestApp('api/mall_user_value_card_detail/', params)
}

export function mallValueCardDetail(params) {
	return requestApp('api/mall_value_card_detail/', params)
}

export function mallUserValueCardLogList(params) {
	return requestApp('api/mall_user_value_card_log_list/', params)
}

export function mallGoodsList(params) {
	return requestApp('api/mall_goods_list/', params)
}

export function mallGoodsDetail(params) {
	return requestApp('api/mall_goods_detail/', params)
}

export function mallServiceOrderCreate(params) {
	return requestApp('api/mall_service_order_create/', params)
}

export function mallCouponListByCompany(params) {
	return requestApp('api/mall_coupon_list_by_company/', params)
}

export function merchantCouponAmountList(params) {
	return requestApp('zr/merchant_coupon_amount_list/', params)
}

export function merchantCouponAmountLogList(params) {
	return requestApp('zr/merchant_coupon_amount_log_list/', params)
}

export function merchantMallFactoryListDetail(params) {
	return requestApp('zr/merchant_mall_factory_list_detail/', params)
}

export function merchantMallFactoryProductList(params) {
	return requestApp('zr/merchant_mall_factory_product_list/', params)
}

// 作物圈
export function cropCirclePlantList(params) {
	return requestApp('api/crop_circle_plant_list/', params)
}
export function cropCircleLinkageListView(params) {
	return requestApp('api/crop_circle_linkage_list_view/', params)
}
export function cropCircleGoodsListView(params) {
	return requestApp('api/crop_circle_goods_list_view/', params)
}

export function dotLogListCreate(params) {
	return requestApp('zr/dot_log_list_create/', params)
}

export function mallDiscountGoodsSearch(params) {
	return requestApp('api/mall_discount_goods_search_v2/', params)
}

export function merchantMemberDayGoodsList(params) {
	return requestApp('api/merchant_member_day_goods_list_v2/', params)
}

export function memberDayDetail(params) {
	return requestApp('api/member_day_detail/', params)
}

export function memberDayList(params) {
	return requestApp('api/member_day_list/', params)
}

export function cartGoodsTotalPricealCculate(params) {
	return requestApp('api/cart_goods_total_price_calculate/', params)
}

export function mallPayByAllinOnlineCreate(params) {
	return requestApp('api/mall_pay_by_allin_online_create/', params, 1)
}

// 扫码富支付接口
export function mallPayByMgCreate(params) {
	return requestApp('api/mall_pay_by_mg_create/', params)
}

export function mallPayByMgCreateApp(params) {
	return requestApp('api/mall_pay_by_mg_create_app/', params)
}

export function mgSaccPayeeInfo(params) {
	return requestApp('mg/mg_sacc_payee_info/', params)
}

export function mgModifySaccPayeeSettle(params) {
	return requestApp('mg/mg_modify_sacc_payee_settle/', params)
}

export function companySettleList(params) {
	return requestApp('api/company_settle_list/', params)
}

export function expressOrderList(params) {
	return requestApp('zr/express_order_list/', params)
}
export function expressCodeList(params) {
	return requestApp('api/express_code_list/', params)
}
export function expressOrderBathDelete(params) {
	return requestApp('api/express_order_bath_delete/', params)
}
export function expressOrderCreate(params) {
	return requestApp('api/express_order_create/', params)
}
export function expressOrderUpdate(params) {
	return requestApp('api/express_order_update/', params)
}
export function userCompanyDeliverAddressJudge(params) {
	return requestApp('api/user_company_deliver_address_judge/', params)
}
export function adminBxtAdList(params) {
	return requestApp('zr/admin_bxt_ad_list/', params)
}
export function salesGoodsManagerList(params) {
	return requestApp('api/sales_goods_manager_list/', params)
}
