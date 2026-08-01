<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="扫码申请认证" :showBack="true" bgColor="#00a0ac" color1="#fff" color2="#fff" :border="false"></bc-title>
		<view class="content">
			<view class="bg">
				<view class="scan">
					<view class="img">
						<view class="border_1"></view>
						<view class="border_2"></view>
						<view class="border_3"></view>
						<view class="border_4"></view>
						<view class="img_item">
							<canvas canvas-id="qrcode" style="width: 380rpx; height: 380rpx;"></canvas>
						</view>
					</view>
					<view class="tip">
						请使用支付宝扫码申请认证
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import uQRCode from '@/assets/js/uqrcode.js'
	import config from '@/api/config.js'
	import {
		wsMiniMerchantLoginAndRegisterView
	} from '@/api/pay.js'
	export default {
		data() {
			return {
			}
		},
		onLoad() {
			this.getPayQr()
		},
		methods: {
			getPayQr() {
				wsMiniMerchantLoginAndRegisterView({
					environment: '', // dev:测试 prod:生产
					company_id: uni.getStorageSync('userInfo').user_company_id,
				}).then(async res => {
					await uQRCode.make({
						canvasId: 'qrcode',
						componentInstance: this,
						text: res,
						size: uni.upx2px(380),
						margin: 20,
						backgroundColor: '#ffffff', //背景颜色
						foregroundColor: '#000000',
						fileType: 'jpg',
						correctLevel: uQRCode.defaults.correctLevel,
					}).then(res => {
						
					}).catch(err =>{
						uni.$u.toast('二维码生成失败，请重进页面刷新');
					})
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style>
	page {
		background-color: #f6f7f9;
	}
</style>
<style lang="scss">
	.box {
		width: 100%;

		.content {
			width: 100%;
			.bg{
				position: relative;
				width: 100%;
				height: 800rpx;
				background-image: url('https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/d98ebec965c640028fc49f06a7df99a0.png');
				background-size: 100% 100%;
				.scan{
					display: flex;
					align-items: center;
					flex-direction: column;
					position: absolute;
					left: 50%;
					top: 100rpx;
					transform: translate(-50%, 5%);
					width: 82%;
					background-color: #fff;
					border-radius: 40rpx;
					.img{
						position: relative;
						margin: 100rpx 0rpx 0rpx;
						width: 380rpx;
						height: 360rpx;
						background-color: #fff;
						.img_item{
							position: absolute;
							left: 50%;
							top: 50%;
							transform: translate(-50%,-50%);
							image{
								width: 300rpx;
								height: 300rpx;
							}
						}
						
						.border_1{
							position: absolute;
							left: -20rpx;
							top: -20rpx;
							width: 50rpx;
							height: 50rpx;
							border-top: 10rpx solid #00a0ac;
							border-left: 10rpx solid #00a0ac;
							border-radius: 20rpx 0rpx 0rpx;
						}
						.border_2{
							position: absolute;
							right: -20rpx;
							top: -20rpx;
							width: 50rpx;
							height: 50rpx;
							border-top: 10rpx solid #00a0ac;
							border-right: 10rpx solid #00a0ac;
							border-radius: 0rpx 20rpx 0rpx 0rpx;
						}
						.border_3{
							position: absolute;
							right: -20rpx;
							bottom: -20rpx;
							width: 50rpx;
							height: 50rpx;
							border-bottom: 10rpx solid #00a0ac;
							border-right: 10rpx solid #00a0ac;
							border-radius: 0rpx 0rpx 20rpx 0rpx;
						}
						.border_4{
							position: absolute;
							left: -20rpx;
							bottom: -20rpx;
							width: 50rpx;
							height: 50rpx;
							border-bottom: 10rpx solid #00a0ac;
							border-left: 10rpx solid #00a0ac;
							border-radius: 0rpx 0rpx 0rpx 20rpx;
						}
					}
					.tip{
						margin: 100rpx 0rpx 60rpx;
						font-size: 32rpx;
						font-weight: bold;
						color: #10a6b1;
					}
				}
			}
		}
	}
</style>
