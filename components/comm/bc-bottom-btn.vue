<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="fixed-bottom bc-white bc-text-white bc-p-20 bc-box-border" @click="submit" :style="{bottom: safeAreaBottom + 'rpx'}">
		<view class="bottom-btn bc-full bc-flex-center bc-radius-10">{{text}}</view>
		<view class="zhanwei" style="width: 100%" :style="{height:safeAreaBottom + 'rpx'}"></view>
	</view>
</template>

<script>
	export default {
		props: {
			text: {
				type: String,
				default: () => '提交'
			}
		},
		methods: {
			submit() {
				this.$emit('submit')
			}
		}
	}
</script>

<style lang="scss" scoped>
	.fixed-bottom {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 112rpx;
		z-index: 5;
	    border-top: 4rpx solid #f3f4f6;
		.bottom-btn {
			background-color: $btn-theme-color;
		}
		.zhanwei{
			position: fixed;
			bottom: 0;
			left: 0;
			background-color: #ffffff;
			z-index: 5;
		}
	}
</style>
