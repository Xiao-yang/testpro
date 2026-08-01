<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" :style="{background: type == 'pass' ? 'linear-gradient(180deg, #6cd12d 20%, #fff 80%)' : 'linear-gradient(180deg, #fdb106 20%, #fff 80%)'}">
		<bc-title :title="title" :showBtn="false" :showBack="true"></bc-title>
		<view class="login_title">
			<view class="img">
				<image style="width: 120rpx;height: 120rpx;" src="../../static/logo.png" mode=""></image>
			</view>
			<view class="text">
				宝乡通-{{title}}
			</view>
		</view>
		<view class="login_content">
		    <view class="bc-p-row-64">
		    	<view class="">
		    		<view class="bc-fz-24" style="padding: 0rpx 9px;color: #202122;">
		    			手机号
		    		</view>
		    		<input v-model="loginData.phone" type="number" maxlength="11" placeholder="请输入手机号" border="bottom" clearable></input>
		    	</view>
		    	<view class="">
		    		<view class="bc-fz-24" style="padding: 0rpx 9px;color: #202122;">
		    			密码
		    		</view>
		    		<view style="display: flex;">
		    			<input v-if="isShow" v-model="loginData.password" type="password" placeholder="请输入密码"></input>
		    			<input v-else v-model="loginData.password" type="number" placeholder="请输入密码"></input>
		    			<u-icon v-if="isShow" @click="handleChange" name="eye-off" color="#606266" size="45rpx"></u-icon>
		    			<u-icon v-else @click="handleChange" name="eye-fill" color="#606266" size="45rpx"></u-icon>
		    		</view>
		    	</view>
		    </view>
		    <view class="bc-p-row-64" style="margin-top: 20rpx;">
		    	<u-button :color="type == 'pass' ? '#6cd12d' : '#fdb106'" @click="login" type="primary" iconColor='#fff'
		    		text="登录"></u-button>
		    	<view class="bc-row-start bc-align-center bc-m-t-20 bc-m-l-8" style="flex-wrap: wrap;">
		    		<u-checkbox-group v-model="checkboxValue" placement="column">
		    			<u-checkbox  size='14' labelSize='12' :activeColor="type == 'pass' ? '#6cd12d' : '#fdb106'" shape="circle" label="我已阅读并同意" name="check">
		    			</u-checkbox>
		    		</u-checkbox-group>
		    		<text :style="{color: type == 'pass' ? '#6cd12d' : '#fdb106', fontSize: '12px'}" @click="toAgreement(1)">《宝乡通智能助手用户协议》、</text>
		    		<text :style="{color: type == 'pass' ? '#6cd12d' : '#fdb106', fontSize: '12px'}" @click="toAgreement(8)">《用户协议》、</text>
		    		<text :style="{color: type == 'pass' ? '#6cd12d' : '#fdb106', fontSize: '12px'}" @click="toAgreement(9)">《隐私政策》、</text>
		    		<text :style="{color: type == 'pass' ? '#6cd12d' : '#fdb106', fontSize: '12px'}" @click="toAgreement(10)">《平台规则》</text>
		    	</view>
		    </view>
		</view>
	</view>
</template>

