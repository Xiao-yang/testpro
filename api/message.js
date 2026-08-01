import {
	api,
	requestApp
} from "./request.js"
import config from "./config.js"
import Vue from 'vue'

const test = Vue.prototype.$test;

/* 消息相关接口 */

/* 获取未处理好友验证条数 */
export function getUntreatedCount() {
	return requestApp('relations/untreated_count');
}

/* 获取未读消息数量 */
export function getUntreatedNotice() {
	return requestApp('notification/index');
}

/* 获取未读消息数量 */
export function getUntreatedMessage() {
	return requestApp('auth/unread_room_msg_count');
}

/* 修改未读消息为已读 */
export function updateNoticeStatus(params) {
	return requestApp('notification/update/unread', params);
}

/* 清除未读 */
export function clearNotice(params) {
	return requestApp('notification/clear_unread', params)
}

/* 获取好友聊天列表 */
export function getChatList() {
	return requestApp('auth/get_grouping');
}

/* 获取对应类别的消息通知 */
export function notificationList(data) {
	return requestApp('notification/query/list', data);
}

/* 获取聊天对话组id */
export function getGroupId(data) {
	return requestApp('auth/chatroom', data, '', 'post' );
}

/* 获取对话组标题 */
export function getGroupName(data) {
	return requestApp('auth/get_group_nickname', data,);
}

/* 获取对话双方头像 */
export function getGroupAvatar(data) {
	return requestApp('auth/get_avatar', data);
}

/* 获取对话历史记录 */
export function getGroupMessage(data) {
	return requestApp('auth/get_room_msg', data, 1);
}

/* 发送消息 */
export function sendMessage(data) {
	return requestApp('auth/post_message', data);
}

/* 更新聊天时间 */
export function updateMessageTime(data) {
	return requestApp('auth/update_user_rocket_time', data);
}

/* 获取聊天组成员 */
export function getGroupUser(data) {
	return requestApp('auth/get_group_user', data, 1);
}

export function getTopChatMsg(data) {
	return requestApp('chat/top/msg', data);
}

export function topChat(data) {
	return requestApp('chat/top/create', data);
}

export function cancleTopChat(data) {
	return requestApp('chat/top/delete', data);
}

/* 添加好友进群聊 */
export function inviteToGroup(data) {
	return requestApp('auth/invite', data);
}

/* 添加好友进群聊 */
export function removeToGroup(data) {
	return requestApp('auth/remove_from_the_room', data);
}

/* 获取物流订单 */
export function getExpressOrder(data) {
	return requestApp('express_order/list_auth', data);
}

/* 获取物流订单 */
export function getRoomUser(data) {
	return requestApp('auth/room_msg', data);
}

/* 存储用户位置信息 */
export function setUserAddress(data) {
	return requestApp('auth/org_location', data);
}
