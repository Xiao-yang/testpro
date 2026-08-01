<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="权限管理" :showBack="true"></bc-title>
		<div class="content">
			<view class="btn" style="margin-bottom: 80rpx;" @click="handleClick(1)">
				<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20234007/16993212403193729101" mode=""></image>
				<text>角色设置</text>
			</view>
			<view class="btn" @click="handleClick(2)">
				<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20234007/16993212439411473981" mode=""></image>
				<text>用户设置</text>
			</view>
		</div>
	</view>
</template>

<script defer>
	export default {
		data() {
			return {
			};
		},
		onLoad() {
		},
		methods: {
			handleClick(index){
				if(index === 1){
					uni.navigateTo({
						url: "/pages/role/roleList"
					})
				}else{
					uni.navigateTo({
						url: "/pages/role/userList"
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		position: relative;
		width: 100%;
		height: 100vh;
		background-color: #f8f8f8;
		.content{
			position: absolute;
			left: 50%;
			top: 45%;
			transform: translate(-50%,-50%);
			.btn{
				padding: 50rpx 120rpx;
				background-color: #fff;
				border-radius: 50rpx;
				text-align: center;
				image{
					margin-bottom: 15rpx;
					width: 180rpx;
					height: 180rpx;
				}
				text{
					font-size: 28rpx;
				}
			}
			
		}
	}
</style>