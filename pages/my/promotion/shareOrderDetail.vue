<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class='box'>
		<bc-title title="分润订单详情" :showBack="true"></bc-title>
		<view class="tip" style="margin-bottom: 0rpx;">
			<view class="">
				订单状态
			</view>
			<view class="">
				{{orderData ? orderData.order_pay_status_info : ''}}
			</view>
		</view>
		<view class="order_info">
			<view class="title">
				<view class="">
					订单信息
				</view>
				<view class="title_btn" @click="isShow = !isShow">
					<text>{{isShow ? '收起' : '展开'}}</text>
					<u-icon :class="[isShow ? 'active' : 'no_active']" name="arrow-right" color="#606266"
						size="30rpx"></u-icon>
				</view>
			</view>
			<view class="goods">
				<view class="shop_name">
					{{orderData ? (orderData.shop_info ? orderData.shop_info.name : '') : ''}}
				</view>
				<view class="goods_item">
					<view class="goods_info" v-for="item in orderData ? orderData.goods_list : []" :key="item.goods_id">
						<view class="img">
							<bc-image :src="item.goods_image" width="100rpx" height="100rpx"></bc-image>
						</view>
						<view class="text">
							<view class="name">
								{{item.goods_name}}
							</view>
							<view class="price">
								<view style="color: #fb5b07;">
									￥{{item.goods_price}}
								</view>
								<view class="">
									x{{item.goods_count}}
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="total" v-if="orderData">
				<view class="item">
					折扣优惠：<text>￥{{orderData.discount_round}}</text>
				</view>
				<view class="item">
					其他费用：<text>￥{{orderData.other_fee}}</text>
				</view>
				<view class="item">
					合计：<text>￥{{orderData.order_sale_price}}</text>
				</view>
			</view>
			<view class="other" v-show="isShow">
				<view class="other_item" v-if="orderData">
					<view class="other_title">订单编号：</view>
					<view class="other_info">
						<text>{{orderData.order_code}}</text>
						<text class="other_tip" @click="handleCopy(orderData.order_code)">复制</text>
					</view>
				</view>
				<view class="other_item" v-if="orderData">
					<view class="other_title">下单时间：</view>
					<view class="other_info">{{orderData.order_create_time}}</view>
				</view>
			</view>
		</view>
		<view class="other" style="margin-top: 20rpx;">
			<view class="other_item" v-if="orderData">
				<view class="other_title">收货地址：</view>
				<view class="other_info" v-if="orderData.delivery_info && orderData.delivery_info.length > 0">
					<text>{{orderData.delivery_info[0].name}}（{{orderData.delivery_info[0].phone}}）{{orderData.delivery_info[0].address}}</text>
				</view>
			</view>
			<view class="other_item" v-if="orderData">
				<view class="other_title">物流方式：</view>
				<view class="other_info" v-if="orderData.delivery_info && orderData.delivery_info.length > 0">{{orderData.delivery_info[0].delivery_type_info}}</view>
			</view>
			<view class="other_item" v-if="orderData">
				<view class="other_title">订单备注：</view>
				<view class="other_info">{{orderData.other_fee_note}}</view>
			</view>
		</view>
		<view class="other" style="margin-top: 20rpx;margin-bottom: 150rpx;">
			<view class="other_item" v-if="orderData">
				<view class="other_title">分润信息：</view>
				<view class="other_info">
					<view class="" v-for="it in orderData.user_promotion" :key="it.id">
						{{it.merchant_type_info}}：佣金{{it.amount}}元、手续费{{it.fee}}元
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		shopOrderDetail
	} from "@/api/user.js"
	
	export default {
		data() {
			return {
				isShow: false,
				orderId: '',
				orderData: {},
				showPop: false,
				deliverData: {
	            	order_id: "",
	            	order_no: "",
	            	delivery_no: "",
	            	delivery_name: ""
	            },
	            userId: ''
			};
		},
		onLoad(options) {
			this.orderId = options.order_id
			this.userId = uni.getStorageSync('userInfo').user_id
			this.getOrderDetail()
		},
		methods: {
			handleCopy(text) {
				uni.setClipboardData({
					data: text,
					success: () => {
						uni.$u.toast('已复制单号');
					}
				})
			},
			handleCall(e){
				if (!e) {
					uni.$u.toast('找不到店家号码');
					return
				}
				uni.makePhoneCall({
					phoneNumber: this.orderData.shop_info.user_name
				})
			},
			getOrderDetail(){
				shopOrderDetail({
					order_id: this.orderId
				}).then((res) => {
					this.orderData = res
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style>
	page {
		background-color: #f3f4f6;
	}
</style>
<style lang='scss' scoped>
	.box {
		width: 100%;
		font-size: 25rpx;

		.tip {
			margin-bottom: 20rpx;
			padding: 20rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			width: 100%;
			background-color: #fff;
		}

		.order_info {
			width: 100%;
			background-color: #fff;

			.title {
				padding: 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				border-bottom: 1rpx solid #f3f4f6;

				.title_btn {
					display: flex;
					align-items: center;

					.active {
						transform: rotate(90deg);
						transition: .3s;
					}

					.no_active {
						transform: rotate(0deg);
						transition: .3s;
					}
				}
			}

			.goods {
				padding: 20rpx;

				.shop_name {
					padding-bottom: 10rpx;
				}

				.goods_item {
					background-color: rgba(240, 243, 248, .4);
					border-radius: 10rpx;

					.goods_info {
						padding: 20rpx 30rpx 20rpx;
						display: flex;

						.img {
							margin-right: 20rpx;

							image {
								width: 100rpx;
								height: 100rpx;
							}
						}

						.text {
							flex: 1;

							.name {
								margin-bottom: 10rpx;
							}

							.price {
								display: flex;
								align-items: center;
								justify-content: space-between;
								width: 100%;
							}
						}
					}
				}
			}

			.total {
				padding: 0rpx 30rpx 15rpx;
				border-top: 1rpx solid #f3f4f6;

				.item {
					margin-top: 15rpx;
					font-size: 24rpx;
					text-align: right;
					color: #808388;

					text {
						color: #fb5b07;
						font-weight: bold;
					}
				}
			}
		}

		.other {
			padding: 20rpx;
			color: #666;
			background-color: #fff;

			.other_item {
				padding: 0rpx 10rpx 15rpx 10rpx;
				display: flex;

				.other_title {}

				.other_info {
					flex: 1;

					.other_tip {
						margin-left: 10rpx;
						color: #fb5b07;
					}
				}
			}

			.other_btn {
				display: flex;
				justify-content: flex-end;

				.btns {
					padding: 5rpx 20rpx;
					display: flex;
					align-items: center;
					border: 1rpx solid $theme-color;
					border-radius: 10rpx;
					font-size: 25rpx;
					color: #333;
				}
			}
		}

		.footer {
			padding: 20rpx 30rpx;
			padding-bottom: 70rpx;
			position: fixed;
			bottom: 0;
			left: 0;
			display: flex;
			align-items: center;
			justify-content: flex-end;
			width: 100%;
			background-color: #fff;

			.pay_number {
				flex: 1;

				.money {
					color: #fb5b07;
					font-size: 32rpx;
				}
			}

			.btn {
				display: flex;
				align-items: center;

				view {
					margin-left: 20rpx;
					padding: 15rpx 25rpx;
					border-radius: 5rpx;
					font-size: 22rpx;
					color: #484848;
					border-radius: 5rpx;
					color: #fff;
				}
			}
		}

		.pop {
			padding: 60rpx 40rpx 20rpx;
			width: 80vw;
			background-color: #fff;

			.cell {
				margin-bottom: 20rpx;
				display: flex;
				font-size: 25rpx;

				.title {
					color: #333;
				}

				.text {
					flex: 1;
					color: #666;

					textarea {
						padding: 2rpx 0rpx 10rpx;
						width: 100%;
						font-size: 25rpx;
						border-bottom: 1rpx solid #e8e8e8;
					}
				}
			}

			.btn {
				margin-top: 50rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				width: 100%;
				height: 70rpx;
				font-size: 25rpx;
				color: #fff;
				background-color: $theme-color;
				border-radius: 10rpx;
			}
		}
	}
</style>