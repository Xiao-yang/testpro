import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)


//蓝牙设置
import Bluetooth from '@/store/bluetooth/index.js'
import user from './user.js'
import page from './page.js'
import ui from './ui.js'
import {
	setKeyValue
} from '@/api/user.js'

const store = new Vuex.Store({
	modules: {
		Bluetooth,
		user,
		page,
		ui
	},
	state: {
		sysinfo: uni.getSystemInfoSync(),//系统信息
		scaleFontSize: 4.5,
		unitData: [{label: '毫升/包'},{label: '克/包'},{label: '克/瓶'},{label: '毫升/瓶'}],
		specData: [{label: '包/件'},{label: '瓶/件'}],
		isUpdateApp: false, // 是否更新app
		updateAppData: {}
	},
	mutations: {
	    setScaleFontSize(state, value){
			state.scaleFontSize = value;
		},
		setUnitData(state, msg){
			let newData = JSON.stringify(msg)
			state.unitData = msg
			setKeyValue({key: 'unitData', value: newData}).then(res =>{
			}).catch(err =>{
				uni.$u.toast(err.msg);
			})
			
			let newArr = []
			msg.forEach(item =>{
				newArr.push({label: item.label.slice(item.label.indexOf('/') + 1) + '/件'})
			})
			
			var obj = {};
			newArr = newArr.reduce(function(a, b) {
			    obj[b.label] ? '' : obj[b.label] = true && a.push(b);
			    return a;
			}, [])
			state.specData = newArr
		},
		setUnitData2(state, msg){
			let newUnit = [{label: '毫升/包'},{label: '克/包'},{label: '克/瓶'},{label: '毫升/瓶'}]
			let newMsg = [...newUnit, ...msg]
			const uniqueArr = Array.from(new Set(newMsg.map(JSON.stringify))).map(JSON.parse);
			state.unitData = uniqueArr
			let newArr = []
			var obj = {};
			msg.forEach(item =>{
				newArr.push({label: item.label.slice(item.label.indexOf('/') + 1) + '/件'})
			})
			newArr = newArr.reduce(function(a, b) {
			    obj[b.label] ? '' : obj[b.label] = true && a.push(b);
			    return a;
			}, [])
			state.specData = newArr
		},
		openUpdateApp(state, msg){
			state.isUpdateApp = true
		},
		closeUpdateApp(state, msg){
			state.isUpdateApp = false
		},
		setUpdateAppData(state, msg){
			state.updateAppData = msg
			state.isUpdateApp = true
		}
	}
})

export default store
