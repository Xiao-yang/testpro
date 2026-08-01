<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<bc-title title="台账上传记录" :showBack="true" :showBtn="false"></bc-title>
	<view class="box">
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-tabs :list="list1" @click="handleTab" lineWidth="150rpx" lineHeight="4rpx"></u-tabs>
			<view class="time">
				<view class="" style="font-size: 32rpx;">
					开始日期: <text @click="handleSelectTime(1)">{{time1 ? time1 : '请选择'}}</text>
				</view>
				<view class="" style="font-size: 32rpx;">
					结束日期: <text @click="handleSelectTime(2)">{{time2 ? time2 : '请选择'}}</text>
				</view>
			</view>
			<view class="search">
				<u-search placeholder="请输入订单号" v-model="params.keyword" @change="handleChange" @custom="handleSearch" @search="handleSearch"
					:showAction="true" actionText="搜索" :animation="true"></u-search>
			</view>

		</view>
		<view class="content" :style="{ 'paddingTop':(125) + 'px' }">
			<scroll-view :scroll-top="scrollTop" scroll-y="true" @scrolltolower="lower" style="height: 90vh;">
				<view class="item" v-for="item in ledgerRecordGdList">
					<view class="text">
						<view class="view1">上传状态:</view>
						<view class="view2" style="display: flex;align-items: center;">
							<u-icon 
							:name="item.upload_status == '0' ? 'clock-fill' : 
							item.upload_status == '1' ? 'checkmark-circle-fill' : 'close-circle-fill'" 
							:color="item.upload_status == '0' ? '#ff8c00' : 
							item.upload_status == '1' ? '#6cd12d' : '#ff4500'" size="45rpx"></u-icon>
							<text :style="{color: item.upload_status == '0' ? '#ff8c00' : 
							item.upload_status == '1' ? '#6cd12d' : '#ff4500'}">{{item.upload_status == '0' ? '上传中' : 
							item.upload_status == '1' ? '已上传' : '上传失败'}}</text>
						</view>
					</view>
					<view class="text">
						<view class="view1">订单编号:</view>
						<view class="view2">{{item.order_code}}</view>
					</view>
					<view class="text">
						<view class="view1">订单类型:</view>
						<view class="view2">{{item.order_type_info}}</view>
					</view>
					<view class="text">
						<view class="view1">订单创建时间:</view>
						<view class="view2">{{item.order_create_time}}</view>
					</view>
					<view class="text" v-if="item.order_type_info.indexOf('进货') !== -1">
						<view class="view1">供应商名称:</view>
						<view class="view2">{{item.supplier_name}}</view>
					</view>
					<view class="text" v-if="item.order_type_info.indexOf('进货') !== -1">
						<view class="view1">供应商电话:</view>
						<view class="view2">{{item.supplier_phone}}</view>
					</view>
					<view class="text" v-if="item.order_type_info.indexOf('销售') !== -1">
						<view class="view1">客户名称:</view>
						<view class="view2">{{item.customer_name}}</view>
					</view>
					<view class="text" v-if="item.order_type_info.indexOf('销售') !== -1">
						<view class="view1">客户电话:</view>
						<view class="view2">{{item.customer_phone}}</view>
					</view>
					<view class="text">
						<view class="view1">仓库名称:</view>
						<view class="view2">{{item.warehouse_name}}</view>
					</view>
					<view class="text">
						<view class="view1">公司名称:</view>
						<view class="view2">{{item.company_name}}</view>
					</view>
					<view class="text">
						<view class="view1">商品名称:</view>
						<view class="view2">{{item.goods_name}}</view>
					</view>
					<view class="text">
						<view class="view1">商品编码:</view>
						<view class="view2">{{item.goods_code}}</view>
					</view>
					<view class="text">
						<view class="view1">商品品牌:</view>
						<view class="view2">{{item.goods_brand}}</view>
					</view>
					<view class="text">
						<view class="view1">商品数量:</view>
						<view class="view2">{{item.goods_count}}</view>
					</view>
					<view class="text">
						<view class="view1">商品计量单位:</view>
						<view class="view2">{{item.goods_unit}}{{item.goods_unit_name}}</view>
					</view>
					<view class="text">
						<view class="view1">商品规格:</view>
						<view class="view2">{{item.goods_spec}}</view>
					</view>
					<view class="text">
						<view class="view1">农药许可号:</view>
						<view class="view2">{{item.goods_pd_no}}</view>
					</view>
				</view>
				<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
			</scroll-view>
		</view>
		<u-datetime-picker v-if="isShowPop" closeOnClickOverlay @cancel="showTime1 = false" @confirm="handleConfirm1"
			:show="showTime1" v-model="value1" mode="date" :minDate="minDate1"
			:maxDate="Date.now()"></u-datetime-picker>
		<u-datetime-picker v-if="isShowPop" closeOnClickOverlay @cancel="showTime2 = false" @confirm="handleConfirm2"
			:show="showTime2" v-model="value2" mode="date" :minDate="minDate2"
			:maxDate="Date.now()"></u-datetime-picker>
	</view>
</template>

