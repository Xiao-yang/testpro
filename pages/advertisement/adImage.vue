<template>
	<view class="box">
		<bc-title title="" :showBack="true"></bc-title>
		<view class="content">
			<view class="img">
				<swiper
				    style="width: 100%;height: 60vh;"
					autoplay
					indicator-dots
					circular
					indicator-color="rgba(255, 255, 255, .3)"
					indicator-active-color="#fff">
				    <swiper-item class="spitem">
					   <image @click="handleView(imageData.adImage)" :src="handleDetailImgUrl(imageData.adImage)" mode="aspectFit"></image>
				    </swiper-item>
				</swiper>
			</view>
			<view class="other">
				<view class="title">
					{{imageData.adName}}
				</view>
				<view class="text">
					{{imageData.adInfo}}
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				imageData: {
					adId: '',
					adName: '',
					adImage: '',
					adVideo: '',
					adInfo: '',
					adUrl: '',
					jumpType: '',
					jumpInfo: '',
					jumpTypeInfo: ''
				}
			}
		},
		onLoad(options) {
			this.imageData = JSON.parse(decodeURIComponent(options.res))
		},
		methods: {
			handleView(arr, index){
				uni.previewImage({
					urls: arr,
					current: index
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
    .box{
		.content{
			.img{
				background-color: #f8f8f8;
				image{
					width: 100%;
					height: 60vh;
				}
			}
			
			.other{
				padding: 20rpx;
				font-size: 26rpx;
				background-color: #fff;
				.title{
					font-weight: 500;
					color: #333;
				}
				.text{
					margin-top: 15rpx;
					font-size: 22rpx;
					color: #666;
				}
				.time{
					margin-top: 40rpx;
					font-size: 20rpx;
					color: #666;
				}
			}
		}
	}
</style>