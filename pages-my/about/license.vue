<template>
	<view class="box">
		<bc-title :title="typeText" :showBack="true"></bc-title>
		<view class="content">
			<view class="img" :style="{'padding-top': urls.length > 1 ? '20rpx' : '200rpx'}">
				<image v-for="(item,index) in urls" :src="item" mode="widthFix" @click="handlePrv"></image>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				typeText: '营业执照',
				urls: [],
			};
		},
		onLoad(options) {
			this.typeText = options.title
			this.urls = JSON.parse(decodeURIComponent(options.url.replace(/%/g, '%25')))
		},
		methods: {
			handlePrv(){
				uni.previewImage({
					current: 0,
					urls: this.urls
				})
			}
		}
	}
</script>
<style lang="scss">
	.box {
		box-sizing: border-box;
		.img{
			width: 90%;
			margin: 0 auto;
			image{
				width: 100%;
			}
		}
	}
</style>
