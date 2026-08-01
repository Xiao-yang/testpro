<template>
	<view class="bc-row-start bc-p-col-20" style="background: #fff;">
		<!-- <view class="bc-flex-1 bc-row-center bc-border-right bc-color-grey">
			<u-icon name="chat" :color="activeColor" size="40rpx"></u-icon>
			<text class="bc-m-l-10" @click="contact" style="font-size: 28rpx;">{{leftTitle}}</text>
		</view> -->
		<view class="bc-flex-1 bc-row-center bc-color-grey">
			<u-icon name="phone" :color="activeColor" size="40rpx"></u-icon>
			<text class="bc-m-l-10" @click="call" style="font-size: 28rpx;">拨打电话</text>
		</view>
	</view>
</template>

<script>
	export default {
		props:{
			leftTitle:{
				type:String,
				default:'联系卖家'
			}
		},
		data(){
			return {
				activeColor: this.$config.themeColor
			}
		},
		methods:{
			contact(){
				this.$emit('contact')
			},
			call(){
				this.$emit('call')
			}
		}
	}
</script>

<style>
</style>
