<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="通联收款认证" :showBack="true"></bc-title>
		<view class="content">
			<view class="title">
				<view class="num">1</view>
				<view class="text">联系业务员帮助认证</view>
			</view>
			<view class="item">
				联系号码：020-82258374
				<view class="icon">
					<image @click="handleClick(1)" src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/2bbe1efae0be4cdfb5251b4f9a17a6c1.png" mode=""></image>
					<image @click="handleClick(2)" src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/906be95498ff44cf84315ecae8aad6a6.png" mode=""></image>
				</view>
			</view>
			<!-- <view class="item" style="align-items: flex-start;">
				<view class="">
					微信二维码：
				</view>
				<view class="qr">
					<image src="" mode=""></image>
				</view>
			</view> -->
			<view class="title">
				<view class="num">2</view>
				<view class="text">自己认证</view>
			</view>
			<view class="item" @click="handleClick(3)">
				<view class="card">
					<view>个人认证</view>
					<view class="tip">(仅有身份证)</view>
				</view>
				<view class="icon">
					<u-icon name="arrow-right" color="#606266" size="40rpx"></u-icon>
				</view>
			</view>
			<view class="item" @click="handleClick(4)">
				<view class="card">
					<view>个体工商户</view>
					<view class="tip">(个体工商户认证)</view>
				</view>
				<view class="icon">
					<u-icon name="arrow-right" color="#606266" size="40rpx"></u-icon>
				</view>
			</view>
			<view class="item" @click="handleClick(5)">
				<view class="card">
					<view>企业</view>
					<view class="tip">(企业认证)</view>
				</view>
				<view class="icon">
					<u-icon name="arrow-right" color="#606266" size="40rpx"></u-icon>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
			}
		},
		onLoad() {
			uni.hideLoading()
		},
		methods: {
			handleClick(index){
				if(index === 1){
					uni.setClipboardData({
					    data: '020-82258374',
					    success: function () {
							uni.showToast({
								title:'复制成功',
								icon:'none'
							})
					    }
					})
				}else if(index === 2){
					uni.makePhoneCall({
						phoneNumber: '020-82258374',
					})
				}else if(index === 3){
					uni.showLoading({
						title: '加载中'
					});
					uni.navigateTo({
						url: "/pages/service/tlPay/personageApply"
					})
				}else if(index === 4){
					uni.showLoading({
						title: '加载中'
					});
					uni.navigateTo({
						url: "/pages/service/tlPay/firmApply?type=1"
					})
				}else if(index === 5){
					uni.showLoading({
						title: '加载中'
					});
					uni.navigateTo({
						url: "/pages/service/tlPay/firmApply?type=2"
					})
				}
			}
		}
	}
</script>

<style>
	page{
		background-color: #f8f8f8;
	}
</style>
<style lang="scss" scoped>
    .box{
		font-size: 26rpx;
		.content{
			padding: 20rpx 30rpx 20rpx 20rpx;
			.title{
				margin-top: 20rpx;
				display: flex;
				align-items: center;
				.num{
					margin-right: 20rpx;
					width: 50rpx;
					height: 50rpx;
					line-height: 50rpx;
					text-align: center;
					background-color: #f3bf6c;
					color: #fff;
					border-radius: 50%;
				}
				.text{
					font-weight: bold;
				}
			}
			.item{
				margin-top: 20rpx;
				margin-left: 70rpx;
				padding: 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				background-color: #fff;
				border-radius: 15rpx;
				box-shadow: 11rpx 11rpx 5rpx rgba(0, 0, 0, 0.1);
				.card{
					.tip{
						font-size: 22rpx;
						color: #ccc;
					}
				}
				.icon{
					display: flex;
					image{
						margin-left: 10rpx;
						width: 50rpx;
						height: 50rpx;
					}
				}
				.qr{
					flex: 1;
					image{
						width: 100%;
					}
				}
			}
		}
	}
</style>
