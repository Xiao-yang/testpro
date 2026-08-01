<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="物流路线列表" :text="ckName ? ('(' + ckName + ')') : ''" :showBack="true"></bc-title>
		<view class="top">
			<view class="tabs">
				<view :class="['tabs_item', tabIndex === index ? 'active_tabs' : '']" v-for="(item, index) in tabList"
					:key="item.id" @click="handleTabs(item, index)">
					{{item.name}}
				</view>
			</view>
			<view class="search">
				<u-search placeholder="请输入关键字" v-model="params.keyword" @custom="handleSearch" @search="handleSearch"
					:showAction="true" actionText="搜索" shape="square"></u-search>
				<view class="search_btn" @click="handleClickInput">
					仓库
				</view>
			</view>
		</view>
		<view class="content">
			<scroll-view scroll-y="true"
				:style="{ 'height': `calc(100vh - ${statusBarHeight + 44}px - 170rpx - ${!showTime ? '0rpx' : timeIndex === 2 ? '100rpx' : '50rpx'})`}"
				@scrolltolower="handleLoad">
				<view class="item" v-for="item in orderList" :key="item.order_id">
					<view class="name">
						状&emsp;&emsp;态：{{item.route_status_info}}
					</view>
					<view class="name">
						仓&emsp;&emsp;库：{{item.warehouse_info.warehouse_name}}
					</view>
					<view class="name">
						配送城市：{{item.delivery_province + item.delivery_city }}
					</view>
					<view class="time" style="display: flex;">
						<view>
							订单信息：
						</view>
						<view style="flex: 1;">
							<view v-for="(point, index) in item.point_list" :key="index" style="border-bottom: 1rpx dashed #ff0000;font-size: 28rpx;color: #666;">
							    <view>订单号：{{ point.order_no }}</view>
							    <view>收货人：{{ point.buyer_name + point.buyer_phone }}</view>
							    <view>配送点：{{ point.buyer_province + point.buyer_city + point.buyer_district + point.buyer_address }}</view>
							</view>
						</view>
					</view>
					<view class="time">
						创建时间：{{item.c_time}}
					</view>
					<view class="btn">
						<view style="background-color: red;" @click.stop="handleDel(item)" v-if="item.route_status != 1">
							删除
						</view>
						<view class="" @click.stop="handleChange(item)" v-if="item.route_status == 0">
							已安排
						</view>
					</view>
				</view>
				<bc-loadmore :status="loadStatus"></bc-loadmore>
			</scroll-view>
		</view>
		<bc-picker :defaultIndex="defaultIndex" keyName="warehouse_name" @cancel="showpicker = false" @confirm="handleConfirm3" :show="showpicker"
			:columns="warehouseData" :closeOnClickOverlay="true" @close="showpicker = false"></bc-picker>
	</view>
</template>

<script defer>
	import {
		logisticsRouteList,
		logisticsRouteStatus,
		merchantWarehouseByManager
	} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				loadStatus: 'loading',
				tabIndex: 0,
				tabList: [{
						name: '全部',
						id: 0
					},
					{
						name: '未安排',
						id: 1
					},
					{
						name: '已安排',
						id: 2
					}
				],
				params: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					desc: "123",
					order_by: "",
					page: 1,
					size: 20,
					search_type: 0, //1 全部 2 未支付 3 未发货
					key_word: "",
					warehouse_id: ""
				},
				orderList: [],
				ckName: "",
				showTime: false,
				showpicker: false,
				warehouseData: [{
					warehouse_name: '全部',
					warehouse_id: '0'
				}],
				defaultIndex: [0]
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getWarehouseList()
		},
		methods: {
			handleClickInput() {
				this.showpicker = true
			},
			handleConfirm3(e,index) {
				this.defaultIndex = [index]
				this.params.warehouse_id = e.warehouse_id
				this.ckName = e.warehouse_name.slice(0, 5)
				this.showpicker = false
				this.params.page = 1
				this.orderList = []
				this.getOrderList()
			},
			getWarehouseList(code) {
				merchantWarehouseByManager().then(res => {
					this.warehouseData = [...this.warehouseData, ...res]
					this.ckName = this.warehouseData[0].warehouse_name.slice(0, 5)
					this.params.warehouse_id = this.warehouseData[0].warehouse_id
					this.getOrderList()
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleDel(item) {
				uni.showModal({
					title: '提示',
					content: '是否删除该物流路线？',
					success: async res => {
						if (res.confirm) {
							logisticsRouteStatus({
								id: item.id,
								status: 0,
							}).then(res =>{
								uni.$u.toast("删除成功");
								this.handleSearch()
							}).catch(err =>{
								uni.$u.toast(err);
							})
							
						}
					}
				})
			},
			handleChange(item) {
				uni.showModal({
					title: '提示',
					content: '是否确认该物流路线已安排',
					success: async res => {
						if (res.confirm) {
							logisticsRouteStatus({
								id: item.id,
								status: 1,
							}).then(res =>{
								uni.$u.toast("确认成功");
								this.handleSearch()
							}).catch(err =>{
								uni.$u.toast(err);
							})
							
						}
					}
				})
			},
			handleSearch() {
				this.params.page = 1
				this.orderList = []
				this.getOrderList()
			},
			handleTabs(item, index) {
				if (index === this.tabIndex) return
				this.tabIndex = index
				this.params.page = 1
				this.params.search_type = item.id
				this.orderList = []
				this.getOrderList()
			},
			getOrderList() {
				this.loadStatus = 'loading'
				logisticsRouteList(this.params).then(res => {
					this.total = res.count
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
			handleLoad() {
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				this.params.page += 1
				setTimeout(() => {
					this.getOrderList()
				}, 100);
			}
		}
	}
</script>

<style>
	page {
		background-color: #f8f8f8;
	}
</style>
<style lang="scss" scoped>
	.box {
		.top {
			padding: 10rpx 20rpx;
			font-size: 24rpx;
			background-color: #fff;
			border-bottom: 1rpx solid #f8f8f8;
			.tabs {
				margin: 10rpx 0rpx;
				display: flex;
				align-items: center;
				justify-content: space-around;
				height: 60rpx;

				.tabs_item {
					height: 60rpx;
					line-height: 60rpx;
					text-align: center;
				}

				.active_tabs {
					color: #6fcb28;
					border-bottom: 2rpx solid #6fcb28;
				}
			}

			.search {
				display: flex;
				align-items: center;
				height: 70rpx;
				.search_btn{
					padding: 5rpx 0rpx 5rpx 5rpx;
					color: #6fcb28;
				}
			}
		}

		.content {
			padding: 0rpx 20rpx;

			.item {
				margin-top: 15rpx;
				padding: 20rpx 25rpx;
				background-color: #FFFFFF;

				.num {
					font-size: 25rpx;
					display: flex;
					justify-content: space-between;

					.list_type {
						color: $theme-color;
						font-size: 22rpx;
					}
				}

				.name,
				.count,
				.money,
				.time {
					font-size: 24rpx;
					color: #515256;
					margin-top: 10rpx;
				}

				.btn {
					margin-top: 20rpx;
					display: flex;
					align-items: center;
					justify-content: flex-end;
					width: 100%;

					view {
						margin-left: 20rpx;
						padding: 5rpx 30rpx;
						font-size: 24rpx;
						color: #484848;
						border-radius: 5rpx;
						background-color: #2e97de;
						color: #fff;
					}
				}
			}
		}
	}
</style>