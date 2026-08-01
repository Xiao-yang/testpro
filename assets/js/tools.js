export const setVagueMobile = mobile => {
	let reg = /^(\d{3})\d*(\d{3})$/;
	return mobile.replace(reg, '$1*****$2');
}
import {
	checkPaymentPassword,
	hasMerchantWallet
} from '@/api/account.js'

// 设置cookie
export function setCookie(name, value, time) {
	let exp = new Date();
	let strsec = getsec(time);
	exp.setTime(exp.getTime() + strsec * 1);

	let cookie = name + "=" + escape(value) + ";path=/;expires=" + exp.toGMTString();

	// #ifdef H5
	document.cookie = cookie;
	// #endif

	// #ifdef APP-PLUS
	plus.navigator.setCookie(config.appUrl, cookie);
	plus.navigator.setCookie(config.apiUrl, cookie);
	// #endif
}

// 删除cookie
export function removeCookie(name) {
	let exp = new Date();
	exp.setTime(exp.getTime() - 1);
	let cookie = name + "=null" + ";path=/;expires=" + exp.toGMTString();

	// #ifdef H5
	document.cookie = cookie
	// #endif

	// #ifdef APP-PLUS
	plus.navigator.setCookie(this.$config.appUrl, cookie);
	plus.navigator.setCookie(this.$config.apiUrl, cookie);
	// #endif
}

function getsec(str) {
	if (/^[0-9]*$/.test(str)) {
		return str * 24 * 60 * 60 * 1000;
	} else if (/^[0-9]*[s|h|d]$/.test(str)) {
		var str1 = str.slice(0, -1);
		var str2 = str.substr(-1);
		if (str2 == "s") {
			return str1 * 1000;
		} else if (str2 == "h") {
			return str1 * 60 * 60 * 1000;
		} else if (str2 == "d") {
			return str1 * 24 * 60 * 60 * 1000;
		}
		console.error("设置cookie的时间格式不正确, 系统将返回默认的时间：1h");
		return 60 * 60 * 1000;
	} else {
		console.error("设置cookie的时间格式不正确，系统将返回默认的时间：1h");
		return 60 * 60 * 1000;
	}
}
// 这里面的工具方法为常用工具方法
const install = (Vue, vm) => {
	Vue.prototype.$idCard = Vue.prototype.$u.test.idCard;
	Vue.prototype.$debounce = Vue.prototype.$u.debounce;
	Vue.prototype.$mobile = Vue.prototype.$u.test.mobile;
	Vue.prototype.$queryParams = Vue.prototype.$u.queryParams;
	Vue.prototype.$setCookie = setCookie;
	Vue.prototype.$removeCookie = removeCookie;

	// 返回上一个页面
	Vue.prototype.$toBack = function(delta = 1) {
		uni.navigateBack({
			delta
		})
	}

	// 弹出提示
	Vue.prototype.$toast = function(title = "", icon = 'none', duration = 2000) {
		uni.showToast({
			title,
			icon,
			duration
		})
	}

	Vue.prototype.$loading = function(flag = true, title = '请求中...') {
		if (flag) {
			uni.showLoading({
				title
			})
		} else {
			uni.hideLoading()
		}
	}

	// 判断是否已登录，如未登录，则进入登录页
	Vue.prototype.checkAuth = function(callback, routePath) {
		const isLogin = uni.getStorageSync('auth_token') ? true : false

		if (!isLogin) {
			if (routePath) {
				return uni.navigateTo({
					url: '/pages/login/wxLogin?routePath=' + routePath
				})
			} else {
				return uni.navigateTo({
					url: '/pages/login/wxLogin'
				})
			}
		}

		callback && callback()
	}

	// Vue.prototype.$page = url => {
	// 	uni.navigateTo({
	// 		url: `/pages/${url}`
	// 	})
	// }

	/* 复制文字到粘贴板 */
	Vue.prototype.$copyText = (text, nowShowToast) => {
		console.log(text, nowShowToast, '复制');
		return new Promise((resolve, reject) => {
			uni.setClipboardData({
				data: text,
				showToast: nowShowToast ? true : false,
				success: function() {
					resolve();
				},
				fail: function() {
					reject();
				}
			})
		})
	}

	// 拨打电话
	Vue.prototype.$call = function(phone) {
		if (!Vue.prototype.$u.test.mobile(phone)) {
			Vue.prototype.$toast('号码格式不正确', 'error')
			return;
		}
		uni.makePhoneCall({
			phoneNumber: phone
		})
	};
	Vue.prototype.$safeAreaBottom = () => {
		let info = uni.getSystemInfoSync()
		console.log(info)
		return info.safeAreaInsets.bottom 
		
	}
	Vue.prototype.$loginExperience = function() {
		if(!uni.getStorageSync('auth_token')){
			uni.navigateTo({
				url: "/pages/login/phoneLogin"
			})
			return false
		}else{
			return true
		}
	}
	Vue.prototype.$modal = function(content, title, type, cancelText, confirmText, cancelColor, confirmColor) {
		if (content.constructor == Object) {
			return Vue.prototype.$store.dispatch("ui/showModal", content)
		} else {
			return Vue.prototype.$store.dispatch("ui/showModal", {
				content,
				title,
				cancelText,
				confirmText,
				type,
				confirmColor,
				cancelColor
			})
		}
	};
}

export default install
