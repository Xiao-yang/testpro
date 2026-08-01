<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="my">
		<bc-title title="我的" rightBtn="设置" @rightClick="handleSetting"></bc-title>
		<view class="bg">
			<!-- 状态栏高度 -->
			<view class="info bc-p-row-32 bc-row-start">
				<view class="avatar bc-m-r-10" @click="handleChangeInfo">
					<image v-if='isLogin && image' style="width: 152rpx;height: 152rpx;" :src="image" mode="aspectFill"></image>
					<image v-else style="width: 152rpx;height: 152rpx;background-color: #fff;" src="/static/images/my/avatar.png" mode="aspectFill"></image>
				</view>
				<view v-if="isLogin && !isTourist" class="bc-col-start bc-p-l-20 bc-text-white" style="line-height: 40rpx;" @click="handleChangeInfo">
					<text class="font">{{companyName}}</text>
					<text class="font" style="margin-top: 10rpx;">{{mobile}}</text>
					<!-- <view v-if="!isWarehouseKeeper">
						<view class="info_btn" v-if="isPromotion" @click.stop="handleGoAdd">
							推广转介绍信息
						</view>
						<view class="info_btn" v-else @click.stop="handleGoPromotion">
							成为植保经理
						</view>
					</view> -->
				</view>
				<view v-else class="text bc-col-start bc-align-center bc-p-l-20 bc-text-white" @click="login">
					点击登录
				</view>
			</view>
		</view>
		<view class="fn-box" v-if="!isWarehouseKeeper && isPDA">
			<view class="cell" @click="handleClick2(25)" v-if="!isEmployee">
				<view class="title">推广设置</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(7)" v-if="!isEmployee">
				<view class="title">收款记录</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(1)">
				<view class="title">进货开单记录</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(2)" v-if="!isEmployee">
				<view class="title">销售开单记录</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(14)" v-if="!isEmployee">
				<view class="title">进货开单退货记录</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(15)" v-if="!isEmployee">
				<view class="title">销售开单退货记录</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(3)" v-if="!isEmployee">
				<view class="title">仓库管理</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(4)" v-if="!isEmployee">
				<view class="title">供应商列表</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(5)" v-if="!isEmployee">
				<view class="title">客户列表</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(17)" v-if="!isEmployee">
				<view class="title">套餐列表</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(21)" v-if="!isEmployee">
				<view class="title">宝乡通设备订单列表</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(22)" v-if="!isEmployee">
				<view class="title">充值信息列表</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(6)" v-if="!isEmployee">
				<view class="title">收款认证</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(8)" v-if="!isEmployee">
				<view class="title">农药台账上报</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(23)" v-if="!isEmployee">
				<view class="title">农药包装回收管理</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(16)">
				<view class="title">禁限用农药名录</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(9)" v-if="!isEmployee">
				<view class="title">员工列表</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(13)" v-if="!isEmployee">
				<view class="title">小程序相关</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(20)" v-if="!isEmployee">
				<view class="title">批量打印标签</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(24)" v-if="!isEmployee">
				<view class="title">广告机设备管理</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<!-- <view class="cell" @click="handleClick2(26)" v-if="!isEmployee">
				<view class="title">上传短视频</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view> -->
			<view class="cell" @click="toAbout">
				<view class="title">关于我们</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
		</view>
		<view class="fn-box" v-else>
			<view class="cell" @click="handleClick2(20)" v-if="isPDA">
				<view class="title">批量打印标签</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="handleClick2(27)" v-if="!isPDA && !isTourist">
				<view class="title">商户认证</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="cell" @click="toAbout">
				<view class="title">关于我们</view>
				<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
			</view>
		</view>
		<view class="logout bc-p-row-64" style="margin-top: 100rpx;" v-if='isLogin && !isTourist' @click="logout">
			退出登录
			<!-- <u-button color='#6cd12d' type="primary" @click="logout" text="退出登录"></u-button> -->
		</view>
		<Popover v-if="showPop" @close="handleClose" @handleGo="handleGoPage"></Popover>
	</view>
</template>

