<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="商城订单" :showBack="true"></bc-title>
		<view class="type" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<view :class="['type_item', params.order_type === 1 ? 'type_active' : '']" @click="handleClickType(1)">
				普通订单
			</view>
			<view :class="['type_item', params.order_type === 2 ? 'type_active' : '']" @click="handleClickType(2)">
				服务订单
			</view>
		</view>
		<view class="search" :style="{ 'top': `calc(${statusBarHeight + 44}px + 80rpx)`}">
			<u-search placeholder="请输入订单号" shape="square" v-model="params.keyword" @custom="handleSearch"
				@search="handleSearch" @clear="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view class="list-tabs-title" :style="{ 'top': `calc(${statusBarHeight + 44}px + 170rpx)`}">
			<view :class="['list-tabs-title-item',list_title==item.key?'active':'']"
				@click="changeTabsTitle(item.key)" v-for="(item,index) in list" :key="item.key">{{item.name}}
			</view>
		</view>
		<view class="order" :style="{ 'paddingTop': `calc(250rpx)`}">
			<!-- tab切换栏内容 -->
			<view class="list-tabs-content">
				<scroll-view :scroll-top="scrollTop" :refresher-enabled="true" :scroll-y="true" class="list-tabs-content-all"
					@scrolltolower="handleLower" @refresherrefresh="handleFresh" :refresher-triggered="refresher"
					:style="{ 'height': `calc(100vh - ${statusBarHeight + 44}px - 250rpx)`}">
					<view class="list-tabs-content-all-item" v-for="(item,index) in orderList" :key="index"
						@click="toDetail(item)">
						<view class="num">
							<text>订单编号：{{item.order_no}}</text>
							<text v-show="params.status !== 3" class="list_type" :style="{color: item.order_status_info === '未支付' ? 'red' : '#6FCB28'}">{{item.order_status_info}}</text>
						</view>
						<view class="name">
							物流方式：{{item.delivery_type_info}}
						</view>
						<view class="name">
							支付方式：{{item.payment_method_info}}
						</view>
						<view class="name">
							支付状态：<text :style="{color: item.pay_status_info === '已支付' ? '#6FCB28' : 'red'}">{{item.pay_status_info}}</text>
						</view>
						<view class="money">
							订单金额：{{item.order_price}}元
						</view>
						<view class="time">
							下单时间：{{item.c_time}}
						</view>
					</view>
								
					<bc-loadmore :status="loadStatus" />
				</scroll-view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mallOrderList,
	} from "@/api/mall.js"
	export default {
		data() {
			return {
				refresher: false,
				statusBarHeight: 0,
				scrollTop: 0,
				list_title: "all",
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
				// 订单列表
				orderList: [],
				// 获取订单参数相关
				params: {
					status: '',
					page: 1,
					size: 20,
					desc: "123",
					order_by: "id",
					keyword: "",
					order_type: 1,
				},
				// userInfo: {},
				loadStatus: 'loading'
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			if (options.key === 'all') {
				this.params.status = ''
			} else if (options.key === 'pay') {
				this.params.status = 1
			} else if (options.key === 'deliver') {
				this.params.status = 2
			} else if (options.key === 'finish') {
				this.params.status = 3
			}
			this.list_title = options.key;
			this.getOrderlists()
		},
		onReachBottom() {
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
			sendOrderUpdate(){
				this.handleSearch()
			},
			handleSearch() {
				this.params.page = 1
				this.orderList = []
				this.getOrderlists()
			},
			OrderUpdate(){
				this.params.page = 1
				this.orderList = []
				this.getOrderlists()
			},
			handleLower(){
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				this.params.page += 1
				setTimeout(() => {
					this.getOrderlists()
				}, 100);
			},
			handleFresh(){
				this.refresher =true;
				this.params.page = 1
				setTimeout(() => {
					this.getOrderlists()
				}, 100);
			},
			handleClickType(index){
				this.params.order_type = index
				this.params.page = 1
				this.orderList = []
				this.getOrderlists()
			},
			changeTabsTitle(key) {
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
			getOrderlists(e) {
				this.loadStatus = 'loading'
				mallOrderList(this.params).then((res) => {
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
				}).catch(err =>{
					uni.$u.toast(err.msg);
				}).finally(() =>{
					this.refresher = false
				})
			},
			toDetail(item) {
				uni.navigateTo({
					url: '/pages/mall/order/orderDetail?order_id=' + item.order_id
				})
			},
			login() {
				uni.navigateTo({
					url: '/pages/login/wxLogin'
				})
			},
			load() {
				this.getOrderlists()
			},
		}
	}
</script>

<style lang="scss">
.box{
	.type{
		position: fixed;
		top: 0;
		width: 100%;
		height: 80rpx;
		line-height: 80rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #fff;
		.type_item{
			padding: 0rpx 30rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 24rpx;
			height: 55rpx;
			background-color: #fff;
			color: #00a0ac;
			border: 1rpx solid #00a0ac;
		}
		.type_active{
			background-color: #00a0ac;
			color: #fff;
			// border: none;
		}
	}
	.search{
		position: fixed;
		left: 0;
		top: 0;
		padding: 0rpx 30rpx;
		display: flex;
		align-items: center;
		width: 100%;
		height: 90rpx;
		background-color: #fff;
		z-index: 9;
	}
	.list-tabs-title {
		position: fixed;
		top: 0;
		width: 100%;
		height: 80rpx;
		line-height: 80rpx;
		font-size: 26rpx;
		display: flex;
		justify-content: space-around;
		// border-top: 2rpx solid #f0f3f8;
		background-color: #fff;
		font-size: 22rpx;
		z-index: 9;
	
		.list-tabs-title-item.active {
			border-bottom: 4rpx solid #00a0ac;
			color: #00a0ac;
		}
	}
	.order{
		.list-tabs-content {
			// padding-bottom: 100rpx;
			background-color: #f0f3f8;
		
			.list-tabs-content-all {
		
				.list-tabs-content-all-item {
					margin-top: 16rpx;
					padding: 24rpx 30rpx;
					background-color: #FFFFFF;
		
					.num {
						font-size: 26rpx;
						display: flex;
						justify-content: space-between;
		
						.list_type {
							color: #00a0ac;
							white-space: nowrap;
						}
					}
		
					.name,
					.count,
					.money,
					.time {
						font-size: 22rpx;
						color: #515256;
						margin-top: 20rpx;
					}
				}
			}
		}
	}
}
</style>
