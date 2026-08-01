<template>
	<view class="pay_box">
		<bc-popup :zIndex="999" mode="bottom" :show="showPayType" :round="1" @close="handleClose1">
			<view class="pop">
				<view class="pay_info" v-if="showPayInfo">
					<view class="price">
						￥{{orderPrice}}
					</view>
					<view class="order">
						订单编号：{{orderNo}}
					</view>
				</view>
				<view class="pay_type">
					<view class="top" @click="handleClickPayType(3)">
						<view class="img">
							<image src="@/static/icons/wy.png" mode=""></image>
						</view>
						<view class="text" style="color: #ccc;">
							<view class="">
								网银支付
							</view>
							<view class="">
								支持各大银行借记卡
							</view>
						</view>
					</view>
					<view class="top" @click="handleClickPayType(1)" v-if="isPDA">
						<view class="img">
							<image src="@/static/icons/zfb_pay.png" mode=""></image>
						</view>
						<view class="text">
							<view class="">
								支付宝支付
							</view>
							<view class="">
								打开支付宝APP扫码支付
							</view>
						</view>
					</view>
					<view class="top" @click="handleClickPayType(2)" v-if="isPDA">
						<view class="img">
							<image src="@/static/icons/wx_pay.png" mode=""></image>
						</view>
						<view class="text">
							<view class="">
								微信支付
							</view>
							<view class="">
								打开微信APP扫码支付
							</view>
						</view>
					</view>
					<view class="top" @click="handleClickPayType(4)" v-if="!isPDA">
						<view class="img">
							<image src="@/static/icons/zfb_app_pay.png" mode=""></image>
						</view>
						<view class="text">
							<view class="">
								支付宝支付
							</view>
							<view class="">
								支付宝APP快捷支付
							</view>
						</view>
					</view>
					<view class="top" @click="handleClickPayType(5)" v-if="!isPDA">
						<view class="img">
							<image src="@/static/icons/wx_app_pay.png" mode=""></image>
						</view>
						<view class="text">
							<view class="">
								微信支付
							</view>
							<view class="">
								微信APP快捷支付
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="pops1_btn">
				<view @click="handleNoPay">暂不付款</view>
				<view @click="handlePaySuccess" v-if="showPayBtn">我已支付</view>
			</view>
		</bc-popup>
		<view class="pops" v-show="showQr">
			<view class="main_box" @click.stop>
				<view class="title">
					{{qrType === 1 ? '请使用支付宝扫码支付' : qrType === 2 ? '请使用微信扫码支付' : qrType === 3 ? '请复制链接到电脑端浏览器进行支付': '支付结果查询中..'}}
				</view>
				<view class="tip" v-if="qrType === 3">
					单号: {{orderNo}}
				</view>
				<view class="tip">
					应付金额: {{orderPrice}} 元
				</view>
				<view class="pay_url" v-if="qrType === 3" @click.stop="copyText(payUrl)">
					<text>{{payUrl}}</text>
					<text>点击复制链接</text>
				</view>
				<view style="padding: 50rpx;" v-else-if="qrType === 4 || qrType === 5">
					<image style="width: 70rpx;height: 70rpx;" src="/static/loading.gif" mode=""></image>
				</view>
				<canvas canvas-id="qrcode" style="width: 400rpx; height: 400rpx;" v-else></canvas>
				<view class="tip" v-if="qrType === 1 || qrType === 2">
					{{payTip}}
				</view>
				<view class="tip" v-if="qrType === 3">
					推荐使用谷歌浏览器打开
				</view>
				<view class="main_box_close" @click="handleClose">
					<u-icon name="close" color="#fff" size="45rpx"></u-icon>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import uQRCode from '@/assets/js/uqrcode.js'
	import {
		systemConfigVal,
		wsMerchantMallOrderPayUrlView,
		mallOrderPayByWs
	} from "@/api/pay.js"
	import {
		mallPayByAllinCreate,
		mallPayByAllinOnlineCreate,
		mallPayByMgCreate,
		mallPayByMgCreateApp
	} from "@/api/mall.js"
	
	export default {
		props: {
			showPayInfo: {
				type: Boolean,
				default: false
			},
			showPayType: {
				type: Boolean,
				default: false
			},
			orderPrice: {
				type: [String, Number],
				default: ''
			},
			orderNo: {
				type: String,
				default: ''
			},
			orderId: {
				type: [String, Number],
				default: ''
			}
		},
		data() {
			return {
				showQr: false,
				newPayType: '0', // 0通联 1网商
				qrType: 1,
				showPayBtn: false,
				payTip: '请扫码',
				payUrl: '',
				Timer: null,
				isPDA: true
			};
		},
		created() {
			this.isPDA = uni.getStorageSync('isPDA')
		},
		beforeDestroy() {
		    clearInterval(this.Timer)
		},
		methods: {
			handleClickPayType(index){
				systemConfigVal({
					key: 'payment_channel'
				}).then((res) =>{
					this.newPayType = res
					this.handleNewPay(index)
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			handleNewPay(index){
				// 判断是否为网银支付
				if(index === 3){
					uni.$u.toast('暂不支持网银支付，请选择微信或支付宝支付');
					// this.handleWyPay(index)
					return
				}
				// 判断是否为调起app支付，调用扫码富app支付接口
				if(index === 4 || index === 5){
					this.handleSmfPayApp(index)
					return
				}
				// 判断是通联还是网商支付
				if(this.newPayType == '0'){ // 0通联 1网商
					this.handleTlPay(index)
				}else if(this.newPayType == '1'){ // 网商判断是支付宝还是微信
					if(index === 1){ // 支付宝
						this.handleWsZfbPay(index)
					}else{ // 微信
						this.handleTlPay(index)
					}
				}else if(this.newPayType == '2'){
					this.handleSmfPay(index)
				}else{
					this.handleTlPay(index)
				}
			},
			// 扫码富微信支付宝app支付
			handleSmfPayApp(index){
				uni.showLoading({
					title: '正在调起' + (index === 4 ? '支付宝APP支付' : '微信APP支付'),
					mask: true
				});
				mallPayByMgCreateApp({
					order_id: this.orderId,
					pay_amount: this.orderPrice
				}).then((res) =>{
					uni.hideLoading();
					this.showPayBtn = true
					if(index === 4){
						let alipayUrl = null;
						// ios用alipay://协议，安卓用alipays://协议
						if (uni.getSystemInfoSync().platform == "ios") {
						    alipayUrl = 'alipay://platformapi/startapp?appId=2021004153650597';
						}else{
						    alipayUrl = 'alipays://platformapi/startapp?appId=2021004153650597';
						}
						let params = encodeURIComponent(`?orderNo=${res.orderNo}&orderPrice=${this.orderPrice}`)
						alipayUrl = `${alipayUrl}&page=pages/index/pay${params}`
						plus.runtime.openURL(alipayUrl, (err) => {
                            console.error('跳转失败:', err);
                        });
						
						setTimeout(() =>{
							// 支付回调
							this.qrType = index
							this.showQr = true
							this.showPayBtn = true
							this.Timer = setInterval(() => {
								this.updatePay()
							}, 1000)
						},500)
					}else{
						console.log('微信支付');
						// #ifdef APP-PLUS
						plus.share.getServices(
							(services) => {
								// 1. 查找微信分享服务对象
								let weixinService = null;
								for (let i = 0; i < services.length; i++) {
									if (services[i].id === 'weixin') {
										weixinService = services[i];
										break;
									}
								}
						
								// 2. 判断是否找到微信服务
								if (weixinService) {
									// 3. 调用拉起小程序
									weixinService.launchMiniProgram({
											id: 'gh_f681f63015e6', // 小程序原始ID（以 gh_ 开头）[citation:8]
											path: `pages/bxtPay/pay?source=app&orderNo=${res.orderNo}`, // 打开的页面路径，可携带参数如 ?id=123
											type: 0, // 0-正式版；1-测试版；2-体验版[citation:3][citation:5]
										},
										(result) => {
											let testData = JSON.parse(result)
											if(testData && testData.status){
												if(testData.status === 'success'){
													this.qrType = index
													this.showQr = true
													this.showPayBtn = true
													this.Timer = setInterval(() => {
														this.updatePay()
													}, 1000)
												}else{
													uni.$u.toast('支付失败');
												}
											}else{
												this.qrType = index
												this.showQr = true
												this.showPayBtn = true
												this.Timer = setInterval(() => {
													this.updatePay()
												}, 1000)
											}
										},
										(error) => {
											uni.$u.toast(error.message);
										}
									);
								} else {
									uni.$u.toast('未安装微信或未配置分享');
								}
							},
							(error) => {
								uni.$u.toast('获取分享服务失败');
							}
						);
						// #endif
					}
				}).catch(err =>{
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
			// 通联支付宝微信支付
			handleTlPay(index){
				uni.showLoading({
					title: '正在生成付款码',
					mask: true
				});
				mallPayByAllinCreate({
					order_id: this.orderId,
					pay_amount: this.orderPrice,
					pay_note: "",
					pay_type: index === 1 ? "A01" : "W01" // W01微信， A01支付宝
				}).then(async (res) =>{
					uni.hideLoading();
					if(!res.pay_url){
						uni.$u.toast('生成付款码失败，请重试');
						return 
					}
					this.qrType = index
					this.showQr = true
					this.showPayBtn = true
					await uQRCode.make({
						canvasId: 'qrcode',
						componentInstance: this,
						text: res.pay_url,
						size: uni.upx2px(400),
						margin: 20,
						backgroundColor: '#ffffff', //背景颜色
						foregroundColor: '#000000',
						fileType: 'jpg',
						correctLevel: uQRCode.defaults.correctLevel,
					}).then(res => {
						this.Timer = setInterval(() => {
							this.updatePay()
						}, 1000)
					}).catch(err =>{
						uni.$u.toast(err.msg);
					})
				}).catch(err =>{
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
			// 新接网商支付宝支付
			handleWsZfbPay(index){
				uni.showLoading({
					title: '正在生成付款码',
					mask: true
				});
				wsMerchantMallOrderPayUrlView({
					order_id: this.orderId,
					environment: ""
				}).then(async (res) =>{
					uni.hideLoading();
					if(!res){
						uni.$u.toast('生成付款码失败，请重试');
						return 
					}
					this.qrType = index
					this.showQr = true
					this.showPayBtn = true
					await uQRCode.make({
						canvasId: 'qrcode',
						componentInstance: this,
						text: res,
						size: uni.upx2px(400),
						margin: 20,
						backgroundColor: '#ffffff', //背景颜色
						foregroundColor: '#000000',
						fileType: 'jpg',
						correctLevel: uQRCode.defaults.correctLevel,
					}).then(res => {
						this.Timer = setInterval(() => {
							this.updatePay()
						}, 1000)
					}).catch(err =>{
						uni.$u.toast(err.msg);
					})
				}).catch(err =>{
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
			// 扫码富
			handleSmfPay(index){
				uni.showLoading({
					title: '正在生成付款码',
					mask: true
				});
				mallPayByMgCreate({
					order_id: this.orderId,
					pay_amount: this.orderPrice
				}).then(async (res) =>{
					uni.hideLoading();
					if(!res.pay_url){
						uni.$u.toast('生成付款码失败，请重试');
						return 
					}
					this.qrType = index
					this.showQr = true
					this.showPayBtn = true
					await uQRCode.make({
						canvasId: 'qrcode',
						componentInstance: this,
						text: res.pay_url,
						size: uni.upx2px(400),
						margin: 20,
						backgroundColor: '#ffffff', //背景颜色
						foregroundColor: '#000000',
						fileType: 'jpg',
						correctLevel: uQRCode.defaults.correctLevel,
					}).then(res => {
						this.Timer = setInterval(() => {
							this.updatePay()
						}, 1000)
					}).catch(err =>{
						uni.$u.toast(err.msg);
					})
				}).catch(err =>{
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
			// 网银支付
			handleWyPay(index){
				uni.showLoading({
					title: '正在生成支付链接',
					mask: true
				});
				mallPayByAllinOnlineCreate({
					order_id: this.orderId,
					pay_amount: this.orderPrice
				}).then((res) =>{
					uni.hideLoading();
					this.qrType = index
					this.showQr = true
					this.showPayBtn = true
					this.payUrl = res.data
					this.Timer = setInterval(() => {
						this.updatePay()
					}, 3000)
				}).catch(err =>{
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
			handlePaySuccess(){
				uni.showLoading({
					title: '查询中...',
					mask: true
				});
				mallOrderPayByWs({order_id: this.orderId}).then(res =>{
					uni.hideLoading();
					if(res.code === 2){
						uni.showToast({
							title: '已支付',
							icon: 'success',
							duration: 1500
						})
						this.$emit('update:showPayType', false)
						this.$emit('paySuccess');
					}else{
						uni.$u.toast('订单还未完成支付');
					}
				}).catch(err =>{
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
			updatePay(){
				console.log('支付中');
				mallOrderPayByWs({order_id: this.orderId}).then(res =>{
					// // 支付成功状态码为2
					if(res.code === 2){
						clearInterval(this.Timer)
						uni.showToast({
							title: '已完成支付',
							icon: 'success',
							duration: 1500
						})
						this.payTip = '已支付'
						this.showQr = false
						this.$emit('update:showPayType', false)
						this.$emit('paySuccess');
					}else{
						this.payTip = '支付中'
					}
				}).catch(err =>{
					clearInterval(this.Timer)
					uni.$u.toast(err.msg);
				})
			},
			handleClose() {
				clearInterval(this.Timer)
				this.showQr = false
				this.payTip = '请扫码'
			},
			handleClose1() {
				this.$emit('update:showPayType', false)
			},
			copyText(text) {
				this.$copyText(text).then(res => {
					uni.$u.toast("复制成功")
				})
			},
			handleNoPay(){
				uni.showModal({
					title: '提示',
					content: '订单未完成支付，是否取消支付？',
					cancelText: '确认取消',
					confirmText: '继续支付',
					success: (res) => {
						if (res.confirm) {
							console.log('取消');
						}else{
							this.showQr = false
							this.$emit('update:showPayType', false)
							this.payTip = '请扫码'
							clearInterval(this.Timer)
							this.$emit('payCancel');
						}
					}
				});
			}
		}
	};
</script>


<style lang="scss" scoped>
	.pay_box{
		.pop{
			padding: 20rpx 20rpx;
			font-size: 26rpx;
			.pay_info{
				padding-bottom: 20rpx;
				text-align: center;
				font-size: 40rpx;
				font-weight: bold;
				.order{
					font-size: 22rpx;
					font-weight: normal;
					color: #6474a9;
				}
				border-bottom: 1rpx solid #eff3f8;
			}
			.pay_type{
				.top{
					margin-top: 20rpx;
					padding: 15rpx 20rpx;
					display: flex;
					align-items: center;
					width: 100%;
					border-radius: 20rpx;
					box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
					border: 2px solid #e2e8f0;
					.img{
						display: flex;
						align-items: center;
						justify-content: center;
						width: 100rpx;
						height: 100rpx;
						background-color: #f8fafc;
						border-radius: 20rpx;
						image{
							padding: 10rpx;
							width: 60rpx;
							height: 60rpx;
						}
					}
					.text{
						margin-left: 25rpx;
						flex: 1;
						view:nth-child(1){
							margin-bottom: 2rpx;
							font-size: 26rpx;
							font-weight: 500;
						}
						view:nth-child(2){
							font-size: 18rpx;
							color: #64748b;
						}
					}
				}
			}
		}
		.pops1_btn{
			margin: 20rpx 0rpx 30rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 24rpx;
			view{
				margin: 0rpx 10rpx;
				padding: 6rpx 30rpx;
				border-radius: 30rpx;
				background-color: #cdcdcd;
				color: #fff;
			}
			view:nth-child(2){
				background-color: #07c160;
				color: #fff;
			}
		}
		.pops {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background-color: rgba(0, 0, 0, 0.6);
			z-index: 10076;
			.main_box {
				padding: 50rpx 40rpx 20rpx;
				box-sizing: border-box;
				position: fixed;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				width: 75%;
				background-color: #fff;
				border-radius: 50rpx;
				.tip{
					font-size: 26rpx;
				}
				.title{
					margin-bottom: 5rpx;
					font-size: 26rpx;
					font-weight: 700;
					text-align: center;
				}
				.pay_url{
					margin: 30rpx 0rpx;
					padding: 20rpx 15rpx;
					width: 100%;
					font-size: 26rpx;
					border-radius: 10rpx;
					background-color: #edf2fa;
					word-wrap: break-word;
					text:nth-child(2){
						margin-left: 10rpx;
						display: inline-block;
						color: #6fcb28;
					}
				}
				.main_box_close{
					padding: 10rpx;
					position: absolute;
					left: 50%;
					bottom: -100rpx;
					transform: translate(-50%,0);
					border-radius: 50%;
					border: 1rpx solid #fff;
				}
			}
		}
	}
</style>