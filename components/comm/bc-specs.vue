<template>
	<view class="bc-specs">
		<view class="bc-specs-item" v-for="(item,index) in list" :key="index" style="font-size: 24rpx;">
			{{item}}
		</view>
	</view>
</template>

<script>
	export default {
		name: 'BcSpecs',
		props: {
			text: {
				type: [Array,String],
				default: () => []
			}
		},
		computed: {
			list() {
				return Array.isArray(this.text) ? this.text.filter(el => el) : [this.text];
			}
		},
		data() {
			return {
			}
		}
	}
</script>

<style lang="scss">
	.bc-specs {
		
		&-item {
			display: inline-block;
			background: #f3f3f3;
			color: #999999;
			font-size: 24rpx;
			line-height: 1;
			padding: 4rpx 10rpx;
			border-radius: 4rpx;
			margin-right: 10rpx;
			margin-bottom: 10rpx;
		}
	}
</style>
