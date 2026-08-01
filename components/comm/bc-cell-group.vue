<template>
	<view class="bc-cell-group">
		<view class="bc-cell-title" v-if="title">
			{{title}}
		</view>
		<view class="bc-cell-content">
			<slot></slot>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			title: {
				type: String
			}
		}
	}
</script>

<style lang="scss">
	.bc-cell-group {
		.bc-cell-title {
			color: #909399;
			font-size: 24rpx;
			padding: 32rpx 24rpx 16rpx;
		}
		
		.bc-cell-content {
			padding-left: 30rpx;
			background: #FFFFFF;
		}
	}
</style>
