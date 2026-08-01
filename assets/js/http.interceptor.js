uni.$u.http.setConfig(config => {
    /* config 为默认全局配置*/
	 config.showLoading = false
	 config.timeout = 300000
    return config
})

uni.$u.http.interceptors.request.use(config => { // 可使用async await 做异步操作
	config.header = {
		...config.header,
		'Token': uni.getStorageSync('auth_token'),
		'Auth-Token': uni.getStorageSync('userInfo').auth_token ? uni.getStorageSync('userInfo').auth_token : '',
		'app_sign': 'BXT',
		'phone': uni.getStorageSync('phone_model')
	}
	
	// 演示custom 用处
	// if (config.custom.auth) {
	//   config.header.token = 'token'
	// }
	// if (config.custom.loading) {
	//  uni.showLoading()
	// }
	// 演示
	// if (!token) { // 如果token不存在，return Promise.reject(config) 会取消本次请求
	// 	return Promise.reject(config)
	// }
	return config
}, config => { // 可使用async await 做异步操作
	return Promise.reject(config)
})