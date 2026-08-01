<template>
	<view class="boxs" @click="handleClose" v-if="show">
		<view class="pop" @click.stop>
		    <image v-if="type === 1" src="/static/images/tip.jpg" mode="widthFix"></image>
			<image v-else src="/static/zhiyin.png" mode="widthFix"></image>
			<view class="close" @click="handleClose">
				<u-icon name="close-circle-fill" color="#fff" size="60rpx"></u-icon>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			show: {
				type: Boolean,
				default: false
			},
			zIndex:{
				type: Number,
				default: 10075
			},
			type:{
				type: Number,
				default: 1
			}
		},
		data() {
			return {
				
			}
		},
		methods: {
			handleClose(){
				this.$emit("cancel");
			}
		}
	}
</script>

<style lang="scss" scoped>
	.boxs{
		position: fixed;
		left: 0;
		top: 0;
		width: 100vw;
		height: 100vh;
		background-color: rgba(0, 0, 0, 0.4);
		z-index: 10075;
		
		.pop{
			position: absolute;
			left: 50%;
			top: 50%;
			transform: translate(-50%,-50%);
			image{
				width: 70vw;
				display: block !important;
				background-color: #666666 !important;
				border-radius: 20rpx !important;
			}
			.close{
				position: absolute;
				right: -15rpx;
				top: -15rpx;
			}
		}
	}
    
</style>
