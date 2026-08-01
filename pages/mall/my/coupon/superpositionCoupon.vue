<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="可叠加优惠券" :showBack="true"></bc-title>
		<view class="content">
			<view :class="['item1', item.status === -1 ? 'abandon' : '']" v-for="(item, index) in couponList" :key="item.id" @click="handleSelect(item, index)">
				<view class="name">
					<view class="price" v-if="item.coupon.coupon_type === 1">
						<text style="font-size: 30rpx;">￥</text>{{item.coupon.coupon_amount}}
					</view>
					<view class="price" v-else-if="item.coupon.coupon_type === 2">
						<text style="font-size: 30rpx;"></text>{{item.coupon.coupon_discount}}%
					</view>
					<view class="price" v-else-if="item.coupon.coupon_type === 3">
						<text style="font-size: 30rpx;">￥</text>{{item.coupon.coupon_amount}}
					</view>
					<view class="price" v-else-if="item.coupon.coupon_type === 4">
						<text style="font-size: 30rpx;">￥</text>{{item.coupon.coupon_amount}}
					</view>
					<view class="tip" v-if="item.coupon.coupon_type === 4">
						每满{{item.coupon.coupon_limit_amount}}元可用
					</view>
					<view class="tip" v-if="item.coupon.coupon_limit_amount > 0 && item.coupon.coupon_type !== 4">
						满{{item.coupon.coupon_limit_amount}}元可用
					</view>
					<view class="tip" v-if="item.coupon.coupon_max_amount > 0">
						最高可优惠{{item.coupon.coupon_max_amount}}元
					</view>
				</view>
				<view class="phone">
					<view class="text">
						<view class="bc-line-1">
							{{item.coupon.name}}
						</view>
						<view class="bc-line-1">
							{{item.coupon.coupon_type === 1 ? '满减券' : item.coupon.coupon_type === 2 ? '折扣券' : item.coupon.coupon_type === 3 ? '固定优惠券' : '周期满减券'}}
						    {{item.note ? `(${item.note})` : ''}}
						</view>
						<view class="">
							{{item.coupon.coupon_end_time}}过期
						</view>
					</view>
					<view class="btn">
						<view class="check" v-if="Index === index">
							<image src="/static/icons/check.png" mode=""></image>
						</view>
						<view class="check" v-else>
							<image src="/static/icons/no-check.png" mode=""></image>
						</view>
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus"></bc-loadmore>
		</view>
		<view class="btns" v-if="couponList.length > 0">
		    <view class="">
		    	<text>叠加优惠：</text>
				<text v-if="selectCoupon && selectCoupon.id">
					<text v-if="selectCoupon.coupon.coupon_type == 2">
						{{selectCoupon.coupon.coupon_discount}}%
					</text>
					<text v-else>
						<text style="font-size: 24rpx;">￥</text>{{selectCoupon.coupon.coupon_amount}}
					</text>
				</text>
				<text v-else><text style="font-size: 24rpx;">￥</text>0</text>
		    </view>
			<view class="" @click="handleCommit">
				{{selectCoupon.id ? '使用' : '不使用'}}
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mallCouponListByCompany
	} from "@/api/mall.js"
	export default {
		data() {
			return {
				statusBarHeight: 0,
				loadStatus: 'loading',
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					goods_id_list: [],
					goods_list: [],
					coupon_id: ""
				},
				couponList: [],
				couponId: '',
				Index: 0,
				selectCoupon: {}
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			const dataList = JSON.parse(uni.getStorageSync('pro_list'))
			this.params.goods_id_list = dataList.map(item => item.goods_id)
			this.params.goods_list = dataList.map(item => {
				return {
					goods_id: item.goods_id,
					goods_count: item.qty,
					original_price: Number(item.price)
				}
			})
			this.params.coupon_id = options.id
			this.couponId = options.couponId
			this.getCouponList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getCouponList()
			}, 100);
		},
		methods: {
			handleCommit(){
				if(this.Index === -1){
					var pages = getCurrentPages();
					var prevPage = pages[pages.length - 2];
					prevPage.$vm.selectSuperpositionCoupon({close: 111});
					uni.navigateBack()
				}else{
					var pages = getCurrentPages();
					var prevPage = pages[pages.length - 2];
					prevPage.$vm.selectSuperpositionCoupon(this.couponList[this.Index]);
					uni.navigateBack()
				}
			},
			handleSelect(item, index) {
				if(this.Index === index){
					this.Index = -1
					this.selectCoupon = {}
				}else{
					this.Index = index
					this.selectCoupon = item
				}
			},
			getCouponList() {
				this.loadStatus = 'loading'
				mallCouponListByCompany(this.params).then(res => {
					if (this.params.page == 1) {
						this.couponList = res
					} else {
						this.couponList = [...this.couponList, ...res]
					}
					if (this.couponList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					let Index = this.couponList.findIndex(item => item.id == this.couponId)
					if(Index !== -1){
						this.Index = Index
					}else{
						this.Index = 0
					}
					this.selectCoupon = this.couponList[this.Index]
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

		.select {
			padding: 0rpx 20rpx;
			box-sizing: border-box;
			display: flex;
			align-items: center;
			justify-content: center;
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 90rpx;
			box-sizing: border-box;
			background-color: #fff;
			z-index: 99;
		}

		.content {
			padding: 20rpx;
			
			.abandon{
				border: 1rpx solid #b5b5b5 !important;
				color: #b5b5b5 !important;
				
				.name{
					color: #b5b5b5 !important;
					border-right: 1rpx dashed #b5b5b5 !important;
				}
				.phone{
					.text {
						view:nth-child(1) {
							color: #b5b5b5 !important;
						}
					}
				}
			}

			.item1 {
				padding: 20rpx 0rpx;
				margin-bottom: 20rpx;
				display: flex;
				align-items: center;
				width: 100%;
				font-size: 24rpx;
				border: 1rpx solid #ef2a44;
				border-radius: 20rpx;
				background-color: #fffbfa;

				.name {
					padding: 0rpx 30rpx 0rpx 20rpx;
					color: #ef2a44;
					border-right: 1rpx dashed #ef2a44;
					text-align: center;
					width: 37%;

					.price {
						font-size: 36rpx;
					}

					.tip {
						font-size: 18rpx;
					}
				}

				.phone {
					padding: 0rpx 0rpx 0rpx 30rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					flex: 1;

					.text {
						flex: 1;

						view:nth-child(1) {
							margin-bottom: 10rpx;
							color: #ef2a44;
							font-size: 26rpx;
						}

						view:nth-child(2) {
							font-size: 18rpx;
						}
						view:nth-child(3) {
							font-size: 18rpx;
						}
					}

					.btn {
						display: flex;
					
						view {
							padding: 0rpx 20rpx 0rpx 0rpx;
						}
						.check{
							image{
								width: 40rpx;
								height: 40rpx;
							}
						}
					}
				}
			}
		}
		.btns {
			display: flex;
			align-items: center;
			justify-content: center;
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 120rpx;
			
			view:nth-child(1) {
				padding-left: 30rpx;
				width: 70%;
				height: 90rpx;
				line-height: 90rpx;
				background-color: #000;
				color: #fff;
				font-size: 26rpx;
				border-radius: 45rpx 0rpx 0rpx 45rpx;
			}
		
			view:nth-child(2) {
				width: 25%;
				height: 90rpx;
				line-height: 90rpx;
				text-align: center;
				background-color: #ef2a44;
				color: #fff;
				font-size: 26rpx;
				border-radius: 0rpx 45rpx 45rpx 0rpx;
			}
		}
	}
</style>