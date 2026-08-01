import Vue from "vue";

const config = {
	// // 正式环境
	__PLATFORM_ORG_ID__: 'O162711668801379', // 收据id
	// appUrl: 'http://192.168.177.126:8000/', // 本地环境
	// appUrl: 'https://test.erp.tevv.com.cn/', // 测试环境
	// appUrl: 'https://prod.erp.tevv.com.cn/', // 测试环境
	appUrl: 'https://erp.tevv.com.cn/', // 正式环境
	apiUrl: 'https://p-nz-api.tevv.com.cn/',
	apiUrl1: 'https://p-nz-app.tevv.com.cn/',
	webview: 'https://p-nz-app.tevv.com.cn',
}

let defaultConfig = {}

if(uni.getStorageSync('storageConfig')){
	defaultConfig = uni.getStorageSync('storageConfig')
}else{
	defaultConfig = config
}

export default defaultConfig;
Vue.prototype.$config = defaultConfig;