<script defer>
	import {
		ledgerRecordGdList,
	} from '@/api/ledger.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				scrollTop: 0,
				loadStatus: 'loading',
				// 导航栏高度
				navBarHeight: 90,
				params: {
					keyword: "",
					desc: "123",
					order_by: "",
					page: 1,
					size: 20,
					status: 0,
					start_date: "",
					end_date: "",
				},
				ledgerRecordGdList: [],
				showTime1: false,
				value1: Date.now() - 86400000,
				showTime2: false,
				value2: '',
				minDate1: 1587524800000,
				minDate2: Date.now(),
				time1: '',
				time2: '',
				Index: 0,
				isShowPop: false,
				list1: [{
					name: '全部'
				},{
					name: '采购台账'
				},{
					name: '采购退货台账',
				},{
					name: '销售台账',
				},{
					name: '销售退货台账',
				}],
				timer: null
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.params.page = 1
			this.getLedgerRecordGdList()
		},
		onReady() {
			this.isShowPop = true
		},
		methods: {
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.params.page = 1
					this.getLedgerRecordGdList()
				},300)
			},
			handleTab(data) {
				if(data.index === 0){
					this.params.status = 0
				}else if(data.index === 1){
					this.params.status = 1
				}else if(data.index === 2){
					this.params.status = 2
				}else if(data.index === 3){
					this.params.status = 3
				}else if(data.index === 4){
					this.params.status = 4
				}
				this.scrollTop = 100
				this.params.page = 1
				this.ledgerRecordGdList = []
				this.getLedgerRecordGdList()
			},
			lower() {
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				this.params.page += 1
				setTimeout(() => {
					this.getLedgerRecordGdList()
				}, 100);
			},
			handleSelectTime(index) {
				if (index === 1) {
					this.showTime1 = true
				} else {
					if (!this.time1) {
						uni.$u.toast('请先选择开始时间');
					} else {
						this.showTime2 = true
					}
				}
			},
			handleSearch() {
				this.params.page = 1
				this.ledgerRecordGdList = []
				this.getLedgerRecordGdList()
			},
			handleConfirm1(e) {
				if (this.value2 && e.value > (this.value2 - 86400000)) {
					uni.$u.toast('开始时间需小于结束时间');
					return
				}
				this.showTime1 = false
				this.minDate2 = (e.value + 86400000)
				this.time1 = this.getTime(e.value)
				this.value1 = e.value
				this.params.start_date = this.time1
				if (this.time2) {
					this.ledgerRecordGdList = []
					this.getLedgerRecordGdList()
				}
			},
			handleConfirm2(e) {
				this.showTime2 = false
				this.time2 = this.getTime(e.value)
				this.value2 = e.value
				this.params.end_date = this.time2
				this.ledgerRecordGdList = []
				this.getLedgerRecordGdList()
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			getLedgerRecordGdList() {
				if (this.params.end_date) {
					this.params.end_date = this.params.end_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				if (this.params.start_date) {
					this.params.start_date = this.params.start_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				this.loadStatus = 'loading'
				ledgerRecordGdList(this.params).then(res => {
					if (this.params.page == 1) {
						this.ledgerRecordGdList = res.list
					} else {
						this.ledgerRecordGdList = [...this.ledgerRecordGdList, ...res.list]
					}
					if (this.ledgerRecordGdList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.ledgerRecordGdList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getLedgerRecordGdList()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		/deep/ .u-tabs__wrapper__nav__item {
			// width: 33% !important;
			// background-color: #fff;
			padding: 0rpx 40rpx !important;
			box-sizing: border-box !important;
		}
		/deep/ .u-tabs__wrapper__nav__item__text{
			font-size: 25rpx;
		}
		.select {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			padding: 0rpx 0rpx 10rpx 0rpx;
			box-sizing: border-box;
			background-color: #f8f8f8;
			font-size: 26rpx;
			z-index: 999;

			.time {
				padding: 20rpx 30rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;

				view {
					width: 50%;
				}

				text {
					margin-left: 20rpx;
					color: #6cd12d;
				}
			}

			.search {
				display: flex;
				align-items: center;
				padding: 0rpx 20rpx;
				box-sizing: border-box;

				.search_btn {
					margin-left: 20rpx;
					padding: 5rpx 20rpx;
					box-sizing: border-box;
					background-color: #6cd12d;
					color: #fff;
					text-align: center;
					font-size: 25rpx;
					border-radius: 20rpx;
				}
			}
		}

		.content {
			.item {
				padding: 20rpx 20rpx 20rpx 30rpx;
				font-size: 26rpx;
				color: #333;
				box-sizing: border-box;
				border-bottom: 1rpx dashed #ccc;
				.text {
					display: flex;
					justify-content: space-between;
					padding: 8rpx 0rpx;
					box-sizing: border-box;
                    
					.view1{
						width: 250rpx;
					}
					.view2{
						flex: 1;
					}
					view{
						word-break: break-all;
						text-overflow: ellipsis;
						display: -webkit-box;
						-webkit-box-orient: vertical;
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

				.btn11 {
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
			}
		}
	}
</style>