<script defer>
	import { pushDeviceBind } from '@/api/user.js'
	import { userPermission, merchantUserCurrentRole } from '@/api/role.js'
	import { employeeLogin, loginWithPassword } from '@/api/company.js'
	export default {
		data() {
			return {
				checkboxValue: [],
				loginData: {
					company_id: "",
					phone: "",
					password: ""
				},
				isShow: true,
				title: '密码登录',
				type: 'pass',
				isBack: true
			}
		},
		onLoad(options) {
			if(options.type && options.type === '1'){
				this.title = '密码登录'
				this.type = 'pass'
			}else{
				this.title = '员工登录'
				this.type = 'empl'
			}
			this.loginData.phone = options.phone
		},
		onUnload() {
			if(this.isBack){
				var pages = getCurrentPages();
				let Index = pages.findIndex(item => item.route === 'pages/login/phoneLogin')
				if(Index !== -1){
					var prevPage = pages[Index]; //上一个页面
					prevPage.$vm.sendPhone(this.loginData.phone); // sendValue是A页面自定义的方法
				}
			}
		},
		methods: {
			handleChange(){
				this.isShow = !this.isShow
				this.$forceUpdate()
			},
			toAgreement(code){
				uni.navigateTo({
					url: '/pages/login/userAgreement?code=' + code
				})
			},
			login(){
				if(!this.loginData.phone){
					uni.$u.toast('请输入手机号');
					return
				}
				if(!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.loginData.phone)){
					uni.$u.toast('请输入正确的手机号');
					return
				}
				if(!this.loginData.password){
					uni.$u.toast('请输入登录密码');
					return
				}
				if(!this.checkboxValue.length){
					uni.$u.toast('请同意宝秤®宝乡通®用户协议');
					return
				}
				uni.showLoading({
				  title: "登录中"
				})
				if(this.type === 'pass'){
					let obj = this.loginData
					delete obj.company_id
					loginWithPassword(obj).then(res =>{
						this.isBack = false
						this.$store.commit('user/login', res);
						uni.setStorageSync('auth_token',res.token)
						uni.setStorageSync('userInfo',res)
						this.getUserPermission()
						// #ifdef APP-PLUS
						this.bindCID(this.loginData.phone)
						// #endif
						this.isLogin = true
						uni.reLaunch({
							url: "/pages/home/home"
						})
						uni.hideLoading()
					}).catch(err =>{
						uni.hideLoading()
						uni.$u.toast(err.msg);
					})
				}else{
					employeeLogin(this.loginData).then(res =>{
						this.isBack = false
						this.$store.commit('user/login', res);
						uni.setStorageSync('auth_token',res.token)
						uni.setStorageSync('userInfo',res)
						this.getRole(res.user_id)
					}).catch(err =>{
						uni.hideLoading()
						uni.$u.toast(err.msg);
					})
				}
			},
			// 判断员工是否为仓管warehouseKeeper
			getRole(id){
				merchantUserCurrentRole({user_id: id}).then(res => {
					if(res.current_role && (res.current_role.role_template.includes(7) || res.current_role.role_template.includes('7'))){
						uni.setStorageSync('warehouseKeeper', true)
					}
					
					this.getUserPermission()
					// #ifdef APP-PLUS
					this.bindCID(this.loginData.phone)
					// #endif
					this.isLogin = true
					uni.reLaunch({
						url: "/pages/home/home"
					})
					uni.hideLoading()
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			bindCID(phone){
				pushDeviceBind({
					phone,
					device_id: plus.push.getClientInfo().clientid || ''
				}).then(res => {
					uni.setStorageSync('CID', plus.push.getClientInfo().clientid)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			// 获取用户权限
			getUserPermission(){
				userPermission().then(res =>{
					uni.setStorageSync('PermissionModuleList', res.data.permission_module_list)
					uni.setStorageSync('PermissionList', res.data.permission_list)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box{
		padding: 100rpx 30rpx 60rpx;
		width: 100%;
		height: 100vh;
		.login_title{
			margin-bottom: 30rpx;
			display: flex;
			align-items: center;
			.text{
				font-size: 40rpx;
				color: #fff;
			}
		}
		.login_content{
			padding: 50rpx 0rpx 80rpx;
			background-color: #fff;
			border-radius: 30rpx;
		}
		.btn{
			width: 100%;
			display: flex;
			justify-content: center;
			margin-top: 100rpx;
			.btn_item{
				padding: 12rpx 25rpx;
				font-size: 24rpx; 
				color: #333;
				display: flex;
				align-items: center;
				border-radius: 15rpx;
				background-color: #fff;
				image{
					margin-right: 10rpx;
					width: 30rpx;
					height: 30rpx;
				}
			}
			.btn_item:nth-child(1){
				margin-right: 30rpx;
			}
		}
	}
    input{
		width: 100%;
		padding: 0rpx 15rpx;
		box-sizing: border-box;
		border-bottom: 1rpx solid #dadbde;
		font-size: 25rpx;
		height: 80rpx;
	}
</style>
