<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="领券专区" :showBack="true"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search shape="square" v-model="params.keyword" @change="handleChange" @custom="handleSearch"
				@search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(110rpx)`}">
			<view class="item1" v-for="item in couponList" :key="item.id" @click="handleGoDetail(item.id)">
				<view class="name">
					<view class="price" v-if="item.coupon_type === 1">
						<text style="font-size: 30rpx;">￥</text>{{item.coupon_amount}}
					</view>
					<view class="price" v-else-if="item.coupon_type === 2">
						<text style="font-size: 30rpx;"></text>{{item.coupon_discount}}%
					</view>
					<view class="price" v-else-if="item.coupon_type === 3">
						<text style="font-size: 30rpx;">￥</text>{{item.coupon_amount}}
					</view>
					<view class="price" v-else-if="item.coupon_type === 4">
						<text style="font-size: 30rpx;">￥</text>{{item.coupon_amount}}
					</view>
					<view class="tip" v-if="item.coupon_type === 4">
						每满{{item.coupon_limit_amount}}元可用
					</view>
					<view class="tip" v-if="item.coupon_limit_amount > 0 && item.coupon_type !== 4">
						满{{item.coupon_limit_amount}}元可用
					</view>
					<view class="tip" v-if="item.coupon_max_amount > 0">
						最高可优惠{{item.coupon_max_amount}}元
					</view>
				</view>
				<view class="phone">
					<view class="text">
						<view class="">
							{{item.name}}
						</view>
						<view class="">
							{{item.coupon_type === 1 ? '满减券' : item.coupon_type === 2 ? '折扣券' : item.coupon_type === 3 ? '固定优惠券' : '周期满减券'}}
						</view>
						<view class="">
							{{item.coupon_end_time}}过期
						</view>
					</view>
					<view class="btn" @click.stop="handleGetCoupon(item.id)">
						<view class="">
							领取
						</view>
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
		</view>
	</view>
</template>

<script>
	import {
		mallCouponList,
		mallGetCoupon
	} from "@/api/mall.js"
	export default {
		data() {
			return {
				statusBarHeight: 0,
				loadStatus: 'loading',
				params: {
					desc: "123",
					order_by: "",
					page: 1,
					size: 15,
					status: 1,
					keyword: "",
 					platform: 1
				},
				couponList: [],
				timer: null
			}
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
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
			handleChange(e) {
				clearTimeout(this.timer)
				this.timer = setTimeout(() => {
					this.params.page = 1
					this.getCouponList()
				}, 300)
			},
			handleSearch() {
				this.getCouponList()
			},
			handleGoDetail(id){
				uni.navigateTo({
					url: "/pages/mall/home/coupon/couponDetail?id=" + id
				})
			},
			handleGetCoupon(id) {
				mallGetCoupon({
					coupon_id: id,
					note: ""
				}).then(res => {
					uni.$u.toast("领取成功！");
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getCouponList() {
				this.loadStatus = 'loading'
				mallCouponList(this.params).then(res => {
					if (this.params.page == 1) {
						this.couponList = res.list
					} else {
						this.couponList = [...this.couponList, ...res.list]
					}
					if (this.couponList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.couponList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getCouponList()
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
						padding: 20rpx 30rpx 20rpx 10rpx;
						height: 100%;
					}
				}
			}
		}
	}
</style>