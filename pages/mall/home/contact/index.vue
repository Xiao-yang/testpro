<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="联系我们" :showBack="true" bgColor="#00a0ac" color1="#fff" color2="#fff" :border="false"></bc-title>
		<view class="content">
			<view class="bg">
				<view class="scan">
					<view class="img">
						<view class="border_1"></view>
						<view class="border_2"></view>
						<view class="border_3"></view>
						<view class="border_4"></view>
						<view class="img_item">
							<image :src="image_url" mode=""></image>
						</view>
					</view>
					<view class="tip">
						扫码联系我们
					</view>
					<view class="phone">
						联系电话：{{phone}}
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		memberDayDetail
	} from '@/api/mall.js'
	export default {
		data() {
			return {
				image_url: 'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/0d65fb2d2b3943af954ea07f29009932.jpg',
				phone: ''
			}
		},
		onLoad(options) {
			this.getActivityDetail(options.id)
		},
		methods: {
			getActivityDetail(id) {
				memberDayDetail({id}).then(res => {
					this.image_url = res.banner
					this.phone = res.desc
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
							left: 0;
							top: 0;
							width: 50rpx;
							height: 50rpx;
							border-top: 10rpx solid #00a0ac;
							border-left: 10rpx solid #00a0ac;
							border-radius: 20rpx 0rpx 0rpx;
						}
						.border_2{
							position: absolute;
							right: 0;
							top: 0;
							width: 50rpx;
							height: 50rpx;
							border-top: 10rpx solid #00a0ac;
							border-right: 10rpx solid #00a0ac;
							border-radius: 0rpx 20rpx 0rpx 0rpx;
						}
						.border_3{
							position: absolute;
							right: 0;
							bottom: 0;
							width: 50rpx;
							height: 50rpx;
							border-bottom: 10rpx solid #00a0ac;
							border-right: 10rpx solid #00a0ac;
							border-radius: 0rpx 0rpx 20rpx 0rpx;
						}
						.border_4{
							position: absolute;
							left: 0;
							bottom: 0;
							width: 50rpx;
							height: 50rpx;
							border-bottom: 10rpx solid #00a0ac;
							border-left: 10rpx solid #00a0ac;
							border-radius: 0rpx 0rpx 0rpx 20rpx;
						}
					}
					.tip{
						margin: 40rpx 0rpx 120rpx;
						font-size: 28rpx;
						color: #10a6b1;
					}
					.phone{
						margin-bottom: 120rpx;
						padding: 8rpx 20rpx;
						width: 75%;
						background-color: #00a0ac;
						color: #fff;
						font-size: 26rpx;
						text-align: center;
					}
				}
			}
		}
	}
</style>
