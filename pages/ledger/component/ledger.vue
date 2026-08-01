<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<view class="top" @click="handleClick2(1)">
			<view class="img">
				<image src="@/static/icons/icon2.png" mode=""></image>
			</view>
			<view class="text">
				<view class="title">
					{{title}}农药采购台账
				</view>
				<view class="btn" @click.stop="handleClick3(1)">
					去创建
				</view>
			</view>
			<view class="next">
				<image src="@/static/next.png" mode=""></image>
			</view>
		</view>
		<view class="top" @click="handleClick2(3)">
			<view class="img">
				<image src="@/static/icons/icon4.png" mode=""></image>
			</view>
			<view class="text">
				<view class="title">
					{{title}}农药采购退货台账
				</view>
				<view class="btn" @click.stop="handleClick3(2)">
					去创建
				</view>
			</view>
			<view class="next">
				<image src="@/static/next.png" mode=""></image>
			</view>
		</view>
		<view class="top" @click="handleClick2(2)">
			<view class="img">
				<image src="@/static/icons/icon1.png" mode=""></image>
			</view>
			<view class="text">
				<view class="title">
					{{title}}农药销售台账
				</view>
				<view class="btn" @click.stop="handleClick3(3)">
					去创建
				</view>
			</view>
			<view class="next">
				<image src="@/static/next.png" mode=""></image>
			</view>
		</view>
		<view class="top" @click="handleClick2(4)">
			<view class="img">
				<image src="@/static/icons/jz.png" mode=""></image>
			</view>
			<view class="text">
				<view class="title">
					{{title}}农药销售退货台账
				</view>
				<view class="btn" @click.stop="handleClick3(4)">
					去创建
				</view>
			</view>
			<view class="next">
				<image src="@/static/next.png" mode=""></image>
			</view>
		</view>
		<view class="top" @click="handleClick2(7)">
			<view class="img">
				<image src="@/static/icons/icon9.png" mode=""></image>
			</view>
			<view class="text">
				<view class="title">
					库存台账
				</view>
			</view>
			<view class="next">
				<image src="@/static/next.png" mode=""></image>
			</view>
		</view>
		<view class="top" @click="handleClick2(5)">
			<view class="img">
				<image src="@/static/icons/icon3.png" mode=""></image>
			</view>
			<view class="text">
				<view class="title">
					法律法规
				</view>
			</view>
			<view class="next">
				<image src="@/static/next.png" mode=""></image>
			</view>
		</view>
		<view class="top" @click="handleClick2(6)">
			<view class="img">
				<image src="@/static/icons/icon5.png" mode=""></image>
			</view>
			<view class="text">
				<view class="title">
					反馈建议
				</view>
			</view>
			<view class="next">
				<image src="@/static/next.png" mode=""></image>
			</view>
		</view>
	</view>
</template>

<script defer>
	export default {
		props: {
			title:{
			    type: String,
				default: ''
			}
		},
		data() {
			return {};
		},
		methods: {
			handleClick2(index) {
			    if(index === 1){
					this.$emit('handleClick',1)
				}else if(index === 2){
					this.$emit('handleClick',2)
				}else if(index === 3){
					this.$emit('handleClick',3)
				}else if(index === 4){
					this.$emit('handleClick',4)
				}else if(index === 5){
					this.$emit('handleClick',5)
				}else if(index === 6){
					this.$emit('handleClick',6)
				}else if(index === 7){
					uni.navigateTo({
						url: "/pages/ledger/gdView/InventoryLedger"
					})
				}
			},
			handleClick3(index){
				if(index === 1){
					this.pageSkipCheck(7, true, "/pages/home/purchase?btn=123")
				}else if(index === 2){
					uni.navigateTo({
						url: "/pages/order/purchaseRecord"
					})
				}else if(index === 3){
					this.pageSkipCheck(10, true, "/pages/home/sales?btn=123")
				}else if(index === 4){
					uni.navigateTo({
						url: "/pages/order/salesRecord"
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
	.box {
		box-sizing: border-box;
		// height: 100vh;
		.top{
			padding: 30rpx 0rpx 30rpx 30rpx;
			margin-bottom: 20rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			width: 100%;
			border-radius: 50rpx;
			box-shadow: 0rpx 0rpx 24rpx -14rpx;
			background: linear-gradient(90deg, #bfe7f8 6%, #8cd8f6 25%, #57c9f4 45%, #2dbdf2 55%, #00b0f0 94%);
			box-sizing: border-box;
			.img {
				display: flex;
				align-items: center;
				width: 120rpx;
				height: 120rpx;
				image {
					width: 120rpx;
					height: 120rpx;
				}
			}
			.text{
				margin-left: 20rpx;
				flex: 1;
				color: #fff;
				.tip{
					font-size: 24rpx;
					font-weight: normal;
				}
				.title{
					font-size: 33rpx;
					font-weight: bold;
				}
				.btn{
					margin-top: 10rpx;
					padding: 4rpx 30rpx;
					display: inline-block;
					font-size: 24rpx;
					background-color: rgba(191, 231, 248, .6);
					color: #fff;
					border-radius: 20rpx;
				}
			}
			.next{
				image {
					width: 80rpx;
					height: 80rpx;
				}
			}
		}
	}
</style>