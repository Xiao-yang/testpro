import {
	api,
	requestApp
} from "./request.js"

import Vue from 'vue'

const test = Vue.prototype.$test;

/* 其他接口 */

/* 获取版本 */
export function getVersion(params) {
	return requestApp('version/get_version', params)
}

/* 获取积分账户 */
export function getOrgIntegral(params) {
	return requestApp('org_integral_api/v2',params)
}

/* 获取积分账户明细 */
export function getOrgIntegralDetail(params) {
	return requestApp('org_integral_api/list_integral/v2', params)
}

//推广码
export function getExtensionList(params) {
	return api('advert_extension_code/list_extension_code', params)
}

//推广码获取号码
export function getExtensionPhone(params) {
	return api('advert_extension_code/extension_code_operation_user', params)
}

export function getOperationCode(params) {
	return api('operation/get_operation_code', params)
}

export function inviteRecord(params) {
	return api('invite/user/record', params)
}

// 获取商品公告信息
export function getPublicDetail(params) {
	return api('commodity_public_information/detail', params)
}

// t提交反馈
export function uploadOpinion(params) {
	return requestApp('upload/opinion', params)
}

// t提交反馈
export function getIosStoreUrl() {
	return api('version/get_ios_url')
}
// 数据统计
export function purchaseSalesConsignmentSummary(params) {
	return requestApp('statistics/purchase_sales_consignment_summary', params)
}
//应收/应付汇总
export function payableReceivableSummary(params) {
	return api('finance_center/balance/payable_receivable_summary', params)
}

// 对账应收/应付总金额
export function checkAccountSummary(params) {
	return api('check_account/summary', params)
}

//获取各好友类型下的数量汇总
export function relationsFriNum(params) {
	return requestApp('relations/fri_num', params)
}
//获取代销单状态对应数量
export function getOrderCount(params) {
	return api('shopping_orders/order_count', params)
}

// 经营建议列表
export function adviseList(params) {
	return api('article/government_announced_list_app', params)
}

// 经营建议详情
export function adviseDetail(params) {
	return api('article/government_announced_detail_app', params)
}

// 获取机构企业认证状态, 会员状态, 商品上传状态(开店引导)
export function storeStatus(params) {
	return api('sys_org/store_status', params)
}
//采购页面的推荐供应商
export function getRecommendOrg(params) {
	return requestApp('sale/recommend_org', params)
}

//经营分析商品列表
export function getStatisticsTopProduct(params) {
	return requestApp('statistics/top_product', params)
}
//经营分析商品列表
export function getStatisticsInfo(params) {
	return requestApp('statistics/info', params)
}

//获取供应商商品
export function getSaleSuppliersCustomer(params) {
	return requestApp('sale/suppliers_customer/commodity', params)
}

export function getSaleSuppliersProductList(params) {
	return requestApp('product_info/supplier/commodity_list', params)
}

export function experienceLogin(params) {
	return requestApp('start/experience', params)
}

//获取供应列表
export function getSupplyList(params) {
	return api('supply_information/list_app', params)
}
//供应详情
export function getSupplyDetail(params) {
	return api('supply_information/detail', params)
}
//编辑供应
export function editSupply(params) {
	return api('supply_information/edit', params)
}
//发布供应
export function addSupply(params) {
	return api('supply_information/add', params)
}
//获取单位
export function getSupplyCycle(params) {
	return api('supply_information/supply_cycle', params)
}
//获取规格
export function getSupplyUnit(params) {
	return api('supply_information/supply_unit', params)
}


//发布收购
export function addAcquisition(params) {
	return api('acquisition_information/add', params)
}
//编辑求购
export function editAcquisition(params) {
	return api('acquisition_information/edit', params)
}
//获取求购列表
export function getAcquisition(params) {
	return api('acquisition_information/list_app', params)
}
//求购详情
export function getAcquisitionDetail(params) {
	return api('acquisition_information/detail', params)
}
//获取单位
export function getAcquisitionCycle(params) {
	return api('acquisition_information/acquisition_cycle', params)
}
//获取规格
export function getAcquisitionUnit(params) {
	return api('acquisition_information/acquisition_unit', params)
}
//创建收购订单
export function createAcquisitionOrder(params) {
	return api('purchase_supply_order/add', params)
}
//获取发布价格
export function getPrice(params) {
	return api('purchase_supply_settings/get_price', params)
}

