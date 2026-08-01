import {
	getOrderStatus,
} from "@/api/private_order.js"

import {
	groupUserDetail
} from '@/api/activity.js'
import Vue from 'vue'

function getOrderType(order_code) {
	//获取订单类型
	const order_type = {
		'BO': '0',
		'SO': '1',
		'AO': '2',
		'GO': '3',
		'O': '4',
		'TO': '5',
		'NO': '6',
		'LO': '6',
		'FDO': '6',
		'FRO': '6',
		'FGO': '6',
		'SPO': '0',
		'DO': '7',
		'CO': '8' //代销单
	};

	for (var i in order_type) {
		if (order_type.hasOwnProperty(i) && order_code.indexOf(i) == 0) {
			return order_type[i];
		}
	}
}

export function toOrderDetail(order_code) {
	return new Promise((resolve, reject) => {
		const order_type = getOrderType(order_code);

		getOrderStatus({
			order_code
		}).then(data => {
			if (data.order_status == '5') {
				//订单已被取消
				Vue.prototype.$Router.push({
					path: '/pages/order/bxtOrderDetailPaid',
					query: {
						order_code: order_code,
					}
				})
				// Vue.prototype.$Router.push({
				// 	path: '/pages/webview/webview',
				// 	query: {
				// 		src: '/business_opportunity/order_cancel_detail',
				// 		p: 'order_code=' + order_code
				// 	}
				// })
				resolve()
				return
			}

			switch (order_type) {
				case '0':
					publicOrderHandler(data, order_code);
					break;
				case '1':
					strongOrderHandler(data, order_code);
					break;
				case '2':
					preSaleOrderHandler(data, order_code);
					break;
				case '3':
					groupOrderHandler(order_code);
					break;
				case '4':
					privateOrderHandler(data, order_code);
					break;
				case '5':
					surplusOrderHandler(data, order_code);
					break;
				case '6':
					activityPromotion(data, order_code);
					break;
				case '7':
					//宝乡通订单
					Vue.prototype.$Router.push({
						path: '/pages/order/bxtOrderDetailPaid',
						query: {
							order_code: order_code,
						}
					})
					// location.href = '/business_opportunity/order_detail_paid?order_code=' + order_code;
					break;
				case '8': //代销单
					Vue.prototype.$Router.push({
						path: '/pages/purchase/proxyOrder/proxyOrderDetail',
						query: {
							order_code: order_code,
						}
					})
					// Vue.prototype.$Router.push({
					// 	path: '/pages/webview/webview',
					// 	query: {
					// 		src: '/shopping_orders/detail_html',
					// 		p: 'order_code=' + order_code
					// 	}
					// })
					break;
			}

			resolve()
		}).catch(err => {
			reject(err)
		})
	})
}

function activityPromotion(data, order_code) {
	// 促销活动
	//  pay_status 
	//  "0": "未支付",
	//  "1": "部分支付",
	//  "2": "已支付",
	//  "3": "已退款"
	if (data.pay_status === '0') {
		//待支付
		Vue.prototype.$Router.push({
			path: '/pages/webview/webview',
			query: {
				src: '/sales_promotion/summary_order_to_be_pay',
				p: 'order_code=' + order_code
			}
		})
		// location.href = "/sales_promotion/summary_order_to_be_pay?order_code=" + order_code;
	} else {
		// Vue.prototype.$Router.push({
		// 	path: '/pages/webview/webview',
		// 	query: {
		// 		src: '/business_opportunity/order_detail_paid',
		// 		p: `order_code=${order_code}`
		// 	}
		// })
		Vue.prototype.$Router.push({
			path: '/pages/order/bxtOrderDetailPaid',
			query: {
				order_code: order_code,
			}
		})

		// location.href = "/business_opportunity/order_detail_paid?order_code=" + order_code;
	}
}

function surplusOrderHandler(data, order_code) {
	// 尾货处理
	if (['0', '6', '7'].indexOf(data.order_status) > -1) {
		// 未下单
		Vue.prototype.$Router.push({
			path: '/pages/webview/webview',
			query: {
				src: '/surplus_order_html/pay_order',
				p: 'order_code=' + order_code
			}
		})
		// location.href = '/surplus_order_html/pay_order?order_code=' + order_code;
	} else {
		// 已支付
		// Vue.prototype.$Router.push({
		// 	path: '/pages/webview/webview',
		// 	query: {
		// 		src: '/business_opportunity/order_detail_paid',
		// 		p: `order_code=${order_code}`
		// 	}
		// })
		Vue.prototype.$Router.push({
			path: '/pages/order/bxtOrderDetailPaid',
			query: {
				order_code: order_code,
			}
		})
		// location.href = '/business_opportunity/order_detail_paid?order_code=' + order_code;
	}
}

