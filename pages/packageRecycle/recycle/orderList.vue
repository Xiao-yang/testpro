<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="包装回收开单列表" :rightBtn="isSearch ? '取消搜索' : '搜索'" @rightClick="handleSearchClick" :showBack="true"></bc-title>
		<u-sticky :offsetTop="statusBarHeight + 44">
			<u-tabs :list="list1" @click="handleTab" lineWidth="150rpx" lineHeight="4rpx"></u-tabs>
			<SelectTime :searchParams="searchParams" :value2.sync="value2" @selectTime1="handleSelectTime1" @selectTime2="handleSelectTime2" :isSearch="isSearch" :value1.sync="value1" :time1.sync="time1" :time2.sync="time2" @search="handleSearch" @change="handleSearch"></SelectTime>
		</u-sticky>
		<view class="content">
			<view class="tip">
				共{{ total }}条记录
			</view>
			<view class="item" v-for="item in wasteBuyOrderList" :key="item.id" @click="handleDetail(item.id)">
				<view class="title">
					<text class="bc-line-2">{{item.sale_name}}</text>
					<view>
						<text :style="{color: '#3cb371'}">{{item.order_status === 1 ? '创建' : item.order_status === 2 ? '打包' : item.order_status === 3 ?  '发货' : item.order_status === 4 ? '已收款' : '已完成'}}</text>
						<!-- <u-icon name="arrow-right" color="#92959b" size="25rpx"></u-icon> -->
					</view>
				</view>
				<view class="info">
					<view class="info_item">
						<view>卖家公司：</view>
						<view>{{item.sale_company}}</view>
					</view>
					<view class="info_item">
						<view>卖家电话：</view>
						<view>{{item.sale_phone}}</view>
					</view>
					<view class="info_item">
						<view>废品数量：</view>
						<view>{{item.waste_count}}</view>
					</view>
					<view class="info_item">
						<view>废品总价：</view>
						<view>{{item.waste_total_price}}</view>
					</view>
					<view class="info_item">
						<view>订单创建时间：</view>
						<view>{{item.order_create_time}}</view>
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import SelectTime from './component/selectTime.vue'
	import {
		wasteBuyOrderList
	} from '@/api/packageRecycle.js'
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
				list1: [{
					name: '全部'
				}, {
					name: '创建',
				},{
					name: '打包',
				},{
					name: '发货',
				},{
					name: '已收款',
				},{
					name: '已完成',
				}],
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					order_status: 0, // 1创建 2打包 3 发货 4 已收款 5已完成
					start_date: "",
					end_date: "",
					keyword: ""
				},
				wasteBuyOrderList:[],
				total: '',
				list2: [{
					name: '时间从近到远',
				}, {
					name: '数量从多到少'
				}, {
					name: '总金额从低到高'
				}],
				value1: Date.now(),
				value2: "",
				time1: '',
				time2: '',
 				searchParams: {
 					desc: "123",
 					order_by: "",
 					start_date: "",
 					end_date: "",
 					keyword: "",
 				}
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getWasteBuyOrderList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getWasteBuyOrderList()
			}, 100);
		},
		methods: {
			delData(){
				this.params.page = 1
				this.wasteBuyOrderList = []
				this.getWasteBuyOrderList()
			},
			handleSearchClick(){
				this.isSearch = !this.isSearch
				this.params.desc = '123'
				this.params.keyword = ''
				this.searchParams.keyword = ''
 				
 				if(!this.isSearch){
 					this.params.page = 1
 					this.wasteBuyOrderList = []
 					this.getWasteBuyOrderList()
 				}
			},
			handleSearch(data){
				const {start_date,end_date,desc,keyword,order_by} = data
				this.params.start_date = start_date ? start_date : this.params.start_date
				this.params.end_date = end_date ? end_date : this.params.end_date
				this.params.desc = desc
				this.params.keyword = keyword
				this.params.order_by = order_by
				this.params.page = 1
				this.wasteBuyOrderList = []
				this.getWasteBuyOrderList()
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
			handleDetail(id){
				uni.navigateTo({
					url: "/pages/packageRecycle/orderDetail?type=buy&id=" + id
				})
			},
			handleTab(data) {
				this.tabIndex = data.index
				if(data.index === 0){
					this.params.order_status = '0'
				}else if(data.index === 1){
					this.params.order_status = '1'
				}else if(data.index === 2){
					this.params.order_status = '2'
				}else if(data.index === 3){
					this.params.order_status = '3'
				}else if(data.index === 4){
					this.params.order_status = '4'
				}else{
					this.params.order_status = '5'
				}
				this.params.page = 1
 				this.wasteBuyOrderList = []
				this.getWasteBuyOrderList()
			},
			getWasteBuyOrderList() {
				this.loadStatus = 'loading'
				if(this.params.end_date){
					this.params.end_date = this.params.end_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				if(this.params.start_date){
					this.params.start_date = this.params.start_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				wasteBuyOrderList(this.params).then(res => {
					this.total = res.count
					if (this.params.page == 1) {
						this.wasteBuyOrderList = res.list
					} else {
						this.wasteBuyOrderList = [...this.wasteBuyOrderList, ...res.list]
					}
					if (this.wasteBuyOrderList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.wasteBuyOrderList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getWasteBuyOrderList()
			},
		}
	}
</script>

<style>
	page{
		background-color: #f8f8f8;
	}
</style>
<style lang="scss" scoped>
	.box {
		/deep/ .u-tabs__wrapper__nav__item {
			width: 25% !important;
			font-size: 24rpx !important;
			background-color: #fff;
		}
		.content {
			padding: 0rpx 20rpx;
			width: 100%;
			.tip {
				padding: 5rpx 20rpx;
				font-size: 24rpx;
				color: #a8a7a8;
				box-sizing: border-box;
				border-bottom: 1rpx solid #f8f8f8;
			}
			.item {
				margin-bottom: 20rpx;
				padding: 20rpx 25rpx;
				width: 100%;
				color: #333;
				background-color: #fff;
				border-radius: 20rpx;
				// border: 1rpx solid #a8a7a8;
				.title{
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 15rpx;
					font-size: 28rpx;
					padding-bottom: 10rpx;
					border-bottom: 1rpx solid #f8f8f8;
					text{
						flex: 1;
					}
					view{
						margin-left: 50rpx;
						display: flex;
						align-items: center;
						font-size: 25rpx;
						color: #92959b;
						/deep/ .u-icon{
							margin-top: 8rpx;
							margin-left: 5rpx;
						}
					}
				}
			
				.info {
					padding: 0rpx 10rpx;
					width: 100%;
					font-size: 24rpx;
					color: #92959b;
					.info_item{
						margin-bottom: 5rpx;
						display: flex;
						width: 100%;
						view:nth-child(1){
						}
						view:nth-child(2){
							flex: 1;
							color: #333;
						}
					}
				}
			}
		}
	}
	/deep/ .u-tabs__wrapper__nav__item__text{
		font-size: 24rpx !important;
	}
</style>