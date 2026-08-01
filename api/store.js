import {
	api,
	api1,
	requestApp,
} from "./request.js";

import Vue from 'vue';

const test = Vue.prototype.$test;

/* 提交入驻认证 */
export function createStore(data) {
	if (!data.company_name) {
		return Promise.reject('请填写企业名称')
	}
	
	if (!data.industry_code) {
		return Promise.reject('请选择经营行业')
	}
	
	if (!data.province_code || !data.city_code || !data.area_code) {
		return Promise.reject('请选择所在地区')
	}
	
	if (!data.bl_address) {
		return Promise.reject('请输入详细地址')
	}
	
	return api('audit_examine_record/add_audit_examine_record', data);
}

/* 获取店铺信息 */
export function orgDetail(data) {
	return api1('sys_org/org_detail', data);
}
/* 获取店基本铺信息 */
export function orgBaseDetail(data) {
	return api1('sys_org/base_org_info', data);
}
/* 店铺信息是否设置完整的判断(APP) */
export function orgIsComplete(data) {
	return api1('sys_org/org_info/is_complete', data);
}

/* 店铺基本信息详情 */
export function orgInfo(data) {
	return api1('sys_org/org_info/wholesale', data, 2, 'get');
}

/* 修改商家基本信息 */
export function updateOrgInfo(data) {
	return api('sys_org/update_org/v2', data);
}

/* 商家认证申请汇总(APP) */
export function authenticationInfo(data) {
	return api1('authentication_info/apply/summary', data);
}

/* 我的入驻市场/产地 */
export function myMarketList(data) {
	return api('market_charge_org/my_market_list_app', data);
}

/* 精选店铺 */
export function getRecommendStore(data) {
	return api('senior_org/list_app', data);
}

export function getSeniorStore(data) {
	return api('senior_org/nationally_factory', data);
}
 

/* 是否关注 */
export function getFollowState(data) {
	return api1('attention/check', data);
}

// 客户供应列表
export function suppliersCustomer(data) {
	return api1('sale/suppliers_customer/commodity', data);
}

// 客户供应列表
export function getStoreList(data) {
	return api1('sale/flagship_store_list', data);
}

// 物流店铺基本信息
export function expressBaseInfo(data) {
	return api('sys_org/express_base_info', data);
}

// 认证信息模版
export function authTemplate(data) {
	return api('authentication_info/classify', data);
}
// 完善店铺信息
export function perfectOrg(data) {
	return api('sys_org/perfect_org/v2', data);
}
// 完善店铺信息
export function previewOrg(data) {
	return api('sys_org/preview_org', data);
}

// 平台服务费开关
export function remindDetail(data) {
	return api('popup/remind_detail', data);
}

// 获取用户的店铺列表
export function getUserStoreList(data) {
	return api('user_org/relation_list', data);
}

// 更新用户的默认店铺
export function updateDefaultStore(data) {
	return api('sys_user/update_user_default_org', data);
}

// 创建店铺
export function createOrg(data) {
	return api('sys_user/create_user_org', data);
}

// 获取物流模板
export function getLogisticsTemplate(data) {
	return api('org_logistics_temp/info', data);
}

export function getSellerDeliverCount(data) {
	return api1('order_index/seller_deliver_count', data);
}

export function getWorkCount(data) {
	return api1('work_bench/mine_mission_unread_count', data);
}

// 经销商名录列表
export function getDistributorList(data) {
	return api1('distributor/query/list/v2', data);
}

// 特许经营资质认证列表
export function getBusinessQualification(data) {
	return api('business_qualification/apply_list', data);
}
// 经营资质设置下拉框(过滤掉机构申请成功且有效的认证)
export function getBusinessQualificationSelect(data) {
	return api('business_qualification/select_success', data);
}

//商家新增经营资质申请
export function addApply(data) {
	return api('business_qualification/apply_add', data);
}
//经营资质设置详情
export function applyDetail(data) {
	return api('business_qualification/apply_detail', data);
}

//商家经营资质申请更新/重新认证
export function updateApply(data) {
	return api('business_qualification/apply_update', data);
}




