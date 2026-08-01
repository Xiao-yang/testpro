<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="我的冬储抵扣券" :showBack="true"></bc-title>
		<view class="content">
			<view class="item" v-for="(item, index) in cardList" :key="item.id">
				<view class="name bc-line-1">
					{{item.value_card_name}}
				</view>
				<view class="price">
					<text style="font-size: 30rpx;">￥</text>{{item.coupon_amount}}
				</view>
				<view class="time">
					<view class="text" v-if="item && item.c_time">
						<view class="">
							有效期
						</view>
						<view class="">
							{{item.c_time.split(" ")[0]}} - {{item.e_time.split(" ")[0]}}
						</view>
					</view>
					<view class="btn" @click.stop="handleGoLog(item.id)">
						消费记录
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus"></bc-loadmore>
		</view>
	</view>
</template>

<script>
	import {
		merchantCouponAmountList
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
					size: 20
				},
				cardList: []
			}
		},
		onLoad() {
			this.getCardList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getCardList()
			}, 100);
		},
		methods: {
			handleGoLog(id){
				uni.navigateTo({
					url: "/pages/mall/my/money/activityCouponLogList?id=" + id
				})
			},
			getCardList() {
				this.loadStatus = 'loading'
				merchantCouponAmountList(this.params).then(res => {
					if (this.params.page == 1) {
						this.cardList = res.list
					} else {
						this.cardList = [...this.cardList, ...res.list]
					}
					if (this.cardList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.cardList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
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
		.content{
			padding: 20rpx;
			width: 100%;
			font-size: 26rpx;
			.item{
				position: relative;
				margin-bottom: 20rpx;
				padding: 35rpx 50rpx 30rpx 60rpx;
				width: 100%;
				background-image: url(/static/images/cardbg2.png);
				background-size: 100% 100%;
				border-radius: 15rpx;
				color: #fbe9e6;
				.name{
					font-size: 38rpx;
					font-weight: bold;
					text-shadow: 1px 1px 0 #debb7c;
				}
				.price{
					margin-bottom: 10rpx;
					text-align: right;
					font-size: 50rpx;
				}
				.time{
					display: flex;
					align-items: center;
					justify-content: space-between;
					.text{
						font-size: 22rpx;
					}
					.btn{
						padding: 10rpx 20rpx;
						background-color: #f3d5a9;
						background: linear-gradient(120deg, #e8c3bd, #d7aaa5);
						font-size: 22rpx;
						color: #97544c;
						border-radius: 20rpx;
					}
				}
			}
		}
	}
</style>