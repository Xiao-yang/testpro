<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="申请状态" :showBack="true"></bc-title>
		<view class="content">
			<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/e9465f4516064f3487e44afec3193c93.png" mode=""></image>
			<text>已申请，审核中...</text>
		</view>
 	</view>
</template>

<script>
	import {
		mallEntryApplyDetail,
		mallEntryApplyUpdate
	} from "@/api/mall.js"
	export default {
		data() {
			return {
			}
		},
		created() {
		},
		methods: {
			
		}
	}
</script>
<style>
	page{
		background-color: #f6f7f9;
	}
</style>
<style lang="scss" scoped>
.box{
	width: 100%;
	.content{
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		width: 100%;
		image{
			margin-bottom: 40rpx;
			padding-top: 200rpx;
			width: 160rpx;
			height: 160rpx;
		}
		text{
			font-size: 26rpx;
			text-align: center;
		}
	}
}
</style>
