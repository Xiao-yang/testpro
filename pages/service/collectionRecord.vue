<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="收款记录" :rightBtn="isSearch ? '取消搜索' : '搜索'" @rightClick="handleSearchClick" :showBack="true"></bc-title>
		<u-sticky :offsetTop="statusBarHeight + 44">
			<u-tabs :list="list1" @click="handleTab" lineWidth="150rpx" lineHeight="4rpx"></u-tabs>
			<SelectTime :value2.sync="value2" @selectTime1="handleSelectTime1" @selectTime2="handleSelectTime2" :isSearch="isSearch" :value1.sync="value1" :time1.sync="time1" :time2.sync="time2" @search="handleSearch"></SelectTime>
		</u-sticky>
		<view class="content">
			<view class="tip">
				共{{ total }}条记录
			</view>
			<view class="item" v-for="item in PurchaseOrderList" :key="item.order_pay_id" @click="handleDetail(item)">
				<view class="text">
					<text>订单号:</text>
					<text>{{item.order_code}}</text>
				</view>
				<view class="text">
					<text>订单日期:</text>
					<text>{{item.c_time}}</text>
				</view>
				<view class="text">
					<text>付款方式:</text>
					<text>{{item.pay_type_info}}</text>
				</view>
				<view class="text">
					<text>支付状态:</text>
					<text :style="{color: item.order_pay_status_info === '已支付' ? '#6cd12d' : '#c80000'}">{{item.order_pay_status_info}}</text>
				</view>
				<view class="text">
					<text>付款金额:</text>
					<text>{{item.pay_amount}}元</text>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import SelectTime from './view/selectTime.vue'
	import {
		orderPayList
	} from '@/api/user.js'
	export default {
		components:{
 			SelectTime
 		},
		data() {
			return {
				statusBarHeight: 0,
				isSearch: false,
				loadStatus: 'loading',
				tabIndex: 0,
				// 导航栏高度
				navBarHeight: 90,
				list1: [{
					name: '所有记录'
				},{
					name: '微信支付'
				}, {
					name: '支付宝支付',
				},{
					name: '银行卡支付',
				},{
					name: '现金支付',
				},{
					name: '其他方式',
				}],
				params: {
					order_id: '',
					pay_type: '',
					desc: "123",
					order_by: "",
					page: 1,
					size: 15,
					start_date: "",
					end_date: "",
					keyword: ""
				},
				PurchaseOrderList:[],
				total: '',
				list2: [{
					name: '时间从近到远',
				}, {
					name: '支付金额从低到高'
				}],
				value1: Date.now(),
				value2: '',
				time1: '',
				time2: '',
				isShowPop: false
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
		},
		onShow() {
			this.params.page = 1
			this.getPurchaseOrderList()
		},
		onReady(){
			this.isShowPop = true
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getPurchaseOrderList()
			}, 100);
		},
		methods: {
			handleSearchClick(){
				this.isSearch = !this.isSearch
				this.params.desc = '123'
				this.params.keyword = ''
			},
			handleSearch(data){
				const {start_date,end_date,desc,keyword,order_by} = data
				this.params.start_date = start_date ? start_date : this.params.start_date
				this.params.end_date = end_date ? end_date : this.params.end_date
				this.params.desc = desc
				this.params.keyword = keyword
				this.params.order_by = order_by
				this.params.page = 1
				this.PurchaseOrderList = []
				this.getPurchaseOrderList()
			},
			handleSelectTime1(e){
				this.time1 = this.getTime(e.value)
				this.value1 = e.value
			},
			handleSelectTime2(e){
				this.time2 = this.getTime(e.value)
				this.value2 = e.value
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleDetail(item){
				let type = 'sales'
				if(item.order_code.slice(0,2) !== 'XS'){
					type = 'purchase'
				}
				uni.navigateTo({
					url: `/pages/order/orderDetail?id=${item.order_id}&type=${type}&Pay=1`
				})
			},
			handleTab(data) {
				this.tabIndex = data.index
				if(data.index === 0){
					this.params.pay_type = ''
				}else if(data.index === 1){
					this.params.pay_type = '1'
				}else if(data.index === 2){
					this.params.pay_type = '2'
				}else if(data.index === 3){
					this.params.pay_type = '3'
				}else if(data.index === 4){
					this.params.pay_type = '4'
				}else if(data.index === 5){
					this.params.pay_type = '5'
				}
				this.params.page = 1
				this.PurchaseOrderList = []
				this.getPurchaseOrderList()
			},
			getPurchaseOrderList() {
				this.loadStatus = 'loading'
				if(this.params.end_date){
					this.params.end_date = this.params.end_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				if(this.params.start_date){
					this.params.start_date = this.params.start_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				orderPayList(this.params).then(res => {
					this.total = res.count
					if (this.params.page == 1) {
						this.PurchaseOrderList = res.list
					} else {
						this.PurchaseOrderList = [...this.PurchaseOrderList, ...res.list]
					}
					if (this.PurchaseOrderList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.PurchaseOrderList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getPurchaseOrderList()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		/deep/ .u-tabs__wrapper__nav__item {
			// width: 30% !important;
			background-color: #fff;
		}
		.content {
            
			.tip {
				padding: 15rpx 20rpx;
				font-size: 24rpx;
				color: #a8a7a8;
				box-sizing: border-box;
				border-bottom: 1rpx solid #f8f8f8;
			}

			.item {
				padding: 20rpx;
				font-size: 26rpx;
				color: #333;
				box-sizing: border-box;
				border-bottom: 1rpx dashed #ccc;

				.text {
					padding: 5rpx 0rpx;
					box-sizing: border-box;
					font-size: 25rpx;

					text:nth-child(1) {
						display: inline-block;
						width: 200rpx;
					}
				}

				.name {
					background-color: #f8f8f8;
					padding: 5rpx 0rpx;
					box-sizing: border-box;
				}

				.btn {
					display: flex;
					justify-content: space-around;
					width: 100%;

					view {
						margin-top: 20rpx;
						padding: 10rpx 20rpx;
						box-sizing: border-box;
						background-color: #e44d44;
						color: #fff;
						border-radius: 10rpx;
					}
				}

				.btn1 {
					display: flex;
					justify-content: space-between;
					width: 100%;

					view:nth-child(1) {
						margin-top: 20rpx;
						padding: 10rpx 20rpx 10rpx 0rpx;
						box-sizing: border-box;

						text:nth-child(2) {
							margin-left: 35rpx;

							text {
								margin-right: 10rpx;
								color: #e44d44;
								font-weight: bold;
								font-size: 24rpx;
							}
						}
					}

					view:nth-child(2) {
						margin-top: 20rpx;
						padding: 10rpx 20rpx;
						box-sizing: border-box;
						color: #fff;
						border-radius: 10rpx;
					}
				}

				.btn2 {
					.text {
						padding: 5rpx 0rpx;
						box-sizing: border-box;

						text:nth-child(1) {
							display: inline-block;
							width: 150rpx;
						}

						.status {
							margin-right: 20rpx;
							display: inline-block;
							padding: 5rpx 10rpx;
							border-radius: 20rpx;
							font-size: 24rpx;
							color: #fff;
							background-color: #ea1b6c;
						}
					}
				}
			}

			.total {
				position: fixed;
				right: 20rpx;
				bottom: 60rpx;
				padding: 15rpx 30rpx;
				box-sizing: border-box;
				font-size: 26rpx;
				color: #fff;
				background-color: #6cd12d;
				border-radius: 10rpx;
			}
		}
	}
	/deep/ .u-tabs__wrapper__nav__item__text{
		font-size: 26rpx;
	}
</style>