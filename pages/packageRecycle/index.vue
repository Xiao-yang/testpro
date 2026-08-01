<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="包装回收管理" :showBack="true"></bc-title>
		<view class="content">
			<view class="img">
				<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/0caa108a90034c00827c857e49f79649.jpg" mode=""></image>
			</view>
			<view class="btn">
				<view class="top" @click="handleGo(1)">
					<view class="img">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/85cbde6fc6e84535a6a8e52179f82b4e.png" mode=""></image>
					</view>
					<view class="text">
						<view class="tip">
							农资经营者创建回收农药包装废弃物的台账
						</view>
					</view>
					<view class="next">
						<view class="title">
							废弃包装回收登记
						</view>
						<image src="@/static/next.png" mode=""></image>
					</view>
				</view>
				<view class="top bg" @click="handleGo(2)" >
					<view class="img">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/3cfe890d36f4429786c316c596b0a4d2.png" mode=""></image>
					</view>
					<view class="text">
						<view class="tip">
							农资经营者创建上交农药包装废弃物给处置单位的台账
						</view>
					</view>
					<view class="next">
						<view class="title">
							废弃包装去向登记
						</view>
						<image src="@/static/next.png" mode=""></image>
					</view>
				</view>
			</view>
			<view class="btns">
				<view class="top" @click="handleGo(3)">
					<view class="img">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/85cbde6fc6e84535a6a8e52179f82b4e.png" mode=""></image>
					</view>
					<view class="text">
						<view class="title">
							废弃包装回收记录
						</view>
					</view>
					<view class="next">
						<image src="@/static/next.png" mode=""></image>
					</view>
				</view>
				<view class="top bg" @click="handleGo(4)">
					<view class="img">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/3cfe890d36f4429786c316c596b0a4d2.png" mode=""></image>
					</view>
					<view class="text">
						<view class="title">
							废弃包装去向记录
						</view>
					</view>
					<view class="next">
						<image src="@/static/next.png" mode=""></image>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script defer>
	export default {
		data() {
			return {
			};
		},
		onLoad() {
		},
		onShow() {
			this.$forceUpdate()
		},
		methods: {
			handleGo(index){
				if(index === 1){
					uni.navigateTo({
						url: "/pages/packageRecycle/recycle/index"
					})
				}else if(index === 2){
					uni.navigateTo({
						url: "/pages/packageRecycle/dispose/index"
					})
				}else if(index === 3){
					uni.navigateTo({
						url: "/pages/packageRecycle/recycle/orderList"
					})
				}else if(index === 4){
					uni.navigateTo({
						url: "/pages/packageRecycle/dispose/orderList"
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		width: 100%;
		.content {
			width: 100%;
			.img{
				image{
					width: 100%;
					height: 350rpx;
				}
			}
			.btn{
				display: flex;
				justify-content: space-between;
				padding: 20rpx 10rpx;
				.top{
					margin-bottom: 20rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					flex-direction: column;
					width: 49%;
					border-radius: 50rpx;
					background: linear-gradient(90deg, #37dca5 6%, #37dca5 25%, #37dca5 45%, #37dca5 55%, #37dca5 94%);
					box-sizing: border-box;
					.img {
						display: flex;
						align-items: center;
						justify-content: center;
						width: 180rpx;
						height: 180rpx;
						image {
							width: 130rpx;
							height: 130rpx;
						}
					}
					.text{
						padding: 10rpx;
						flex: 1;
						color: #fff;
						text-align: center;
						.tip{
							font-size: 22rpx;
							font-weight: normal;
						}
						.title{
							font-size: 30rpx;
							font-weight: bold;
						}
					}
					.next{
						padding: 10rpx 10rpx 10rpx 0rpx;
						display: flex;
						justify-content: flex-end;
						align-items: center;
						width: 100%;
						background-color: rgba(0, 0, 0, .1);
						border-radius: 0rpx 0rpx 50rpx 50rpx;
						.title{
							padding: 10rpx;
							flex: 1;
							font-size: 25rpx;
							font-weight: bold;
							color: #fff;
							text-align: center;
						}
						image {
							width: 40rpx;
							height: 40rpx;
						}
					}
				}
				.bg{
					background: linear-gradient(90deg, #eead1a 6%, #eead1a 25%, #eead1a 45%, #eead1a 55%, #eead1a 94%);
				}
			}
		    .btns{
				padding: 0rpx 10rpx;
				.top{
					margin-bottom: 20rpx;
					padding: 10rpx 0rpx 10rpx 20rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					width: 100%;
					border-radius: 50rpx;
					background: linear-gradient(90deg, #37dca5 6%, #37dca5 25%, #37dca5 45%, #37dca5 55%, #37dca5 94%);
					box-sizing: border-box;
					.img {
						display: flex;
						align-items: center;
						justify-content: center;
						width: 140rpx;
						height: 140rpx;
						image {
							width: 90rpx;
							height: 90rpx;
						}
					}
					.text{
						margin-left: 20rpx;
						flex: 1;
						color: #fff;
						.tip{
							font-size: 20rpx;
							font-weight: normal;
						}
						.title{
							font-size: 33rpx;
							font-weight: bold;
						}
					}
					.next{
						image {
							width: 80rpx;
							height: 80rpx;
						}
					}
				}
				.bg{
					background: linear-gradient(90deg, #eead1a 6%, #eead1a 25%, #eead1a 45%, #eead1a 55%, #eead1a 94%);
				}
			}
		}
	}
</style>