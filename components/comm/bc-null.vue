<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="bc-null">
		<bc-image src="/static/images/status/list-null.png" height="264rpx" width="400rpx"></bc-image>
		<text style="font-size: 28rpx;">{{text}}</text>
	</view>
</template>

<script>
	export default {
		props: {
			text: {
				type: String,
				default: '暂无数据'
			}
		},
		data() {
			return {
			}
		}
	}
</script>

<style lang="scss">
	.bc-null {
		text-align: center;
		padding: 120rpx 0;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		text{
			font-size: 24rpx;
		}
	}
</style>
