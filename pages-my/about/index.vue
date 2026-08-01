<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="about">
		<bc-title title="关于我们" :showBack="true"></bc-title>
		<view class="logo-area bc-full-x bc-flex-center bc-flex-dir-col bc-m-b-20">
			<image src="/static/logo.png"></image>
			<text class="bc-fz-46 bc-f-w-bold">宝乡通</text>
		</view>

		<!-- <bc-list-item :list='list' :titleStyle='titleStyle' /> -->
		<view style="font-size: 26rpx;">
			<u-cell v-for="(item, index) in list" :key='index' :title="item.title" @click="handleClick(item.title)">
				<view slot="icon">
					<!-- 图标只支持 uview ui 库的图标 -->
					<!-- <u-icon v-if="showIcon" :name="item.icon"></u-icon> -->
				</view>
				<view slot='value'>{{item.value}}</view>
				<view slot="right-icon">
					<!-- 图标只支持 uview ui 库的图标 -->
					<u-icon v-if="item.icon" :name="'arrow-right'"></u-icon>
				</view>
			</u-cell>
		</view>
		<u-popup :show="show">
		    <view class="pop">
				<view class="time">
					<view>{{time > 0 ? time : '注销后无法恢复'}}</view>
					<view>注销后无法恢复，请谨慎操作</view>
				</view>
		        <view class="btns">
		        	<view class="" :style="{backgroundColor: time === 0 ? '#fa675c' : '#ccc'}" @click="handleLogoOff">
		        		确认注销
		        	</view>
					<view class="" @click="show = false">
						我再想想
					</view>
		        </view> 
		    </view>
		</u-popup>
	</view>
</template>

<script>
	import { appUodate, logoff } from "@/api/user.js"
	export default {
		data() {
			return {
				list: [
					{ title: '平台运营', value: '广州市广农数链信息科技有限公司', icon: false },
					{ title: '联系邮箱', value: 'service@suzi.com', icon: false },
					{ title: '联系电话', value: '020-82258374', icon: false },
					{ title: '资质证照', value: '', icon: true },
					{ title: '隐私政策', value: '', icon: true },
					{ title: '用户协议', value: '', icon: true },
					{ title: '宝乡通智能助手用户协议', value: '', icon: true },
					{ title: '平台规则', value: '', icon: true }
				],
				titleStyle: {
					fontSize: '26rpx',
					color: '#515256'
				},
				widgetInfo: {},
				platforms: '',
				show: false,
				time: 10,
				timer: null
			}
		},
		onLoad() {
			if(!uni.getStorageSync('tourist')){
				this.list.push({ title: '注销账号', value: '注销后无法恢复，请谨慎操作', icon: true })
			}
			//#ifdef APP-PLUS
			this.platforms = uni.getSystemInfoSync().platform
			plus.runtime.getProperty(plus.runtime.appid, widgetInfo => {
				this.widgetInfo = widgetInfo
				this.list.push(
				{
					title: '当前版本',
					value: widgetInfo.version + '-' + widgetInfo.versionCode,
					icon: false
				},{ 
					title: '检查更新', 
					value: '', 
					icon: true ,
				})
			})
			//#endif
			let isTest = this.$config.appUrl === 'https://erp.tevv.com.cn/' ? '正式' : '测试'
			this.list.unshift({ title: '当前环境', value: isTest, icon: false })
		},
		methods:{
			handleClick(item){
				if(item === '资质证照'){
					uni.navigateTo({
						url: "/pages-my/about/aptitude"
					})
				}
				//#ifdef APP-PLUS
				if(item === '检查更新'){
					uni.showLoading({
						title: '检测中'
					});
					appUodate({
						platform: this.platforms === 'android' ? 1 : 2,
						version: this.widgetInfo.version,
						version_code: Number(this.widgetInfo.versionCode)
					}).then(res => {
						console.log(res, 1123);
						uni.hideLoading();
						if(Number(this.widgetInfo.versionCode) >= res.last_version_code){
							uni.$u.toast('当前已是最新版本');
							return
						}
						if(!res.full_download_url && !res.incremental_download_url){
							uni.$u.toast('下载地址缺失,请稍后重试');
							return
						}
						if (res.incremental_download_url) {
							console.log('热更新');
							uni.$u.toast('暂无更新');
							return
						}
						let fullLink = res.full_download_url
						// 整包更新
						if (fullLink) {
							uni.showModal({
								title: '发现新版本',
								confirmText: '立即更新',
								cancelText: '下次更新',
								content: res.update_content,
								success: res => {
									if (res.confirm) {
										uni.showLoading({
											title: '下载中...',
										})
										if (this.platforms == 'android') {
											uni.downloadFile({
												url: fullLink,
												success: downloadResult => {
													uni.hideLoading()
													if (downloadResult.statusCode === 200) {
														plus.runtime.install(
															downloadResult.tempFilePath, {
																force: true
															},
															d => {
																console.log('install success...');
																// plus.runtime.restart();
															},
															e => {
																console.error('install fail...');
															}
														);
													}else{
														uni.$u.toast(`下载失败，状态码${downloadResult.statusCode}`);
													}
												},
												fail: (err) => {
													uni.hideLoading()
													uni.$u.toast(err);
												}
											});
										}
										if (this.platforms == 'ios') {
											uni.hideLoading()
										}
									}
								}
							});
						}
					}).catch(err =>{
						uni.hideLoading();
						uni.$u.toast(err.msg);
					})
				}
				//#endif
				if(item === '隐私政策'){
					uni.navigateTo({
						url: '/pages/login/userAgreement?code=' + 9
					})
				}
				if(item === '用户协议'){
					uni.navigateTo({
						url: '/pages/login/userAgreement?code=' + 8
					})
				}
				if(item === '宝乡通智能助手用户协议'){
					uni.navigateTo({
						url: '/pages/login/userAgreement?code=' + 1
					})
				}
				if(item === '平台规则'){
					uni.navigateTo({
						url: '/pages/login/userAgreement?code=' + 10
					})
				}
				if(item === '注销账号'){
					uni.showModal({
						title: '提示',
						content: '注销后无法恢复，请谨慎操作',
						success: (res) => {
							if (res.confirm) {
								this.show = true
								this.time = 10
								this.setTime()
							}
						}
					});
				}
			},
			setTime(){
				clearInterval(this.timer)
				this.timer = setInterval(() =>{
					if(this.time === 0){
						clearInterval(this.timer)
					}else{
						this.time = this.time - 1
					}
				},1000)
			},
			handleLogoOff(){
				if(this.time <= 0){
					logoff().then(res => {
						this.show = false
						uni.$u.toast('注销成功');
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
						uni.reLaunch({
							url: '/pages/login/phoneLogin'
						})
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.logo-area {
		height: 446rpx;

		image {
			width: 222rpx;
			height: 226rpx;
		}

		text {
			letter-spacing: 7rpx;
		}
	}
	.pop{
		padding: 20rpx;
		font-size: 26rpx;
		.time{
			padding: 150rpx 0rpx;
			text-align: center;
			view:nth-child(1){
				margin-bottom: 20rpx;
				font-size: 80rpx;
				color: red;
			}
			view:nth-child(2){
				font-size: 28rpx;
				color: red;
			}
		}
		.btns{
			display: flex;
			align-items: center;
			justify-content: space-between;
			view{
				width: 48.5%;
				height: 80rpx;
				color: #fff;
				text-align: center;
				line-height: 80rpx;
			}
			view:nth-child(1){
				background-color: #ccc;
			}
			view:nth-child(2){
				background-color: $theme-color;
			}
		}
	}
</style>
