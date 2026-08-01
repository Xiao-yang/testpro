<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<view class="login_title">
			<view class="img">
				<image style="width: 120rpx;height: 120rpx;" src="../../static/logo.png" mode=""></image>
			</view>
			<view class="text" @click="handleChangeApi">
				宝乡通-验证码登录
			</view>
		</view>
		<view class="login_content">
			<view class="bc-p-row-64">
				<view class="">
					<view class="bc-fz-24" style="padding: 0rpx 9px;color: #202122;">
						手机号
					</view>
					<u-input v-model="mobile" type="number" maxlength="11" placeholder="请输入手机号" border="bottom" clearable></u-input>
				</view>
				<view class="bc-m-t-20">
					<view class="bc-fz-24" style="padding: 0rpx 9px;color: #202122;">
						验证码
					</view>
					<u-input v-model="sms_code" type="number"  placeholder="请输入验证码" border="bottom" clearable>
						<template slot="suffix">
							<u-code ref="uCode" @change="codeChange" seconds="60" changeText="X秒重新获取"></u-code>
							<u-button color='#6cd12d' @tap="getCode" :text="tips" type="success" size="mini"></u-button>
						</template>
					</u-input>
				</view>
				<view class="bc-fz-22 bc-m-t-8" style="color: #808388;">
					*未注册的手机号登录后将自动创建宝秤®宝乡通®账号
				</view>
			</view>
			<view class="bc-p-row-64" style="margin-top: 20rpx;">
				<u-button color='#6cd12d' @click="login" type="primary" iconColor='#fff'
					text="登录"></u-button>
				<view class="bc-row-start bc-align-center bc-m-t-20 bc-m-l-8" style="flex-wrap: wrap;">
					<u-checkbox-group v-model="checkboxValue" placement="column">
						<u-checkbox  size='14' labelSize='12' activeColor='#6cd12d' shape="circle" label="我已阅读并同意" name="check">
						</u-checkbox>
					</u-checkbox-group>
					<text style="color: #6cd12d;font-size: 12px;" @click="toAgreement(1)">《宝乡通智能助手用户协议》、</text>
					<text style="color: #6cd12d;font-size: 12px;" @click="toAgreement(8)">《用户协议》、</text>
					<text style="color: #6cd12d;font-size: 12px;" @click="toAgreement(9)">《隐私政策》、</text>
					<text style="color: #6cd12d;font-size: 12px;" @click="toAgreement(10)">《平台规则》</text>
				</view>
			</view>
		</view>
		<view class="btn">
			<view @click="goLogin(1)" class="btn_item">
				密码登录
			</view>
			<view @click="goLogin(2)" class="btn_item" v-if="isPDA">
				员工登录
			</view>
			<view @click="goLogin(3)" class="btn_item" v-if="!isPDA">
				游客登录
			</view>
		</view>
		<view class="pop" v-if="showPasss">
			<view class="">
				<view style="padding: 0rpx;display: flex;justify-content: flex-end;">
					<u-icon name="close" size="45rpx" @click="showPasss = false; num = 0"></u-icon>
				</view>
				<u-code-input v-model="changePass" :maxlength="6" @change="handleChangePass"></u-code-input>
			</view>
		</view>
		<bc-picker keyName="text" @cancel="showChangeApi = false" @confirm="handleConfirm"
			:show="showChangeApi" :columns="apiData"
			@close="showChangeApi = false"></bc-picker>
		
		<!-- app更新组件 -->
		<!-- #ifdef APP-PLUS -->
		<bc-update-modal></bc-update-modal>
		<!-- #endif -->
	</view>
</template>

