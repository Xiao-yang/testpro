<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="bc-full-x bc-rela">
		<image class="bc-abso noLoginIcon" src="/static/images/noLoginIcon.png" style="width: 304rpx; height: 294rpx;"></image>
		<text class="bc-f-w-5 bc-abso text">您未登录，请先登录</text>
		<view class="bc-abso btn" @click="login">立即登录</view>
	</view>
</template>

<script>
	export default {
		methods: {
			login() {
				this.$emit('login')
			}
		}
	}
</script>

<style lang="scss" scoped>
	.noLoginIcon,.text,.btn{
		left: 50%;
		transform: translateX(-50%);
	}
	.noLoginIcon{
		top: 119rpx;
	}
	.text{
		top: 446rpx;
	}
	.btn{
		width: 258rpx;
		line-height: 80rpx;
		background: linear-gradient(90deg,#6cd12d 100%, #54c418 100%);
		border-radius: 8rpx;
		font-size: 32rpx;
		color: white;
		font-weight: 500;
		text-align: center;
		top: 609rpx;
	}
</style>
