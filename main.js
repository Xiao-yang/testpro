import App from './App'

// #ifndef VUE3
import tools from '@/assets/js/tools.js'
import Vue from 'vue'
import mixin from '@/assets/js/mixin'
import uView from '@/uni_modules/uview-ui'
import pop from '@/components/popover.vue'
import store from '@/store/index.js'
Vue.prototype.$store = store

// elastic错误日志性能监听
// import * as Sentry from 'sentry-uniapp'
// Sentry.init({
// 	platform: "uni",
// 	dsn: 'https://385b42c6f29539e8a978f85b7760f39f@sentry.erp.tevv.com.cn/2',
// 	debug: false,
// 	extraOptions: { onmemorywarning: false, onerror: false }
// });

Vue.use(uView)
Vue.use(tools); // 挂载工具类
Vue.use(mixin); 
Vue.component("Popover", pop)
Vue.config.productionTip = false
import {
	mapGetters
} from 'vuex'

import '@/assets/js/http.interceptor'

App.mpType = 'app'
const app = new Vue({
	store,
	...App
})
Vue.mixin({
	computed:{
		...mapGetters('user', {
			userInfo: 'info'
		})
	},
	data(){
	 return {
		safeAreaBottom:uni.getSystemInfoSync().safeAreaInsets.bottom
	 }
	}
})
// 非开发环境清除所有的console日志打印
// if (uni.getSystemInfoSync().platform !== "devtools") {
// 	console.log = () => {};
// 	console.info= () => {};
// }

app.$mount()
// #endif

// #ifdef VUE3
import {
	createSSRApp
} from 'vue'
export function createApp() {
	const app = createSSRApp(App)
	return {
		app
	}
}
// #endif
