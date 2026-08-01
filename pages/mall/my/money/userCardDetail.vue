<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="我的储蓄卡详情" :showBack="true"></bc-title>
		<view class="content">
			<view class="card">
				<view class="name">
					<view class="">
						{{cardData.value_card_name}}
					</view>
					<view>
						<text style="font-size: 30rpx;">￥</text>{{cardData.available_amount}}
					</view>
				</view>
				<view class="price">
					<view class="">
						未使用本金
					</view>
					<view class="">
						<text style="font-size: 20rpx;">￥</text>{{cardData.unused_principal}}
					</view>
				</view>
				<view class="price">
					<view class="">
						未使用优惠
					</view>
					<view class="">
						<text style="font-size: 20rpx;">￥</text>{{cardData.unused_bonus}}
					</view>
				</view>
				<view class="time">
					<view class="text" v-if="cardData && cardData.c_time">
						有效期：长期有效<!-- {{cardData.c_time.split(" ")[0]}} - {{cardData.expire_time.split(" ")[0]}} -->
					</view>
				</view>
			</view>
			<view class="card_list" v-if="cardData && cardData.value_card && cardData.value_card.relation_goods && cardData.value_card.relation_goods.length > 0">
				<view class="title">
					<view class="icon"></view>
					<view class="text">
						适用商品
					</view>
					<view class="icon"></view>
				</view>
				<view class="content">
					<view class="item" v-for="item in cardData.value_card.relation_goods" :key="item.goods_id" @click="handleGoods(item.goods_id)">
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
			<view class="card_list" v-if="cardData && cardData.value_card && cardData.value_card.relation_shop && cardData.value_card.relation_shop.length > 0">
				<view class="title">
					<view class="icon"></view>
					<view class="text">
						适用商家
					</view>
					<view class="icon"></view>
				</view>
				<view class="content">
					<view class="item1" v-for="item in cardData.value_card.relation_shop" :key="item.id" @click="handleShop(item.id)">
						<view class="name bc-line-1"></view>
						<view class="phone">
							<view class="image">
								<image v-if="item.logo" :src="handleImgUrl(item.logo)" :lazy-load="true" mode="aspectFill"></image>
								<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
							</view>
							<view class="">
								<view class="bc-line-2">{{item.company_name}}</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mallUserValueCardDetail,
		mallValueCardDetail
	} from '@/api/mall.js'
	export default {
		data() {
			return {
				cardData: {},
			}
		},
		onLoad(options) {
			if(options.type){
				this.getCardDetail(options.id)
			}else{
				this.getUserCardDetail(options.id)
			}
		},
		methods: {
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
			getUserCardDetail(id) {
				mallUserValueCardDetail({user_value_card_id: id}).then(res => {
					this.cardData = res
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getCardDetail(id){
				mallValueCardDetail({value_card_id: id}).then(res => {
					this.cardData = res
				}).catch(err => {
					uni.$u.toast(err.msg);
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
			.card{
				position: relative;
				margin-bottom: 20rpx;
				padding: 20rpx 30rpx;
				width: 100%;
				border-radius: 15rpx;
				background-color: #fff;
				box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
				.name{
					padding-bottom: 15rpx;
					margin-bottom: 20rpx;
					display: flex;
					align-items: center;
					font-size: 28rpx;
					border-bottom: 1rpx solid #f0f0f0;
					view:nth-child(1){
						flex: 1;
					}
					view:nth-child(2){
						margin-left: 15rpx;
						color: #ff9500;
						font-size: 32rpx;
						font-weight: bold;
					}
				}
				.price{
					margin-bottom: 10rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					text-align: right;
					font-size: 24rpx;
					color: #757575;
				}
				.time{
					margin-top: 20rpx;
					.text{
						font-size: 22rpx;
						color: #757575;
					}
				}
			}
			
			.card_list{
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