<script defer>
	import Vue from 'vue'
	import {
		setVagueMobile
	} from '../../assets/js/tools.js'
	import { authInfo, logout } from '@/api/user.js'
	import { chatDelete } from '@/api/customerService.js'

	export default {
		data() {
			return {
				avatar: 'ssss',
				image: '',
				errorImage: require("@/static/images/my/avatar.png"),
				isPush: false,
				mobile: '',
				companyName: '',
				showPop: false,
				qrValue: '',
				code: '',
				isWarehouseKeeper: false,
				isEmployee: false,
				isPromotion: false,
				isTourist: false
			}
		},
		onLoad() {
			this.isTourist = uni.getStorageSync('tourist') ? true : false
			this.isEmployee = uni.getStorageSync('isEmployee')
			// 判断是否为仓管身份
			if(uni.getStorageSync('warehouseKeeper')){
				this.isWarehouseKeeper = true
				uni.setTabBarItem({
				    index: 1,
					visible: false
				})
				uni.setTabBarItem({
				    index: 2,
					visible: false
				})
				uni.setTabBarItem({
				    index: 3,
					visible: false
				})
			}else{
				uni.setTabBarItem({
				    index: 1,
					visible: this.isPDA ? true : false
				})
				uni.setTabBarItem({
				    index: 2,
					visible: true
				})
				uni.setTabBarItem({
				    index: 3,
					visible: this.isPDA ? true : false
				})
			}
		},
		onShow() {
			if(!this.isLogin){
				uni.$u.toast('未登录，请前往登录');
				setTimeout(() =>{
					uni.redirectTo({
						url: '/pages/login/phoneLogin'
					})
				},500)
			}
			
			uni.$on('scancodedate', (data) => {
				this.code = data.code
				// 查看订单详情
				if(/^[a-zA-Z]*$/.test(this.code[0]) && this.code.trim().length === 20){
					uni.showLoading({
						title: '加载中'
					});
					uni.$off('scancodedate')
					uni.navigateTo({
						url: `/pages/order/orderDetail?order_code=${this.code}`
					})
				}else{
					this.showPop = true
				}
			})
			if(this.isLogin){
				if(!uni.getStorageSync('userInfo')){
					this.getUserInfo()
				}
				this.isPromotion = uni.getStorageSync('userInfo').promotion_info?.id ? true : false
				this.companyName = uni.getStorageSync('userInfo').user_company_name || '暂未绑定公司'
				this.mobile = uni.getStorageSync('userInfo').user_mobile.slice(-11)
				this.image = this.isWarehouseKeeper || uni.getStorageSync('isEmployee') ? uni.getStorageSync('userInfo').user_image : uni.getStorageSync('userInfo').company_image
			}
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
			this.showPop = false
		},
		watch: {
			isLogin(flag) {
				if (flag) {
					this.companyName = uni.getStorageSync('userInfo').user_company_name || '暂未绑定公司'
					this.mobile = uni.getStorageSync('userInfo').user_mobile.slice(-11)
					this.image = this.isWarehouseKeeper || uni.getStorageSync('isEmployee') ? uni.getStorageSync('userInfo').user_image : uni.getStorageSync('userInfo').company_image
				}
			}
		},
		methods: {
			handleGoAdd(){
				uni.navigateTo({
					url: "/pages/my/repostList"
				})
			},
			handleGoPromotion(){
				uni.navigateTo({
					url: "/pages/my/promotion"
				})
			},
			handleSetting(){
				uni.navigateTo({
					url: "/pages/setting/index"
				})
			},
			sendUploadUserInfo(){
				authInfo().then(res=>{
					uni.setStorageSync('userInfo',res)
					this.companyName = res.user_company_name || '暂未绑定公司'
					this.mobile = res.user_mobile.slice(-11)
					this.image = this.isWarehouseKeeper || uni.getStorageSync('isEmployee') ? res.user_image : res.company_image
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			handleSeting(){
				uni.navigateTo({
					url: "/pages/setting/index"
				})
			},
			handleChangeInfo(){
				if(this.isTourist) return
				if(this.isWarehouseKeeper || uni.getStorageSync('isEmployee')){
					uni.navigateTo({
						url: "/pages/my/employeeInfo"
					})
				}else{
					uni.navigateTo({
						url: "/pages/my/info"
					})
				}
			},
			handleGoPage(index) {
				this.showPop = false
				if (index === 1) {
					this.pageSkipCheck(7, false, "/pages/home/purchase?code=", encodeURIComponent(this.code))
				} else if (index === 2) {
					this.pageSkipCheck(10, false, "/pages/home/sales?code=", encodeURIComponent(this.code))
				} else if (index === 3) {
					this.pageSkipCheck(2, false, "/pages/home/inventory?code=", encodeURIComponent(this.code))
				}
			},
			handleClose() {
				this.showPop = false
			},
			login() {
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
				this.isLogin = false
				
				uni.navigateTo({
					url: '/pages/login/phoneLogin'
				})
			},
			handleClick2(index) {
                if(index === 1){
					uni.navigateTo({
						url: "/pages/order/purchaseRecord"
					})
				}else if(index === 2){
					uni.navigateTo({
						url: "/pages/order/salesRecord"
					})
				}else if(index === 3){
					this.pageSkipCheck(5, false, "/pages/order/warehouse")
				}else if(index === 4){
					this.pageSkipCheck(4, false, "/pages/personnel/supplierList")
				}else if(index === 5){
					this.pageSkipCheck(3, false, "/pages/personnel/customerList")
				}else if(index === 6){
					uni.navigateTo({
						url: "/pages/service/index"
					})
				}else if(index === 7){
					uni.navigateTo({
						url: "/pages/service/collectionRecord"
					})
				}else if(index === 8){
					uni.navigateTo({
						url: "/pages/ledger/index"
					})
				}else if(index === 9){
					uni.navigateTo({
						url: "/pages/employee/index"
					})
				}else if(index === 10){
					uni.navigateTo({
						url: "/pages/setting/customerOrder"
					})
				}else if(index === 13){
					uni.navigateTo({
						url: "/pages/smallProgram/index"
					})
				}else if(index === 14){
					uni.navigateTo({
						url: "/pages/order/purchaseReturnRecord"
					})
				}else if(index === 15){
					uni.navigateTo({
						url: "/pages/order/saleReturnRecord"
					})
				}else if(index === 16){
					uni.navigateTo({
						url: "/pages/ledger/disable"
					})
				}else if(index === 17){
					// uni.$u.toast('功能开发中');
					// return
					uni.navigateTo({
						url: "/pages/package/packageList"
					})
				}else if(index === 19){
					this.pageSkipCheck(9, false, "/pages/role/index")
				}else if(index === 20){
					uni.navigateTo({
						url: `/pages/sendCommand/batchPrint?type=my&goodsData=[]${this.isWarehouseKeeper ? '&isWarehouse=1' : ''}`
					})
				}else if(index === 21){
					uni.navigateTo({
						url: '/pages/applet/bxtTopUpList'
					})
				}else if(index === 22){
					uni.navigateTo({
						url: '/pages/applet/bxtTopUpInfoList'
					})
				}else if(index === 23){
					uni.navigateTo({
						url: '/pages/packageRecycle/index'
					})
				}else if(index === 24){
					uni.navigateTo({
						url: '/pages_Ad/AdvertisingMachine/application'
					})
				}else if(index === 25){
					uni.navigateTo({
						url: '/pages/my/promotion/index'
					})
				}else if(index === 26){
					uni.navigateTo({
						url: "/pages/advertisement/shortVideoList"
					})
				}else if(index === 27){
					uni.navigateTo({
						url: "/pages/my/merchantCertification"
					})
				}
			},
			toAbout() {
 				uni.navigateTo({
 					url: '/pages-my/about/index'
 				})
 			},
			getUserInfo(){
				authInfo().then(res=>{
					uni.setStorageSync('userInfo',res)
					this.companyName = res.user_company_name || '暂未绑定公司'
					this.mobile = res.user_mobile.slice(-11)
					this.image = this.isWarehouseKeeper || uni.getStorageSync('isEmployee') ? res.user_image : res.company_image
					if(!res.user_company_id){
						uni.showModal({
							title: '提示',
							content: '未绑定公司，请完善公司信息',
							showCancel: false,
							success: res => {
								uni.navigateTo({
									url: "/pages/company/addCompany"
								})
							}
						});
					}else{
						// 判断是否有仓库
						if(!res.user_warehouse_id){
							uni.showModal({
								title: '提示',
								content: '未创建仓库，请前往创建',
								showCancel: false,
								success: res => {
									this.pageSkipCheck(5, false, "/pages/order/addWarehouse")
								}
							});
						}
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			logout() {
				uni.showModal({
					title: '提示',
					content: '确定退出登录吗？',
					success: res => {
						if (res.confirm) {
							logout().finally(res =>{
								this.logouts()
							})
						}
					}
				});
			},
			logouts() {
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
				Vue.prototype.$removeCookie('sys_org_data');
				
				this.isLogin = false
				uni.reLaunch({
					url: '/pages/login/phoneLogin'
				})
			}
		}
	}
</script>

<style>
	page{
		background: #f8f8f8;
	}
</style>
<style lang="scss" scoped>
	.my {
		width: 100%;
		height: 100%;
		position: relative;
		overflow-y: scroll;
		padding-bottom: 100rpx;
		box-sizing: border-box;

		.bg {
			position: relative;
			display: flex;
			flex-direction: column;
			width: 100%;
			z-index: 10;
			background: linear-gradient(90deg, #6cd12d 100%, #54c418 100%);

			.img {
				position: absolute;
				top: 0rpx;
				left: 0rpx;
				width: 100%;
				height: 480rpx;
				z-index: -1;
			}

			.info {
				padding: 50rpx 20rpx;
				align-items: center;
				box-sizing: border-box;
				width: 100%;
				flex: 1;
  
				.avatar {
					width: 152rpx;
					height: 152rpx;
					image{
						border-radius: 50%;
					}
				}
				.info_btn{
					display: inline-block;
					margin-top: 20rpx;
					padding: 5rpx 35rpx 8rpx;
					background-color: #fe8512;
					color: #fff;
					font-size: 24rpx;
					border-radius: 15rpx;
				}
			}
			.text{
				font-size: 26rpx;
			}
		}

		.fn-box {
			margin-top: 20rpx;
			width: 100%;
			background: #fff;
			.cell{
				padding: 23rpx 30rpx;
				box-sizing: border-box;
				display: flex;
				align-items: center;
				justify-content: space-between;
				width: 100%;
				font-size: 26rpx;
				color: #333;
				border-bottom: 1rpx solid #eee;
			}
		}

		/deep/ .u-cell {
			background-color: #fff !important;
		}

		/deep/ .u-cell__body {
			padding: 25rpx 30rpx;
		}
		/deep/ .u-cell__title-text{
			font-size: 26rpx !important;
		}
		.font{
			font-size: 26rpx !important;
		}
		.logout{
			margin: 0 auto;
			width: 80%;
			height: 80rpx;
			background-color: #6cd12d;
			color: #fff;
			font-size: 26rpx;
			box-sizing: border-box;
			text-align: center;
			line-height: 80rpx;
			border-radius: 10rpx;
		}
		.pop{
			padding: 30rpx 40rpx 40rpx;
			width: 80vw;
			background-color: #fff;
			.pop_title{
				margin-bottom: 40rpx;
				font-weight: bold;
				font-size: 25rpx;
			}
			.cell{
				margin-bottom: 20rpx;
				display: flex;
				font-size: 25rpx;
				.title{
					color: #333;
				}
				.text{
					flex: 1;
					color: #666;
					input{
						padding: 2rpx 0rpx 10rpx;
						width: 100%;
						font-size: 25rpx;
						border-bottom: 1rpx solid #e8e8e8;
					}
					textarea{
						padding: 2rpx 0rpx 10rpx;
						width: 100%;
						font-size: 25rpx;
						border-bottom: 1rpx solid #e8e8e8;
					}
				}
			}
			.btn{
				margin-top: 80rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				width: 100%;
				height: 70rpx;
				font-size: 25rpx;
				color: #fff;
				background-color: #6cd12d;
				border-radius: 5rpx;
			}
		}
	}
</style>