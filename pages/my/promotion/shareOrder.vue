<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="list">
		<bc-title title="分润订单" :showBack="true"></bc-title>
		<view class="list-tabs">
			<view class="total" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
				<view class="total_num">
					<view class="">
						{{totalData.order}}
					</view>
					<view class="">
						分享成功单数
					</view>
				</view>
				<view class="icon"></view>
				<view class="total_num">
					<view class="">
						{{totalData.amount}}
					</view>
					<view class="">
						总佣金收益(元)
					</view>
				</view>
			</view>
			<view class="search" :style="{ 'top':`calc(${( statusBarHeight + 44) + 'px'} + 120rpx)` }">
				<view class="item">
					<u-search actionText="搜索" :animation="true" placeholder="请输入关键词" v-model="params.keyword" height="60rpx" shape="square" @search="handleSearch" @custom="handleSearch"></u-search>
				</view>
			</view>
			<view class="list-tabs-title" :style="{ 'top':`calc(${( statusBarHeight + 44) + 'px'} + 220rpx)` }">
				<view :class="['list-tabs-title-item',list_title==item.key?'active':'']"
					@click="changeTabsTitle(item.key)" v-for="(item,index) in list" :key="item.key">{{item.name}}
				</view>
			</view>
			<!-- tab切换栏内容 -->
			<view class="list-tabs-content">
				<view class="list-tabs-content-all">
					<view class="list-tabs-content-all-item" v-for="(item,index) in orderList" :key="index"
						@click="handleToDetail(item)">
						<view class="num">
							<text>订单编号：{{item.order_code}}</text>
							<text v-show="params.status !== '3'" class="list_type"
								:style="{color: item.order_pay_status_info === '未支付' ? 'red' : '#6FCB28'}">{{item.order_pay_status_info}}</text>
						</view>
						<view class="name" style="display: flex;">
							分润信息：
							<view class="" style="flex: 1;">
								<view class="" v-for="it in item.user_promotion" :key="it.id">
									{{it.merchant_type_info}}：佣金{{it.amount}}元、手续费{{it.fee}}元
								</view>
							</view>
						</view>
						<view class="name">
							卖家名称：{{item.shop_info.name}}
						</view>
						<view class="count">
							商品数量：{{item.order_goods_count}}
						</view>
						<view class="money">
							订单金额：{{item.order_origin_price}} 元
						</view>
						<view class="time">
							下单时间：{{item.order_create_time}}
						</view>
					</view>
					<bc-loadmore :status="loadStatus" bgColor="#f3f4f6"/>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		shopOrderPromotionList,
		userPromotionAmountView
	} from "@/api/user.js"
	
	export default {
		data() {
			return {
				loadStatus: 'loading',
				params: {
	            	status: '',
	            	page: 1,
	            	size: 20,
	            	desc: "123",
	            	order_by: "",
	            	keyword: "",
	            	company_id: "",
	            	user_id: ""
	            },
				orderList: [],
				statusBarHeight: 0,
				totalData: {
	            	amount: 0,
	            	order: 0
	            },
				list: [{
	            	key: "all",
	            	name: '全部',
	            }, {
	            	key: "pay",
	            	name: '待支付',
	            }, {
	            	key: "deliver",
	            	name: '待发货'
	            }, {
	            	key: "finish",
	            	name: '已完成'
	            }],
				list_title: "all"
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.params.user_id = uni.getStorageSync('userInfo').user_id
			this.getOrderlists()
			this.getTotal()
		},
		onReachBottom(){
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getOrderlists()
			}, 100);
		},
		methods: {
			handleSearch(index) {
				this.orderList = []
				this.params.page = 1
				this.getOrderlists()
			},
			changeTabsTitle(key){
				if (key === 'all') {
					this.params.status = ''
				} else if (key === 'pay') {
					this.params.status = 1
				} else if (key === 'deliver') {
					this.params.status = 2
				} else if (key === 'finish') {
					this.params.status = 3
				}
				this.list_title = key;
				this.params.page = 1
				this.orderList = []
				this.getOrderlists()
			},
			getOrderlists(){
				this.loadStatus = 'loading'
				shopOrderPromotionList(this.params).then((res) => {
					if (this.params.page == 1) {
						this.orderList = res.list
					} else {
						this.orderList = [...this.orderList, ...res.list]
					}
					if (this.orderList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.orderList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getTotal(){
				userPromotionAmountView({
					user_id: uni.getStorageSync('userInfo').user_id
				}).then((res) => {
					this.totalData.amount = res.amount
					this.totalData.order = res.order
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleToDetail(item){
				uni.navigateTo({
					url: '/pages/my/promotion/shareOrderDetail?order_id=' + item.order_id
				})
			}
		}
	}
</script>

<style>
	page{
		background-color: #f3f4f6;
	}
</style>
<style lang="scss" scoped>
	.list {
		.list-tabs {
			.total{
				position: fixed;
				top: 0;
				left: 0;
				padding: 0rpx 20rpx;
				display: flex;
				align-items: center;
				width: 100%;
				height: 120rpx;
				background-color: #fff;
				z-index: 999;
				.icon{
					width: 2rpx;
					height: 50rpx;
					background-color: #f3f4f6;
				}
				.total_num{
					width: 48%;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					view:nth-child(1){
						color: #ff6b35;
						font-size: 34rpx;
						font-weight: 500;
					}
					view:nth-child(2){
						font-size: 24rpx;
					}
				}
			}
			.search{
				position: fixed;
				top: 120rpx;
				left: 0;
				padding: 0rpx 20rpx;
				display: flex;
				align-items: center;
				width: 100%;
				height: 100rpx;
				background-color: #fff;
				border-top: 10rpx solid #f3f4f6;
				z-index: 999;
				.item{
					flex: 1;
				}
			}
			.list-tabs-title {
				position: fixed;
				top: 220rpx;
				width: 100%;
				height: 80rpx;
				line-height: 80rpx;
				font-size: 25rpx;
				display: flex;
				justify-content: space-around;
				background-color: #fff;
				z-index: 999;
			
				.list-tabs-title-item.active {
					border-bottom: 4rpx solid #6FCB28;
					color: #6FCB28;
				}
			}

			.list-tabs-content {
				padding-top: 300rpx;
				background-color: #f3f4f6;

				.list-tabs-content-all {

					.list-tabs-content-all-item {
						padding: 24rpx 30rpx;
						background-color: #FFFFFF;
						margin-top: 15rpx;

						.num {
							font-size: 25rpx;
							display: flex;
							justify-content: space-between;

							.list_type {
								color: #6FCB28;
							}
						}

						.name,
						.count,
						.money,
						.time {
							font-size: 25rpx;
							color: #515256;
							margin-top: 10rpx;
						}
					}
				}
			}
		}
	}
</style>