//根据分类获取对应价格
export function getArticlesPrice(params) {
	return api('propaganda_articles/price', params)
}
//获取推广文案信息
export function getArticlesInfo(params) {
	return api('propaganda_articles/info', params)
}

//申请成为代理商
export function applyDistributor(params) {
	return api('channel_business/distributor_apply_add', params)
}

// 后台设置的弹窗
export function getPopup(params) {
	return api('popup/location', params)
}

// 校验用户是否注册
export function checkMobile(params) {
	return requestApp('check/mobile', params)
}

// 上传机器码
export function uploadMachineCode(params) {
	return api('statistics/add_app_uv', params)
}

// 申请成为区域运营商
export function applyMarketManage(params) {
	return api('market_manage_supply/add', params)
}

/* 优惠券列表(买家) */
// export function getProfitCouponList(params) {
// 	return requestApp('profit_coupon/list', params)
// }
export function getProfitCouponList(params) {
	return requestApp('profit_coupon/list/v2', params)
}
// 点击展开获取更多优惠券
export function getProfitCouponMoreList(params) {
	return requestApp('profit_coupon/list_by_org', params)
}

// 优惠劵详情
export function getProfitCouponDetail(params) {
	return requestApp('profit_coupon/info', params)
}

export function getProfitCouponDetailInfo(params) {
	return requestApp('profit_coupon/coupon_detail', params)
}

// 根据机构优惠券获取能够购买的商品列表
export function getCouponGoods(params) {
	return requestApp('profit_coupon/org_coupon_product_list', params)
}

// 搜索优惠劵详情
export function searchProfitCouponDetail(params) {
	return requestApp('profit_coupon/coupon_detail_by_search', params)
}

// 核销优惠劵
export function writeOffProfitCoupon(params) {
	return requestApp('profit_coupon/write_off/operation', params)
}

// 区域申请省市区
export function getAreaList(params) {
	return api('origin_place_market/area_list_by_operator', params)
}

// 通过区/县编号获取对应编号下的所有区域
export function getClassList(params) {
	return api('origin_place_market/list_by_area', params)
}

export function getBossMobile(params) {
	return api('sys_org/get_boss_mobile', params)
}

export function addApply(params) {
	return api('origin_place_market/apply_add', params)
}

export function getWsmerchantDetail(params) {
	return api('origin_place_market/wsmerchant_detail', params)
}

export function getApplyList(params) {
	return api('origin_place_market/apply_list', params)
}

export function getApplyDetail(params) {
	return api('origin_place_market/apply_detail', params)
}


export function addPayVoucher(params) {
	return api('origin_place_market/add_pay_voucher', params)
}

export function updatePayVoucher(params) {
	return api('origin_place_market/update_pay_voucher', params)
}

//注销账号
export function cancellationUser(params) {
	return requestApp('cancellation_user', params)
}

//
export function getSurveyDesc(params) {
	return api('survey/survey_desc', params)
}
//获取店铺列表
export function getshopList(params) {
	return api('survey/shop_list', params)
}
//获取问卷选项建议
export function getSurveySuggest(params) {
	return api('survey/survey_suggest', params)
}

//提交门店问卷
export function submitSurvey(params) {
	return api('survey/survey_submit', params)
}
//问卷记录
export function getSurveyList(params) {
	return api('survey/survey_result_search', params,)
}
export function exportSurveyList(params) {
	return api('survey/survey_result_search', params, '' , 'get')
}

//问卷详情
export function getSurveyDetail(params) {
	return api('survey/survey_detail_info', params)
}













 


