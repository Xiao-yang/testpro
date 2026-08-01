// 用户的各种信息
import Vue from 'vue'

import {
	getUserInfo
} from '@/api/user.js'


export default {
	namespaced: true,
	state: {
		userInfo: {}, // 暂无接口获取用户信息，先不用，用本地的,
		isEmployee: false
	},
	getters: {
		info: state => state.userInfo
	},
	mutations: {
		login(state, msg) {
			state.userInfo = msg;
			if(msg.auth_token){
				// getUserInfo(msg.user_code).then(res =>{
				// 	uni.setStorageSync('sys_org_data', res);
				// }).catch(err =>{
				// 	uni.$u.toast(err.msg);
				// })
			}else{
				state.isEmployee = true
				uni.setStorageSync('isEmployee', true)
				console.log('员工登录');
			}
		},
	}
}
