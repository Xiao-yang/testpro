import {
	api,
	api1,
	requestApp
} from "./request.js"

import Vue from 'vue'

const test = Vue.prototype.$test;

/* 根据好友类型获取好友 */
export function getFriendList(params) {
	return api1('relations/user/relation_catalog', params)
}
/* 根据好友类型获取好友 */
export function getNoticeFriendList(params) {
	return api1('relations/product/user/relations', params)
}
/* 根据用户类型获取自己通讯录里面的好友APP */
export function getTypeFriendList(params) {
	return api1('relations/user/relations', params)
}

/* 获取好友列表 */
export function getAllFriendList(params) {
	return api1('business_exhibition/relation_list', params)
}
/* 获取好友可编辑信息 */
export function getRelationsInfo(params) {
	return api1('relations/show/relation', params)
}
/* 获取好友可编辑信息 */
export function editRelations(params) {
	return api1('relations/modify/relation', params)
}
/* s搜索用户 */
export function searchUser(params) {
	return api1('sys_user/search/org/phone', params, 1)
}
/* 判断是否为好友关系 */
export function isRelations(params) {
	return api1('relations/judge_relation', params,)
}

/* 删除好友 */
export function deleteFriend(params) {
return api1('relations/delete_friend', params,)
}
/* 删除临时好友 */
export function deleteTempFriend(params) {
return api1('/relations/delete_temp_user', params,)
}
 
/* 获取非好友信息 */
export function getRelations(params) {
	return api1('relations/detail_info', params,1)
}
/* 获取临时好友信息 */
export function getTempUserInfo(params) {
	return api1('relations/user/relation_detail', params,1)
}
// 更行临时用户信息
export function updateTempUser(params) {
	return api1('relations/update_temp_user', params)
}
// 更新用户信息
export function modifyRelation(params) {
	return api1('relations/modify/relation', params)
}

/* 邀请用户 */
export function inviteUser(params) {
	return api1('sys_user/send/sms/invite', params,)
}
/* 获取新的朋友 */
export function getNewFriend(params) {
	return api1('relations/validate_friend', params)
}
/* 接受好友邀请 */
export function acceptFriend(params) {
	return api1('relations/add_each_other', params)
}
/* 发送好友邀请 */
export function addFriend(params) {
	return api1('relations/add_relation', params)
}
/* 添加临时好友 */
export function addTempUser(params) {
	if (!params.name) {
		return Promise.reject({
			code: '10001',
			msg: '请填写好友名称'
		})
	}
	
	if (!Vue.prototype.$test.mobile(params.phone)) {
		return Promise.reject({
			code: '10001',
			msg: '请填写正确的手机号'
		})
	}
	
	return api1('relations/add_temp_user', params)
}

/* 聊天组添加成员的列表 */
export function getAddFriendList(params) {
	return api1('auth/get_staff_logistics', params)
}


/* 我的供应商列表 */
export function getSuppliersList(params) {
	return api1('sale/suppliers/info', params)
}

/* 解绑微信 */
export function inviteBuild(params) {
	return api1('relations/build/relation',params)
}

// 赠送平台好友会员选择好友列表
export function relationList(params) {
	return api('member_permission/relation_list',params)
}

// 创建未使用的会员赠送记录
export function creatGiveRecord(params) {
	return api('member_permission/create_member_give_record',params)
}

// 发送赠与会员聊天文本
export function sendPermissionRecord(params) {
	return api1('auth/send_permission_record',params)
}

//默认添加对方为客户
export function addCustomerRelation(params) {
	return api1('relations/add_customer_relation',params)
}

// 内部员工列表
export function getInternalStaffList(params) {
	return api1('user_org_relation/list',params)
}

export function getLatelytExpress(params) {
	return api1('express_order/lately',params)
}

//获取平台全部好友
export function getAllRelation(params) {
	return api1('relations/relation_list',params)
}

 
