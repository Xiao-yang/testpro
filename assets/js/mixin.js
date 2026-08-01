const install = Vue => {
	Vue.mixin({
		data() {
			return {
				isLogin: false,
				isEmployee: false,
				isPDA: false,
				pdaList: [
					'I6310', 'I6310T', 'I8310T', 'HS600', 'HS610', // 优博讯
					'T1 PRO', 'T1PRO', 'T1P', 'T1P-1', 'T3', 'T5', // 盈达
					'CRUISE2 5G', 'CRUISE2 5GC', 'CRUISE2 5G-C', 'CRUISE2 5G-A', // 东集
					'CT58', 'SQ58', 'CT58S', 'IPHONE'// 其他测试
				],
				platform: 'android'
			}
		},
		onLoad(){
			let facilityInfo = uni.getDeviceInfo()
			console.log('型号', facilityInfo.deviceModel);
			uni.setStorageSync('phone_model', facilityInfo.deviceModel.toUpperCase())
			this.isPDA = this.pdaList.includes(facilityInfo.deviceModel.toUpperCase())
			this.platform = facilityInfo.platform
			uni.setStorageSync('isPDA', this.isPDA)
		},
		onShow() {
			this.isLogin = uni.getStorageSync('auth_token') ? true : false,
				this.isEmployee = uni.getStorageSync('isEmployee') ? uni.getStorageSync('isEmployee') :
				false
		},
		methods: {
			// 页面权限校验
			pageSkipCheck(pageId, isLoading, pageUrl, data) {
				let Data = data ? data : ''
				if (isLoading) {
					uni.hideLoading()
					uni.showLoading({
						title: '加载中'
					});
				}
				if (uni.getStorageSync('PermissionModuleList')) {
					let data = uni.getStorageSync('PermissionModuleList').find(item => Number(item.id) ===
						pageId)
					if (data.allow) {
						uni.navigateTo({
							url: pageUrl + Data
						})
					} else {
						uni.$u.toast('暂无此权限');
					}
				} else {
					uni.navigateTo({
						url: pageUrl + Data
					})
				}
			},
			// 按钮权限校验
			btnSkipCheck(permissionName, isLoading, type, pageUrl, data) {
				let Data = data ? data : ''
				if (isLoading) {
					uni.showLoading({
						title: '加载中'
					});
				}
				if (uni.getStorageSync('PermissionList')) {
					let Index = uni.getStorageSync('PermissionList').findIndex(item => item
						.permission_name === permissionName)
					if (Index !== -1) {
						if (type === 'btn') {
							return false
						} else if (type === 'page') {
							uni.navigateTo({
								url: pageUrl + Data
							})
						}
					} else {
						uni.$u.toast('暂无此权限');
						if (type === 'btn') {
							return true
						}
					}
				} else {
					if (type === 'btn') {
						return true
					} else if (type === 'page') {
						uni.navigateTo({
							url: pageUrl + Data
						})
					}
				}
			},
			$goBack() {
				uni.navigateBack()
			},
			formats(dat, type) {
				//获取年月日，时间
				var year = dat.getFullYear();
				var mon = (dat.getMonth() + 1) < 10 ? "0" + (dat.getMonth() + 1) : dat.getMonth() + 1;
				var data = dat.getDate() < 10 ? "0" + (dat.getDate()) : dat.getDate();
				var hour = dat.getHours() < 10 ? "0" + (dat.getHours()) : dat.getHours();
				var min = dat.getMinutes() < 10 ? "0" + (dat.getMinutes()) : dat.getMinutes();
				var seon = dat.getSeconds() < 10 ? "0" + (dat.getSeconds()) : dat.getSeconds();
				if (type) {
					var newDate = year + "-" + mon + "-" + data + ' ' + hour + ":" + min + ":" + seon;
				} else {
					var newDate = year + "-" + mon + "-" + data;
				}
				return newDate;
			},
			getTime(time) {
				let date = new Date(time)
				let Y = date.getFullYear() + '-'
				let M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-'
				let D = (date.getDate() < 10 ? '0' + date.getDate() : date.getDate()) + ' '
				let h = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours()) + ':'
				let m = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':'
				let s = (date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds())
				return Y + M + D
			},
			getTimes(time) {
				let date = new Date(time)
				let Y = date.getFullYear() + '-'
				let M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-'
				let D = (date.getDate() < 10 ? '0' + date.getDate() : date.getDate())
				let h = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours()) + ':'
				let m = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':'
				let s = (date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds())
				return Y + M + D
			},
			getOrderTime(time) {
				let date = new Date(time)
				let Y = date.getFullYear() + '-'
				let M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-'
				let D = (date.getDate() < 10 ? '0' + date.getDate() : date.getDate())
				let h = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours()) + ':'
				let m = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes())
				return Y + M + D + ' ' + h + m
			},
			timeSlotChange(val) {
				let startTime = ''
				let endTime = ''
				let now = new Date(); //当前日期 
				var nowDayOfWeek = now.getDay(); //今天本周的第几天
				var nowDay = now.getDate(); //当前日
				let nowMonth = now.getMonth(); //当前月 
				let nowYear = now.getFullYear(); //当前年 
				let jd = Math.ceil((nowMonth + 1) / 3);
				if (val === '本周') {
					startTime = new Date(nowYear, nowMonth, nowDay - nowDayOfWeek)
					endTime = new Date(nowYear, nowMonth, nowDay + (6 - nowDayOfWeek))
				} else if (val === '本月') {
					startTime = new Date(nowYear, nowMonth, 1)
					endTime = new Date(nowYear, nowMonth + 1, 0)
				} else if (val === '上月') {
					startTime = new Date(nowYear, nowMonth - 1, 1)
					endTime = new Date(nowYear, nowMonth, 0)
				} else if (val === '本季度') {
					startTime = new Date(nowYear, (jd - 1) * 3, 1)
					endTime = new Date(nowYear, jd * 3, 0)
				} else if (val === '本年') {
					startTime = new Date(nowYear, 0, 1)
					endTime = new Date(nowYear, 11, 31)
				}
				return this.getTime(startTime) + this.getTime(endTime)
			},
			unique(arr, attr) {
				const res = new Map();
				return arr.filter((item) => {
					var attrItem = item[attr]
					return !res.has(attrItem) && res.set(attrItem, 1)
				})
			},
			// 处理图片路径
			handleImgUrl(url) {
				if (!url) return url
				let newUrl = ''
				if (url.indexOf('https://static.suzi.com.cn') !== -1) {
					if (url.indexOf('?x-image-process=style/gnsl') !== -1) {
						newUrl = url
					} else {
						newUrl = url + '?x-image-process=style/gnsl'
					}
				} else {
					newUrl = url
				}
				return newUrl
			},
			// 处理图片路径
			handleDetailImgUrl(url) {
				if (!url) return url
				let newUrl = ''
				if (url.indexOf('https://static.suzi.com.cn') !== -1) {
					if (url.indexOf('?x-image-process=style/gnsl8') !== -1) {
						newUrl = url
					} else {
						newUrl = url + '?x-image-process=style/gnsl8'
					}
				} else {
					newUrl = url
				}
				return newUrl
			},
			// 身份证号码正则校验
			validateIDCard(id) {
				if (!id) return false;

				// 18位身份证正则
				const reg18 = /^[1-9]\d{5}(19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/;
				// 15位身份证正则
				const reg15 = /^[1-9]\d{5}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}$/;

				if (id.length === 18) {
					if (!reg18.test(id)) return false;

					// 校验码验证
					const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
					const checkCodes = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];
					let sum = 0;

					for (let i = 0; i < 17; i++) {
						sum += parseInt(id.charAt(i)) * weights[i];
					}

					const checkCode = checkCodes[sum % 11];
					return checkCode === id.charAt(17).toUpperCase();
				} else if (id.length === 15) {
					if (!reg15.test(id)) return false;

					// 15位身份证没有校验码，只做格式校验
					return true;
				}

				return false;
			},
			// 营业执照校验
			validateBusinessLicense(code) {
			  if (!code || code.length !== 18) return false;
			  
			  const reg = /^[0-9A-HJ-NPQRTUWXY]{2}\d{6}[0-9A-HJ-NPQRTUWXY]{10}$/;
			  if (!reg.test(code)) return false;
			  
			  // 校验码计算
			  const weights = [1, 3, 9, 27, 19, 26, 16, 17, 20, 29, 25, 13, 8, 24, 10, 30, 28];
			  const str = '0123456789ABCDEFGHJKLMNPQRTUWXY';
			  let sum = 0;
			  
			  for (let i = 0; i < 17; i++) {
			    const c = code.charAt(i);
			    const index = str.indexOf(c);
			    sum += index * weights[i];
			  }
			  
			  const checkCodeIndex = (31 - (sum % 31)) % 31;
			  const checkCode = str.charAt(checkCodeIndex);
			  
			  return checkCode === code.charAt(17);
			},
			// 身份证号及营业执照混合校验
			validateIdandBusinessLicense(code){
				return this.validateIDCard(code) || this.validateBusinessLicense(code);
			},
			// 手机号校验
			validateMobilePhone(phone) {
				// 最新手机号段正则（2023年更新）
				const reg = /^(?:(?:\+|00)86)?1(?:3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/;
				return reg.test(phone);
			},
			// 固话校验
			validateFixedPhone(tel) {
			  // 修正后的正则表达式
			  const reg = /^(?:\d{3}-\d{8}|\d{4}-\d{7,8})(?:-\d{1,6})?$/;
			  return reg.test(tel);
			},
			// 手机号及固话混合校验
			validateAllPhone(phone) {
			  return this.validateMobilePhone(phone) || this.validateFixedPhone(phone);
			},
			goodsSpec(data, num = 0) {
				let text = ''
				// 检查 是否包含 "/"
				if (data && data.includes('/')) {
					// 使用 split 方法切割字符串
					text = data.split('/')[num]
				} else {
					text = data || ''
				}
				return text
			},
			// 处理仓管身份单位换算回显方法
			handleUnitConversion(num, scale){
				// 判断scale是否存在
				if(!scale) return ''
				// 将num/scale个数转换成件数，并且取余，但整除的情况下不取余
				const result = num / scale;
				return Number.isInteger(result) ? result : parseFloat(result.toFixed(2));
			}
		}
	})
}

export default {
	install
}