<script defer>
	import { userPermission } from '@/api/role.js'
	import { authInfo, moblieLogin , getSmsCode, pushDeviceBind } from '@/api/user.js'
	import { loginWithPassword } from '@/api/company.js'
	export default {
		data() {
			return {
				checkboxValue: [],
				tips: '获取验证码',
				mobile:'',
				sms_code:'',
				code: '',
				timeout: null,
				num: 0,
				showPasss: false,
				showChangeApi: false,
				changePass: '',
				apiData:[{
					text:'正式环境',
					__PLATFORM_ORG_ID__: 'O162711668801379',
					appUrl: 'https://erp.tevv.com.cn/',
					apiUrl: 'https://p-nz-api.tevv.com.cn/',
					apiUrl1: 'https://p-nz-app.tevv.com.cn/',
					webview: 'https://p-nz-app.tevv.com.cn',
					
				},{
					text:'测试环境',
					__PLATFORM_ORG_ID__: 'O162711668801379',
					appUrl: 'https://test.erp.tevv.com.cn/',
					apiUrl: 'https://p-nz-api.tevv.com.cn/',
					apiUrl1: 'https://p-nz-app.tevv.com.cn/',
					webview: 'https://p-nz-app.tevv.com.cn',
				}]
			}
		},
		methods: {
			sendPhone(phone){
				this.mobile = phone
			},
			goLogin(index){
				if(index === 3){
					uni.showLoading({
					  title: "登录中"
					})
					loginWithPassword({
						phone: "18011111113",
						password: "Xt78un#Gj"
					}).then(res =>{
						this.$store.commit('user/login', res);
						uni.setStorageSync('auth_token',res.token)
						uni.setStorageSync('userInfo',res)
						uni.setStorageSync('tourist', res.user_id)
						this.isLogin = true
						uni.reLaunch({
							url: "/pages/home/home"
						})
					}).catch(err =>{
						uni.$u.toast(err.msg);
					}).finally(() =>{
						uni.hideLoading()
					})
				}else{
					uni.navigateTo({
						url: "/pages/login/employeeLogin?type=" + index + "&phone=" + this.mobile
					})
				}
			},
			toAgreement(code){
				uni.navigateTo({
					url: '/pages/login/userAgreement?code=' + code
				})
			},
			codeChange(text) {
				this.tips = text;
			},
			getCode() {
				if (this.$refs.uCode.canGetCode) {
				
					if(!this.mobile){
						uni.$u.toast('请输入手机号');
						return
					}
					if(!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.mobile)){
						uni.$u.toast('请输入正确的手机号');
						return
					}
					uni.showLoading({
						title: '正在获取验证码'
					})
					
					getSmsCode({
						phone_num:this.mobile
					}).then(res => {
						uni.hideLoading();
						// 这里此提示会被this.start()方法中的提示覆盖
						uni.$u.toast('验证码已发送');
						// 通知验证码组件内部开始倒计时
						this.$refs.uCode.start();
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				} else {
					uni.$u.toast('倒计时结束后再发送');
				}
			},
			login(){
				if(!this.mobile){
					uni.$u.toast('请输入手机号');
					return
				}
				if(!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.mobile)){
					uni.$u.toast('请输入正确的手机号');
					return
				}
				if(!this.sms_code){
					uni.$u.toast('请输入验证码');
					return
				}
				if(!this.checkboxValue.length){
					uni.$u.toast('请同意宝秤®宝乡通®用户协议');
					return
				}
				uni.showLoading({
				  title: "登录中"
				})
				this.goMoblieLogin()
			},
			goMoblieLogin() {
				moblieLogin({
					phone_num:this.mobile,
					verify_code:this.sms_code
				}).then(res => {
					this.$store.commit('user/login', res);
					uni.setStorageSync('auth_token',res.token)
					uni.setStorageSync('userInfo',res)
					this.getUserPermission()
					// #ifdef APP-PLUS
					this.bindCID(this.mobile)
					// #endif
					this.isLogin = true
					uni.reLaunch({
						url: "/pages/home/home"
					})
					uni.hideLoading()
				}).catch(err => {
					uni.hideLoading()
					uni.$u.toast(err.msg);
				})
			},
			bindCID(phone){
				pushDeviceBind({
					phone,
					device_id: plus.push.getClientInfo().clientid || ''
				}).then(res => {
					uni.setStorageSync('CID', plus.push.getClientInfo().clientid)
					console.log(plus.push.getClientInfo().clientid);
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
			},
			// 切换环境
			handleChangeApi(){
				this.num += 1
				if (this.num == 5) {
					this.changePass = ''
					this.showPasss = true
				}
				clearTimeout(this.timeout)
				this.timeout = setTimeout(() => {
					this.num = 0
				}, 1000)
			},
			handleChangePass(e){
				if(e.length < 6) return
				if(e === '666666'){
					this.showPasss = false
					this.num = 0
					this.showChangeApi = true
				}else{
					uni.$u.toast('密码错误');
				}
			},
			handleConfirm(e){
				uni.setStorageSync('storageConfig', e)
				// #ifdef APP
				 plus.runtime.restart();
				// #endif
				// #ifdef H5
				 location.reload()
				// #endif
			}
		}
	}
</script>


<style>
	page{
		background: linear-gradient(180deg, #6cd12d 20%, #fff 80%);
	}
</style>
<style lang="scss" scoped>
	.box{
		padding: 100rpx 30rpx 60rpx;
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
				color: #fff;
				display: flex;
				align-items: center;
				border-radius: 15rpx;
				background-color: #6cd12d;
				border: 1rpx solid #6cd12d;
				image{
					margin-right: 10rpx;
					width: 30rpx;
					height: 30rpx;
				}
			}
			.btn_item:nth-child(2){
				margin-left: 40rpx;
				background-color: #fdb106;
				border: 1rpx solid #fdb106;
			}
		}
	}
	
	.pop{
		display: flex;
		align-items: center;
		justify-content: center;
		position: fixed;
		left: 0;
		top: 0;
		width: 100vw;
		height: 100vh;
		background-color: rgba(0,0,0,.4);
		z-index: 999;
		view{
			padding: 20rpx;
			background-color: #fff;
			border-radius: 20rpx;
		}
	}
</style>
