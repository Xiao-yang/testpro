<template>
	<u-popup v-model="isShow" mode="center" :border-radius="16" :length="600">
		<view class="conetnt">
			<view class="header">
				商品库存不足
			</view>
			<view class="info">
				订单中的商品都卖光啦，再看看其他商品吧~
			</view>
			<view class="footer-botton theme-footer-botton" @click="isShow = false">
				知道了
			</view>
		</view>
	</u-popup>
</template>

<script>
	export default {
		data() {
			return {}
		},
		props: {
			value: Boolean
		},
		computed: {
			isShow: {
				get() {
					return this.value
				},
				set(val) {
					this.$emit('input', val)
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.conetnt {
		padding: 48rpx;
		
		.header {
			text-align: center;
			font-size: 36rpx;
			font-weight: bold;
			padding-bottom: 32rpx ;
		}

		.info {
			font-size: 30rpx;
			padding-bottom: 48rpx;
		}

		.footer-botton {
			height: 80rpx;
			border-radius: 8rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 32rpx;
			background-color: $theme-color;
			color: #FFFFFF;
			font-weight: bold;
		}
	}
</style>
