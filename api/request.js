import Vue from 'vue'
import config from "./config.js"
import { logout } from '@/api/user.js'
import {
		mallEntryApplyDetail
	} from "@/api/mall.js"
// import * as Sentry from 'sentry-uniapp'
// 是否网络不可用
function isNetworkError() {
	return new Promise(resolve => {
		uni.getNetworkType({
			success: function(res) {
				resolve(res.networkType === 'none')
			},
			fail: function(err) {
				resolve(false)
			}
		})
	})
}

export function api(url, params, resolveType, type = 'post', ) {
	return new Promise((resolve, reject) => {
		Vue.prototype.$u.http[type](config.apiUrl + url, params).then(res => {
			if (res.data.code === '0') {
				resolve(res.data.data);
			} else {
				// error(res.data)
				reject(res.data);
				// Sentry.captureException(res.data);
			}
		}).catch(err => {
			// Sentry.captureException(err);
			isNetworkError().then(isNone => {
				reject({
					msg: isNone ? '当前无网络，请检查后重试' : '网络请求失败，请检查后重试'
				});
			})
		})
	})
};

export function requestApp(url, params, resolveType, type = 'post') {
	return new Promise((resolve, reject) => {
		const baseInfo = uni.getAppBaseInfo();
		let newParams = {
			...params,
		    VERSION: baseInfo.appVersion
		}
		Vue.prototype.$u.http[type](config.appUrl + url, newParams).then(res => {
			if (Number(res.data.code) >= 0) {
				if (resolveType && resolveType === 1) {
					resolve(res.data)
				} else {
					resolve(res.data.data)
				}
			} else if((Number(res.data.code) === -9) && (url != 'zr/dot_log_list_create/')){
				uni.hideLoading()
				// 未登录
				uni.showModal({
					title: '登录提示',
					content: '请先登录再进行操作',
					confirmText: '去登录',
					success: (res) => {
						if (res.confirm) {
							logout().finally(res =>{
								// 当有手动切换环境时，退出登录需要重启app
								if(uni.getStorageSync('storageConfig')){
									uni.removeStorageSync('storageConfig')
									// #ifdef APP
									 plus.runtime.restart();
									// #endif
									// #ifdef H5
									 location.reload()
									// #endif
								}
								uni.clearStorageSync();
								
								uni.setStorageSync('salesPrint', 2)
								uni.setStorageSync('Operation', ['two'])
								uni.reLaunch({
									url: "/pages/login/phoneLogin"
								})
							})
						}else{
							uni.navigateBack()
						}
					}
				});
			} else if(Number(res.data.code) === -256){
				if(params.purchase) {
					reject(res.data);
					return
				}
				mallEntryApplyDetail().then(res => {
					if(res === '暂无申请记录'){
						uni.showModal({
							title: '提示',
							content: '您暂无进入商城的权限，前往申请',
							confirmText: '下次申请',
							cancelText: '去申请',
							success: (res) => {
								if (res.confirm) {
									uni.navigateBack()
								}else{
									uni.redirectTo({
										url: "/pages/mall/my/apply/index"
									})
								}
							}
						})
					}else{
						uni.redirectTo({
							url: '/pages/mall/my/apply/applying'
						})
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			} else if(Number(res.data.code) === -12){
				// uni.$u.toast('您未取得该权限，请联系老板');
				reject(res.data);
				// uni.showModal({
				// 	title: '提示',
				// 	content: '您未取得该权限，请联系老板',
				// 	confirmText: '确定',
				// 	showCancel: false,
				// 	success: (res) => {
				// 		if (res.confirm) {
				// 			var pages = getCurrentPages();
				// 			if(pages.length > 1){
				// 				uni.navigateBack()
				// 			}
				// 		}
				// 	}
			 //    })
			} else {
				// error(res.data)
				reject(res.data);
				// Sentry.captureException(res.data);
			}
		}).catch(err => {
			// Sentry.captureException(err);
			console.log(err)
			let errText = '网络请求失败，请检查后重试'
			if(err.errMsg === 'request:fail timeout'){
				errText = '网络请求超时' + 'request:fail timeout' + err.config.timeout
			}
			isNetworkError().then(isNone => {
				reject({
					msg: isNone ? '当前无网络，请检查后重试' : errText
				});
			})
		})
	})
};

export function api1(url, params, resolveType, type = 'post', ) {
	return new Promise((resolve, reject) => {
		Vue.prototype.$u.http[type](config.apiUrl1 + url, params).then(res => {
			if (res.data.code >= '0') {
				if(resolveType && resolveType === 1){
					resolve(res.data);
				}else{
					resolve(res.data.data);
				}
			} else {
				// error(res.data)
				reject(res.data);
				// Sentry.captureException(res.data);
			}
		}).catch(err => {
			// Sentry.captureException(err);
			isNetworkError().then(isNone => {
				reject({
					msg: isNone ? '当前无网络，请检查后重试' : '网络请求失败，请检查后重试'
				});
			})
		})
	})
};