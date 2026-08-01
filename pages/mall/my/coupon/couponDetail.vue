<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="优惠券详情" :showBack="true"></bc-title>
		
		<skeleton v-if="loading"></skeleton>
		<view v-else class="content">
			<view class="coupon">
				<view class="info">
					<view class="price" v-if="couponData.coupon.coupon_type === 1">
						￥{{couponData.coupon.coupon_amount}}
					</view>
					<view class="price" v-else-if="couponData.coupon.coupon_type === 2">
						折扣 {{couponData.coupon.coupon_discount}}%
					</view>
					<view class="price" v-else-if="couponData.coupon.coupon_type === 3">
						<view>
							{{couponData.coupon.coupon_amount}}<text style="font-size: 26rpx;">￥</text>
						</view>
					</view>
					<view class="price" v-else-if="couponData.coupon.coupon_type === 4">
						<view>
							￥{{couponData.coupon.coupon_amount}}
						</view>
						<view style="font-size: 28rpx;">
							每满{{couponData.coupon.coupon_limit_amount}}元减{{couponData.coupon.coupon_amount}}元
						</view>
					</view>
					<view class="tip" v-if="couponData.coupon.coupon_limit_amount > 0 && couponData.coupon.coupon_type !== 4">
						满{{couponData.coupon.coupon_limit_amount}}元可用
					</view>
					<view class="name">
						{{couponData.coupon.name}}
					</view>
				</view>
				<!-- <view class="btn" @click="handleGetCoupon(couponData.coupon.id)">
					领取
				</view> -->
			</view>
			<view class="cell">
 				<view class="">
 					优惠券类型:
 				</view>
 				<view class="text">
 					{{couponData.coupon.coupon_type === 1 ? '满减券' : couponData.coupon.coupon_type === 2 ? '折扣券' : couponData.coupon.coupon_type === 3 ? '固定优惠券' : '周期满减券'}}
 				</view>
 			</view>
			<view class="cell">
				<view class="">
					备注:
				</view>
				<view class="text">
					{{couponData.note}}
				</view>
			</view>
			<view class="cell">
				<view class="">
					有效期:
				</view>
				<view class="text">
					{{couponData.coupon.coupon_start_time}}至{{couponData.coupon.coupon_end_time}}
				</view>
			</view>
			<view class="coupon_list" v-if="couponData && couponData.coupon.relation_goods && couponData.coupon.relation_goods.length > 0">
				<view class="title">
					<view class="icon"></view>
					<view class="text">
						适用商品
					</view>
					<view class="icon"></view>
				</view>
				<view class="content">
					<view class="item" v-for="item in couponData.coupon.relation_goods" :key="item.goods_id" @click="handleGoods(item.goods_id)">
						<view class="image">
							<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" :lazy-load="true" mode="aspectFill"></image>
							<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
						</view>
						<view class="info">
							<view class="name bc-line-2">
								<text class="self" v-if="item.goods_owner && item.goods_owner == 18">自营</text>
								<text class="self1" v-if="item.label_info && item.label_info.b == 1">次日达</text>
								{{item.goods_name}}
							</view>
							<view class="price" style="color: red;">
								￥{{item.goods_sale_price}}
							</view>
							<view class="unit">
								<view class="">
									{{item.goods_unit ? (item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + '*' + (item.goods_unit_scale + item.goods_spec)) : ''}}
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="coupon_list" v-if="couponData && couponData.coupon.relation_shop && couponData.coupon.relation_shop.length > 0">
				<view class="title">
					<view class="icon"></view>
					<view class="text">
						适用商家
					</view>
					<view class="icon"></view>
				</view>
				<view class="content">
					<view class="item1" v-for="item in couponData.coupon.relation_shop" :key="item.id" @click="handleShop(item.id)">
						<view class="name bc-line-1"></view>
						<view class="phone">
							<view class="image">
								<image v-if="item.logo" :src="handleImgUrl(item.logo)" :lazy-load="true" mode="aspectFill"></image>
								<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
							</view>
							<view class="">
								<view class="bc-line-2">{{item.name}}</view>
								<!-- <view style="font-size: 24rpx;color: #666;padding-left: 5rpx;">
									( {{item.shop_type_info}} )
								</view> -->
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import skeleton from "./components/skeleton.vue"
	import {
		mallCouponUserRelationDetail
	} from '@/api/mall.js'
	export default {
		components:{
			skeleton
		},
		data() {
			return {
				couponData: {},
				loading: true
			}
		},
		onLoad(options) {
			this.getCouponDetail(options.id)
		},
		methods: {
			handleGetCoupon(id) {
				uni.showModal({
					title: '提示',
					content: '是否领取该优惠券',
					success: (res) => {
						if (res.confirm) {
							mallGetCoupon({
								coupon_id: id,
								note: ""
							}).then(res => {
								uni.$u.toast("领取成功！");
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			handleShop(id) {
				uni.navigateTo({
					url: "/pages/mall/home/shop/index?id=" + id
				})
			},
			handleGoods(id){
				uni.navigateTo({
					url: "/pages/mall/home/goods/goodsDetail?id=" + id
				})
			},
			getCouponDetail(id) {
				mallCouponUserRelationDetail({coupon_user_id: id}).then(res => {
					this.couponData = res
				}).catch(err => {
					uni.$u.toast(err.msg);
				}).finally(() =>{
			        this.loading = false
		        })
			}
		}
	}
</script>

<style>
	page {
		background-color: #f6f7f9;
	}
</style>
<style lang="scss">
	.box {
		width: 100%;

		.content {
			padding: 20rpx;
			font-size: 26rpx;
			.coupon{
				padding: 20rpx 30rpx;
				border: 1rpx solid #ef2a44;
				background-color: #fffbfa;
				border-radius: 20rpx;
				.info{
					padding: 50rpx 20rpx;
					text-align: center;
					// border-bottom: 1rpx dashed #ef2a44;
					.price{
						color: #ef2a44;
						font-size: 36rpx;
					}
					.name{
						margin-top: 15rpx;
						color: #666;
					}
					.tip{
 						font-size: 24rpx;
 						color: #ef2a44;
 					}
				}
				.btn{
					padding: 20rpx;
					margin: 40rpx 0rpx 20rpx;
					background-color: #ef2a44;
					color: #fff;
					text-align: center;
					border-radius: 10rpx;
				}
			}
			.cell{
				padding: 10rpx 20rpx 0rpx 20rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				font-size: 24rpx;
				color: #595959;
				.text{
					font-size: 20rpx;
				}
			}
			.coupon_list{
				.title {
					padding: 30rpx 0rpx 20rpx;
					display: flex;
					justify-content: center;
					align-items: center;
				
					.icon {
						width: 50rpx;
						height: 2rpx;
						background-color: #d9d9d9;
					}
				
					.text {
						margin: 0rpx 20rpx;
						font-size: 24rpx;
					}
				}
				
				.content:after { 
				  content: ''; 
				  width: 31.5%;
				}
				.content {
					padding: 0rpx 10rpx;
					display: flex;
					flex-wrap: wrap;
					justify-content: space-between;
				
					.item {
						width: 44.5vw;
						margin-bottom: 20rpx;
						border-radius: 10rpx;
										
						.image {
							width: 44.5vw;
							height: 44.5vw;
							image{
								width: 44.5vw;
								height: 44.5vw;
								border-radius: 10rpx 10rpx 0rpx 0rpx;
							}
						}
										
						.info {
							padding: 10rpx;
							display: flex;
							flex-direction: column;
							justify-content: space-between;
							height: 165rpx;
							background-color: #fff;
							border-radius: 0rpx 0rpx 10rpx 10rpx;
							.name {
								font-size: 24rpx;
								line-height: 35rpx;
								height: 70rpx;
								.self{
									padding: 0rpx 10rpx;
									color: #fff;
									font-size: 18rpx;
									margin-right: 10rpx;
									background-color: #ff5301;
									border-radius: 10rpx;
								}
								.self1{
									padding: 0rpx 10rpx;
									color: #fff;
									font-size: 18rpx;
									margin-right: 10rpx;
									background-color: #4ebf78;
									border-radius: 10rpx;
								}
							}
							.price{
								padding-bottom: 5rpx;
								border-bottom: 1rpx dashed #dddddd;
								font-size: 24rpx;
								line-height: 35rpx;
							}
							.unit{
								margin-top: 5rpx;
								display: flex;
								align-items: center;
								justify-content: space-between;
								font-size: 20rpx;
								color: #626262;
								line-height: 24rpx;
								height: 24rpx;
							}
						}
					}
					.item1 {
						margin-bottom: 20rpx;
						width: 100%;
					
						.name {
							padding: 10rpx 20rpx;
							background-color: #f1b1a7;
							font-size: 24rpx;
							color: #fff;
						}
					
						.phone {
							padding: 10rpx 20rpx;
							display: flex;
							background-color: #fff;
							border-radius: 0rpx 0rpx 10rpx 10rpx;
					
							.image {
								width: 90rpx;
								height: 90rpx;
								margin-right: 20rpx;
								border-radius: 10rpx;
								image{
									width: 90rpx;
									height: 90rpx;
								}
							}
						}
					}
				}
			}
		}
	}
</style>
