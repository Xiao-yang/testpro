<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" :style="{ 'height': `calc(100vh - ${statusBarHeight + 44}px)`}">
		<!-- <bc-title title="我的" :showBack="true"></bc-title> -->
		<view class="card_info">
			<view class="info">
				<view class="img">
					<image :src="user.company_image" mode=""></image>
				</view>
				<view class="text">
					<view class="name">
						{{user.user_company_name}}
					</view>
					<!-- <view class="approve" @click="handleApply">
						<view>
							我的身份认证
						</view>
					</view> -->
				</view>
			</view>
			<view class="brand">
				
			</view>
		</view>
		<view class="order">
			<view class="title">
				<view class="">
					我的订单
				</view>
				<!-- <view class="">
					查看全部
				</view> -->
			</view>
			<view class="menu">
				<view class="item" v-for="(item, index) in orderList" :key="index" @click="handleOrder(item.key)">
					<image :src="item.icon" mode=""></image>
					<text>{{item.name}}</text>
				</view>
			</view>
		</view>
        <view class="feature">
        	<view class="menu">
        		<view class="item" v-for="(item, index) in itemList" :key="index" @click="handleGo(item.id)">
        			<image :src="item.icon" mode=""></image>
        			<text>{{item.name}}</text>
        		</view>
        	</view>	
        </view>
 	</view>
</template>

<script>
	import {
	} from "@/api/mall.js"
	export default {
		data() {
			return {
				statusBarHeight: 0,
				itemList:[
					{id: 1, name: '我的储值卡', icon: '/static/icons/money.png'},
					{id: 2, name: '我的优惠券', icon: '/static/icons/yhq.png'},
					{id: 4, name: '冬储抵扣券', icon: '/static/icons/dkq.png'},
					{id: 3, name: '收货地址', icon: '/static/icons/address.png'}
				],
				orderList:[
					{key: 'all', name: '全部', icon: '/static/icons/ic_registration.png'},
					{key: 'pay', name: '待支付', icon: '/static/icons/ic_cashier_rec.png'},
					{key: 'deliver', name: '待发货', icon: '/static/icons/delivery.png'},
					{key: 'finish', name: '已完成', icon: '/static/icons/information.png'}
				],
				user: uni.getStorageSync('userInfo')
			}
		},
		created() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
		},
		methods: {
			handleOrder(key){
				uni.navigateTo({
					url: "/pages/mall/order/order?key=" + key
				})
			},
			handleGo(id){
				if(id === 1){
					uni.navigateTo({
						url: "/pages/mall/my/money/index"
					})
				}else if(id === 2){
					uni.navigateTo({
						url: "/pages/mall/my/coupon/index"
					})
				}else if(id === 3){
					uni.navigateTo({
						url: "/pages/mall/my/address/index"
					})
				}else if(id === 4){
					uni.navigateTo({
						url: "/pages/mall/my/money/activityCouponList"
					})
				}
			},
			handleApply(){
				uni.navigateTo({
					url: "/pages/mall/my/apply/detail"
				})
			}
		}
	}
</script>
<style lang="scss">
.box{
	width: 100%;
	background-color: #f0f3f8;
	.card_info{
		position: relative;
		width: 100%;
		height: 300rpx;
		background-color: #00a0ac;
		.info{
			margin-bottom: 50rpx;
			padding-left: 50rpx;
			display: flex;
			align-items: center;
			height: 140rpx;
			.img{
				margin-right: 20rpx;
				width: 120rpx;
				height: 120rpx;
				// background-color: #3c3f58;
				border-radius: 50%;
				image{
					width: 120rpx;
					height: 120rpx;
					border-radius: 50%;
				}
				background-image: url('/static/images/my/avatar.png');
				background-size: 100% 100%;
			}
			.text{
				font-size: 26rpx;
				color: #fff;
			}
			.approve{
				margin-top: 10rpx;
				view{
					display: flex;
					align-items: center;
					padding: 3rpx 20rpx;
					background-color: #fff;
					color: #00a0ac;
					font-size: 20rpx;
					border-radius: 20rpx;
					image{
						margin-right: 5rpx;
						width: 30rpx;
						height: 30rpx;
					}
				}
			}
		}
		.brand{
			position: absolute;
			left: 50%;
			bottom: 0;
			transform: translate(-50%, 0);
			height: 110rpx;
			width: 92%;
			background-color: #3c3f58;
			border-radius: 25rpx 25rpx 0rpx 0rpx;
		}
	}
	.order{
		padding: 20rpx 20rpx 0rpx;
		.title{
			padding: 12rpx 25rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			background-color: #fff;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			border-bottom: 1rpx solid #efefef;
			view:nth-child(1){
				font-size: 26rpx;
			}
			view:nth-child(2){
				font-size: 20rpx;
				color: #858585;
			}
		}
		.menu{
			padding: 30rpx 0rpx 0rpx 0rpx;
			display: flex;
			flex-wrap: wrap;
			background-color: #fff;
			border-radius: 0rpx 0rpx 20rpx 20rpx;
			
			.item {
				margin-bottom: 20rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				width: 25%;
				font-size: 20rpx;
				color: #595959;
			
				image {
					width: 55rpx;
					height: 55rpx;
					border-radius: 10%;
				}
			}
		}
	}
    
	.feature{
		padding: 20rpx;
		.menu{
			padding: 30rpx 0rpx 0rpx 0rpx;
			display: flex;
			flex-wrap: wrap;
			background-color: #fff;
			border-radius: 20rpx;
			
			.item {
				margin-bottom: 20rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				width: 25%;
				font-size: 20rpx;
				color: #595959;
			
				image {
					width: 60rpx;
					height: 60rpx;
					border-radius: 10%;
				}
			}
		}
	}
}
</style>
