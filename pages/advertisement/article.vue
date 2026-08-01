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
				    <swiper-item v-for="(item, index) in articleData.img_list" :key="index" class="spitem">
					   <image @click="handleView(articleData.img_list, index)" :src="handleDetailImgUrl(item)" mode="aspectFit"></image>
				    </swiper-item>
				</swiper>
			</view>
			<view class="goods" @click="handleGoDetail(1, articleData.goods[0])" v-if="articleData.goods_list && articleData.goods_list.length > 0">
				<view class="img">
					<image v-if="articleData.goods_list[0].goods_image" :src="handleImgUrl(articleData.goods_list[0].goods_image)" mode=""></image>
					<image v-else src="/static/images/status/noimg.png" mode=""></image>
				</view>
				<view class="name">
					<view class="bc-line-1">{{articleData.goods_list[0].goods_name}}</view>
					<view class="">
						<text>￥</text>
						<text>{{articleData.goods_list[0].goods_sale_price}}</text>
					</view>
				</view>
				<view class="btn">
					<text style="margin-right: 5rpx;">立即购买</text>
					<u-icon name="arrow-right" color="#fff" size="24rpx"></u-icon>
				</view>
			</view>
			<view class="goods" @click="handleGoDetail(2, articleData.coupon[0])" v-if="articleData.coupon_list && articleData.coupon_list.length > 0">
			    <view class="img">
			    	<u-icon name="red-packet" color="#fff" size="40rpx"></u-icon>
			    </view>
				<view class="name">
					<view class="bc-line-1">{{articleData.coupon_list[0].name}}</view>
				</view>
				<view class="btn">
					<text>立即领取</text>
					<u-icon name="arrow-right" color="#fff" size="24rpx"></u-icon>
				</view>
			</view>
			<view class="other">
				<view class="title">
					{{articleData.title}}
				</view>
				<view class="text">
					{{articleData.video_note}}
				</view>
				<view class="time">
					{{articleData.c_time}}
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { shortVideoListDetail } from '@/api/advertisement.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				articleData: {}
			}
		},
		onLoad(options) {
			this.handleGetDetail(options.id)
		},
		methods: {
			handleGoDetail(type, id){
				if(type === 1){
					uni.navigateTo({
						url: "/pages/mall/home/goods/goodsDetail?id=" + id
					})
				}else if(type === 2){
					uni.navigateTo({
						url: "/pages/mall/home/coupon/couponDetail?id=" + id
					})
				}
			},
			handleView(arr, index){
				uni.previewImage({
					urls: arr,
					current: index
				});
			},
			handleGetDetail(id){
				shortVideoListDetail({
					video_id: id
				}).then(res=>{
					this.articleData = res
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style>
	page{
		background-color: #f8f8f8;
	}
</style>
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
			.goods{
				padding: 15rpx;
				display: flex;
				align-items: center;
				background-color: #ff4b6e;
				font-size: 22rpx;
				color: #fff;
				.img{
					background-color: #ff4b6e;
					border-radius: 5rpx;
					image{
						width: 80rpx;
						height: 80rpx;
						border-radius: 5rpx;
					}
				}
				.name{
					margin: 0rpx 45rpx 0rpx 15rpx;
					flex: 1;
					view:nth-child(2){
						// color: #ff4b6e;
					}
				}
				.btn{
					display: flex;
					align-items: center;
					font-size: 20rpx;
					// color: #666;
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