<template>
	<view class="box">
		<bc-title title="客户下单" rightBtn="选择商品" @rightClick="handleSelectGoods" :showBack="true"></bc-title>
		<view class="content">
			<view class="tab">
				<u-tabs :list="list1" @click="handleTab" lineWidth="150rpx" lineHeight="4rpx"></u-tabs>
			</view>
			
			<view class="btn">
				生成下单二维码
			</view>
		</view>
	</view>
</template>

<script defer>
	export default {
		data() {
			return {
				list1: [{
					name: '客户下单记录'
				},{
					name: '已处理的下单记录'
				}]
			}
		},
		onLoad() {
		},
		methods: {
			handleSelectGoods(){
				uni.navigateTo({
					url: "/pages/setting/selectGoods"
				})
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100%;
		background-color: #f8f8f8;

		.content {
			.tab{
				width: 100%;
				background-color: #fff;
			}
			.btn{
				padding: 15rpx 30rpx;
				position: fixed;
				bottom: 100rpx;
				right: 50rpx;
				font-size: 26rpx;
				background-color: #6cd12d;
				color: #fff;
				border-radius: 10rpx;
			}
		}
	}
</style>
