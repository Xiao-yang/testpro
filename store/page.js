/* 页面跳转临时传参 */
import {
	getUntreatedNotice,
	getUntreatedMessage
} from '@/api/message.js'

export default {
	namespaced: true,
	state: {
		bindWechatInfo: null, // 绑定微信传参
		supplier: null, // 当前选中的采购商
		socketMessageList: [], // 实时收到聊天消息
		inquiryProduct: null, // 采购下单商品
		contractProduct: null, // 合同下单商品
		inquiryOtherProduct: null, // 合同下单后的采购下单商品
		homeTabActive: 0, // 首页tab下标
		chatListAndCount: { // 消息列表和未读数量
			count: null, // 接口获取的对象
			unreadChat: 0, // 未读的聊天数
			isInit: false
		},
		activeDialog: [],
		closeExpressDialog: 0
	},
	mutations: {
		setBindWechatInfo(state, info) {
			state.bindWechatInfo = info;
		},
		setSupplier(state, info) {
			state.supplier = info
		},
		setSocketMessage(state, info) {
			// state.socketMessageList = [];
			state.socketMessageList = [info]
			// state.socketMessageList.push(info)
		},
		clearSocketMessage(state) {
			state.socketMessageList = [];
		},
		setHomeTabActive(state, index) {
			state.homeTabActive = index;
		},
		setInquiryProduct(state, info) {
			state.inquiryProduct = info;
		},
		clearInquiryProduct(state) {
			state.inquiryProduct = null;
		},
		setContractProduct(state, info) {
			state.contractProduct = info;
		},
		clearContractProduct(state) {
			state.contractProduct = null;
		},
		setInquiryOtherProduct(state, info) {
			console.error('state.inquiryOtherProduct',info)
			state.inquiryOtherProduct = info;
		},
		clearInquiryOtherProduct(state) {
			state.inquiryOtherProduct = null;
		},
		setActiveDialog(state, info) {
			state.activeDialog = info;
		},
		watchExpressDialog(state) {
			state.closeExpressDialog++
		},
		destroy(state) {
			state.bindWechatInfo = null;
			state.supplier = null;
			state.socketMessageList = [];
			state.inquiryProduct = null;
			state.inquiryOtherProduct = null;
			state.contractProduct = null;
			state.homeTabActive = 0;
			state.chatListAndCount.count = null
			state.chatListAndCount.isInit = false
			state.chatListAndCount.unreadChat = 0
			state.activeDialog = []
		}
	},
	getters: {
		messageCount(state) {
			const unreadChat = state.chatListAndCount.unreadChat
			const count = state.chatListAndCount.count || {}
			return unreadChat + count[4] + count[9] + count[2] + count[3]
		}
	},
	actions: {
		getMessageCount({state},isReset) {
			return new Promise((resolve,reject) => {
				if (isReset || !state.chatListAndCount.isInit) {
					getUntreatedNotice().then(res => {
						state.chatListAndCount.count = res

						let unreadChat = 0
						getUntreatedMessage().then((data) => {
							state.chatListAndCount.unreadChat = data
							state.chatListAndCount.isInit = true
							
							resolve(state.chatListAndCount)
						}).catch(err => {
							reject(err)
						})
					}).catch(err => {
						reject(err)
					})
				} else {
					resolve(state.chatListAndCount)
				}
			})
		}
	}
}
