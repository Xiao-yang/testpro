<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="boxs" v-if="show" @click="handleClose" :style="{'z-index': zIndex}">
		<view @click.stop :class="mode === 'center' ? 'center' : 'bottom'">
			<slot></slot>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			show:{
				type: Boolean,
				default: false
			},
			mode: {
				type: String,
				default: () => 'bottom'
			},
			zIndex: {
				type: Number,
				default: 10075
			}
		},
		methods: {
			handleClose() {
				this.$emit('close', false)
			}
		}
	}
</script>

<style lang="scss">
	.boxs{
		position: fixed;
		left: 0;
		top: 0;
		width: 100vw;
		height: 100vh;
		background-color: rgba(0, 0, 0, 0.4);
		z-index: 10075;
		
		.center{
			position: absolute;
			left: 50%;
			top: 50%;
			transform: translate(-50%,-50%);
			background-color: #fff;
			border-radius: 20rpx;
		}
		.bottom{
			position: absolute;
			bottom: 0;
			left: 0;
			width: 100%;
			background-color: #fff;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
		}
	}
</style>