// 拼团单
function groupOrderHandler(order_code) {
	//根据订单号获取拼团信息
	console.error('拼团')
	Vue.prototype.$loading()
	groupUserDetail({
		order_code
	}).then(data => {
		if (!data.group_code) {
			Vue.prototype.$Router.push({
				path: '/pages/order/bxtOrderDetailUnpaid',
				query: {
					order_code: order_code,
				}
			})
			// Vue.prototype.$Router.push({
			// 	path: '/pages/webview/webview',
			// 	query: {
			// 		src: '/business_opportunity/order_detail_unpaid',
			// 		p: 'order_code=' + order_code
			// 	}
			// })
			// location.href = "/business_opportunity/order_detail_unpaid?order_code=" + order_code;
		} else {
			// Vue.prototype.$Router.push({
			// 	path: '/pages/webview/webview',
			// 	query: {
			// 		src: '/business_opportunity/order_detail_paid',
			// 		p: 'order_code=' + order_code
			// 	}
			// })
			Vue.prototype.$Router.push({
				path: '/pages/order/bxtOrderDetailPaid',
				query: {
					order_code: order_code,
				}
			})
			// location.href = "/business_opportunity/order_detail_paid?order_code=" + order_code;
		}
		Vue.prototype.$loading(false)
	}).catch(error => {
		console.log(error);
		Vue.prototype.$loading(false)
		Vue.prototype.$toast('获取拼团信息失败')
	});
}

function privateOrderHandler(msg, order_code) {
	//私域订单处理
	const order_status = msg.order_status;

	if (order_status == "2" || order_status == "3" || order_status == '4') {
		Vue.prototype.$Router.push({
			path: '/pages/order/buyer/purchaseOrderDetail',
			query: {
				order_code: order_code,
			}
		})
		// location.href = '/order_index/detail/app?order_code=' + order_code;
	} else if (order_status == "0" || order_status == "1") {
		Vue.prototype.$Router.push({
			path: '/pages/order/updatePurchaseOrder',
			query: {
				order_code: order_code,
			}
		})
		// location.href = "/order_index/inquiry/edit?user_code=" + user_code + "&order_code=" + order_code;
	}
}

function preSaleOrderHandler(msg, order_code) {
	//预售订单处理
	//  pay_status 
	//  "0": "未支付",
	//  "1": "部分支付",
	//  "2": "已支付",
	//  "3": "已退款"
	if (['6', '7'].indexOf(msg.order_status) > -1 || (msg.order_status === '0' && msg.pay_status === '0')) {
		// 未下单
		Vue.prototype.$Router.push({
			path: '/pages/webview/webview',
			query: {
				src: '/advance_order/seller_create_order',
				p: `order_code=${order_code}`
			}
		})
		// location.href = '/advance_order/seller_create_order?order_code=' + order_code;
	} else {
		// 已支付
		// Vue.prototype.$Router.push({
		// 	path: '/pages/webview/webview',
		// 	query: {
		// 		src: '/business_opportunity/order_detail_paid',
		// 		p: `order_code=${order_code}`
		// 	}
		// })
		Vue.prototype.$Router.push({
			path: '/pages/order/bxtOrderDetailPaid',
			query: {
				order_code: order_code,
			}
		})
		// location.href = '/business_opportunity/order_detail_paid?order_code=' + order_code;
	}
}

function publicOrderHandler(msg, order_code) {
	//公开价订单处理
	if (msg.pay_status == '0') {
		//待支付

		Vue.prototype.$Router.push({
			path: '/pages/order/bxtOrderDetailUnpaid',
			query: {
				order_code: order_code,
			}
		})
		// location.href = "/business_opportunity/order_detail_unpaid?order_code=" + order_code;
	} else {
		Vue.prototype.$Router.push({
			path: '/pages/order/bxtOrderDetailPaid',
			query: {
				order_code: order_code,
			}
		})
		// location.href = "/business_opportunity/order_detail_paid?order_code=" + order_code;
	}
}

function strongOrderHandler(msg, order_code) {
	// const order_code = this.order_code;
	if (msg.order_status == '6' || msg.order_status == '7' || msg.order_status == '0') {
		// 未下单
		Vue.prototype.$Router.push({
			path: '/pages/webview/webview',
			query: {
				src: '/storage_order_html/seller_create_order',
				p: 'order_code=' + order_code
			}
		})
		// location.href = '/storage_order_html/seller_create_order?order_code=' + order_code;
	} else {
		// 已支付
		// Vue.prototype.$Router.push({
		// 	path: '/pages/webview/webview',
		// 	query: {
		// 		src: '/business_opportunity/order_detail_paid',
		// 		p: 'order_code=' + order_code
		// 	}
		// })
		Vue.prototype.$Router.push({
			path: '/pages/order/bxtOrderDetailPaid',
			query: {
				order_code: order_code,
			}
		})
		// ?order_code=SO163937724558232180453
		// location.href = '/business_opportunity/order_detail_paid?order_code=' + order_code;
	}
}

// 判断是否是私域订单
export const decideIsPrivateOrder = str => {
	if (typeof str !== 'string') {
		throw new Error('This parameter is not a string')
	}
	return !!str.startsWith('O')
}

export default {
	toOrderDetail,
	decideIsPrivateOrder
}
