<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="雪天盐业相关证书" :showBack="true"></bc-title>
		<view class="content">
			<view class="item" v-for="(item, index) in certificateList" :key="item.name" @click="handlePrv(index)">
				<view class="title">
					{{item.name}}
				</view>
				<view class="img">
					<image :src="item.url" mode=""></image>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				certificateList: [
					{name: '营业执照', url: 'https://static.suzi.com.cn/files/4d9ab6aea8694ab8b553eca1c52e0a39.png'},
					{name: '食品经营许可证', url: 'https://static.suzi.com.cn/files/553d33d1e1754383beeb76bd4eb2f3ad.png'},
					{name: '食盐定点批发企业证书', url: 'https://static.suzi.com.cn/files/b8d903a6fc26466ab03803813daebb65.png'},
					{name: '企业纳税信息', url: 'https://static.suzi.com.cn/files/ffcf54d2b3de4111b84f480897b6a9df.png'},
					{name: '其他', url: 'https://static.suzi.com.cn/files/3aed513c7839484dbb27fd2b2614f90f.png'}
				],
				prvList: []
			}
		},
		onLoad() {
			this.prvList = this.certificateList.map(item => item.url)
		},
		methods: {
			handlePrv(index){
				uni.previewImage({
					current: index,
					urls: this.prvList
				})
			}
		}
	}
</script>

<style>
	page {
		background-color: #f0f3f8;
	}
</style>
<style lang="scss" scoped>
	.box {
		padding: 20rpx;
		.content{
			width: 100%;
			.item{
				margin-bottom: 20rpx;
				width: 100%;
				background-color: #fff;
				.title{
					padding: 10rpx;
					font-size: 26rpx;
					font-weight: bold;
					width: 100%;
					border-bottom: 1rpx solid #f0f3f8;
				}
				.img{
					width: 100%;
					padding: 10rpx;
					image{
						width: 100%;
					}
				}
			}
		}
	}
</style>
