<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="邀好友 赚福利" :showBack="true"></bc-title>
		<view class="content">
			<view class="title ">
				<image src="https://static.suzi.com.cn/files/fadc201a86fa42edab8bb0ebc199d922.png" mode="widthFix"></image>
			</view>
			<view class="item">
				<view class="qr" v-if="isSuccess === 'success'">
					<QrCode ref="qrcode" onval :val="qrUrl" :size="300"
						:load-make="true" icon="/static/Logo_new.png" :icon-size="55" :onval="true" :src="imageUrl"
						background="#f8f8f8" @result="handleQr" :showLoading="false"></QrCode>
				</view>
				<view class="text">
					推广号码 <text>{{phone}}</text>
				</view>
				<view class="tip">
					微信扫描二维码进行推广
				</view>
				<view class="btn" @click="handleSave">
					<u-icon name="download" color="#c2130e" size="45rpx"></u-icon>
					<text>保存到相册</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import QrCode from '@/components/tki-qrcode/tki-qrcode.vue'
	export default {
		components: {
			QrCode,
		},
		data() {
			return {
				qrUrl: '',
				imageUrl: '',
				isSuccess: 'loading',
				phone: ''
			}
		},
		onLoad() {
			this.getActivityDetail()
			this.phone = uni.getStorageSync('userInfo').user_mobile
		},
		methods: {
			handleQr(item) {
				this.imageUrl = item
				uni.hideLoading();
				if(this.imageUrl){
					this.isShow = true
				}
			},
			handleSave() {
				uni.showLoading({
					title: '保存中',
					mask: true
				});
				const ref = this.$refs['qrcode'];
				ref._saveCode({
					success: res => {
						uni.hideLoading();
						uni.showToast({
							icon: 'success',
							title: '保存成功'
						});
					},
					fail: err => {
						uni.hideLoading();
						uni.showToast({
							icon: 'none',
							title: JSON.stringify(err)
						});
					}
				});
			},
			getActivityDetail(id) {
				this.isSuccess = 'loading'
				uni.showLoading({
					title: '二维码生成中',
					mask: true
				});
				setTimeout(() =>{
					this.isSuccess = 'success'
					this.qrUrl = 'https://erp.tevv.com.cn/publicize/?reference_phone=' + this.phone
				},300)
			},
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		width: 100vw;
		height: 100vh;
		background-image: url('https://static.suzi.com.cn/files/8ac10f5c382a49389c493de522e6a5a5.jpg');
		background-size: 100% 100%;

		.content {
			padding: 40rpx 80rpx 20rpx;
			.title{
				margin-bottom: 30rpx;
				width: 100%;
				image{
					width: 100%;
				}
			}
			
			.item{
				padding: 50rpx 40rpx 30rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				background-color: #fff;
				border-radius: 20rpx;
				.text{
					margin: 10rpx 0rpx 20rpx;
					font-size: 28rpx;
					font-weight: bold;
					text{
						color: #dc3f11;
					}
				}
				.tip{
					font-size: 25rpx;
				}
				.btn{
					margin-top: 10rpx;
					display: flex;
					align-items: center;
					font-size: 24rpx;
					font-weight: bold;
					color: #dc3f11;
				}
			}
		}
	}
</style>
