<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="title" :text="ckName ? ('(' + ckName + ')') : ''" :showBack="true" :rightBtn="showTime ? '取消筛选' : '时间筛选'"
			@rightClick="handleRightClick"></bc-title>
		<view class="top">
			<view class="time" v-show="showTime">
				<view class="time_btn">
					<view :class="[timeIndex === 0 ? 'active_time' : '']" @click="handleTime(0)">
						本月
					</view>
					<view :class="[timeIndex === 1 ? 'active_time' : '']" @click="handleTime(1)">
						上月
					</view>
					<view :class="[timeIndex === 2 ? 'active_time' : '']" @click="handleTime(2)">
						自定义
					</view>
				</view>
				<view class="time_other" v-show="timeIndex === 2">
					{{params.start_date}} 至 {{params.end_date}} <text @click="handleChangeTime">修改</text>
				</view>
			</view>
			<view class="tabs">
				<view :class="['tabs_item', tabIndex === index ? 'active_tabs' : '']" v-for="(item, index) in tabList"
					:key="index" @click="handleTabs(item, index)">
					{{item.name}}
				</view>
			</view>
			<view class="search">
				<u-search placeholder="请输入订单号" v-model="params.key_word" @custom="handleSearch" @search="handleSearch"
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
					<view class="num">
						<text v-if="item.order_no">{{ item.order_no }}</text>
						<text v-else-if="item.order_code">进货/销售订单：{{ item.order_code }}</text>
						<text v-else-if="item.refund_no">退货单：{{ item.refund_no }}</text>
						<text v-else-if="item.allocation_code">调拨单：{{ item.allocation_code }}</text>
						<text v-else>订单编号： - </text>
					</view>
					<view class="name">
						单据编号：{{item.code}}
					</view>
					<view class="name">
						类&emsp;&emsp;型：{{item.document_type_info}}
					</view>
					<view class="name">
						仓&emsp;&emsp;库：{{item.warehouse_name}}
					</view>
					<view class="time">
						操&ensp;作&ensp;人：{{item.operator_info.name}}
					</view>
					<view class="time">
						记录时间：{{item.c_time}}
					</view>
					<view class="time">
						备&emsp;&emsp;注：{{item.note}}
					</view>
					<view class="img">
						单据图片：<view v-if="item.images_list.length > 0">
							<image :src="handleImgUrl(it)" mode="" v-for="(it, i) in item.images_list" :key="i" @click="handlePreImg(item.images_list)"></image>
						</view>
					</view>
					<view class="goods">
						商&emsp;&emsp;品：<view style="flex: 1;" v-if="item.goods_list.length > 0">
						    <view class="goods_item" v-for="it in item.goods_list" :key="it.goods">
						        <view class="goods_item_img">
						        	<image v-if="it.goods_snap.goods_image" :src="handleImgUrl(it.goods_snap.goods_image)" mode=""></image>
									<image v-else src="/static/images/status/noimg.png" mode=""></image>
						        </view>
								<view class="goods_item_info">
									{{it.goods_snap.goods_name}} -
									(<text style="color: #4060c7;" v-if="item.order_no">
									    {{ it.goods_count }} {{ goodsSpec(it.goods_snap.goods_spec,1) }}({{ Number(it.goods_count) * Number(it.goods_snap.goods_unit_scale) }} {{ goodsSpec(it.goods_snap.goods_spec) }})
									</text>
									<text style="color: #4060c7;" v-else>{{ it.goods_count }} {{ goodsSpec(it.goods_snap.goods_spec) }}</text>)
								</view>
						    </view>
						</view>
					</view>
				</view>
				<bc-loadmore :status="loadStatus"></bc-loadmore>
			</scroll-view>
		</view>
		<u-datetime-picker closeOnClickOverlay @cancel="showTime1 = false" @confirm="handleConfirm1" :show="showTime1"
			v-model="value1" mode="date"></u-datetime-picker>
		<u-datetime-picker closeOnClickOverlay @cancel="showTime2 = false" @confirm="handleConfirm2" :show="showTime2"
			v-model="value2" mode="date" :minDate="minDate2"></u-datetime-picker>
		
		<bc-picker :defaultIndex="defaultIndex" keyName="warehouse_name" @cancel="showpicker = false" @confirm="handleConfirm3" :show="showpicker"
			:columns="warehouseData" :closeOnClickOverlay="true" @close="showpicker = false"></bc-picker>
	</view>
</template>

<script defer>
	import {
		merchantWarehouseByManager,
		merchantWarehouseEntryList
	} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				loadStatus: 'loading',
				tabIndex: 0,
				tabList: [
					{
						name: '入库',
						id: 1
					},
					{
						name: '出库',
						id: 2
					},
					{
						name: '退货入库',
						id: 3
					}
				],
				timeIndex: 0,
				showTime: false,
				showTime1: false,
				showTime2: false,
				value1: Date.now() - 86400000,
				value2: '',
				minDate1: 1587524800000,
				minDate2: Date.now(),
				params: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					desc: "123",
					order_by: "id",
					page: 1,
					size: 20,
					status: 1, //1 全部 2 未支付 3 未发货
					start_date: "",
					end_date: "",
					key_word: "",
					document_type: "", // 0全部 1入库 2出库 3退货入库
					warehouse_id: ""
				},
				orderList: [],
				total: '',
				time1: '',
				time2: '',
				showpicker: false,
				warehouseData: [],
				defaultIndex: [0],
				ckName: '',
				title: '商品入库记录'
			};
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			if(options.type){
				options.type == '1' ? (this.title = '商品入库记录') : options.type == '2' ? (this.title = '商品出库记录') : (this.title = '商品退货入库记录')
			    this.params.document_type = options.type
				this.tabIndex = Number(options.type) - 1
			}
			this.getWarehouseList()
		},
		methods: {
			handlePreImg(img){
				uni.previewImage({
				    urls: img
				})
			},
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
					this.warehouseData = res
					this.ckName = this.warehouseData[0].warehouse_name.slice(0, 5)
					this.params.warehouse_id = this.warehouseData[0].warehouse_id
					this.getOrderList()
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleRightClick() {
				this.showTime = !this.showTime
				if (this.showTime) {
					this.timeIndex = 0
					this.params.start_date = this.timeSlotChange('本月').slice(0, this.timeSlotChange('本月').indexOf(' '))
					this.params.end_date = this.timeSlotChange('本月').slice(this.timeSlotChange('本月').indexOf(' ') + 1, this
						.timeSlotChange('本月').length)
					this.params.page = 1
					this.orderList = []
					this.getOrderList()
				} else {
					this.params.start_date = ""
					this.params.end_date = ""
					this.params.page = 1
					this.orderList = []
					this.getOrderList()
				}
			},
			handleTime(index) {
				if (index === this.timeIndex) return
				this.timeIndex = index
				if (this.timeIndex === 0) {
					this.params.start_date = this.timeSlotChange('本月').slice(0, this.timeSlotChange('本月').indexOf(' '))
					this.params.end_date = this.timeSlotChange('本月').slice(this.timeSlotChange('本月').indexOf(' ') + 1, this
						.timeSlotChange('本月').length)
					this.params.page = 1
					this.orderList = []
					this.getOrderList()
				} else if (this.timeIndex === 1) {
					this.params.start_date = this.timeSlotChange('上月').slice(0, this.timeSlotChange('上月').indexOf(' '))
					this.params.end_date = this.timeSlotChange('上月').slice(this.timeSlotChange('上月').indexOf(' ') + 1, this
						.timeSlotChange('上月').length)
					this.params.page = 1
					this.orderList = []
					this.getOrderList()
				} else if (this.timeIndex === 2) {

				}
			},
			handleChangeTime() {
				this.showTime1 = true
			},
			handleConfirm1(e) {
				this.showTime1 = false
				this.minDate2 = (e.value)
				this.time1 = this.getTime(e.value)
				this.value1 = e.value
				this.params.start_date = this.time1
				this.showTime2 = true
			},
			handleConfirm2(e) {
				if (this.value1 && e.value < (this.value1)) {
					uni.$u.toast('结束时间需大于等于开始时间');
					return
				}
				this.showTime2 = false
				this.time2 = this.getTime(e.value)
				this.value2 = e.value
				this.params.end_date = this.time2
				this.params.page = 1
				this.orderList = []
				this.getOrderList()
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
				this.params.document_type = item.id
				this.orderList = []
				this.getOrderList()
			},
			getOrderList() {
				this.loadStatus = 'loading'
				if (this.params.end_date) {
					this.params.end_date = this.params.end_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				if (this.params.start_date) {
					this.params.start_date = this.params.start_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				merchantWarehouseEntryList(this.params).then(res => {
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

			.time {
				.time_btn {
					padding: 0rpx 5rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					width: 100%;
					height: 50rpx;
					background-color: #efefef;
					font-size: 22rpx;

					view {
						width: 33%;
						height: 40rpx;
						text-align: center;
						line-height: 40rpx;
					}

					view:nth-child(2) {
						border-left: 1rpx solid #dddddd;
						border-right: 1rpx solid #dddddd;
					}

					.active_time {
						background-color: #fff;
						border-radius: 4rpx;
					}
				}

				.time_other {
					height: 50rpx;
					padding: 10rpx 0rpx;
					width: 100%;
					text-align: center;
					color: #666;

					text {
						padding: 0rpx 10rpx;
						color: #6fcb28;
					}
				}
			}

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
				.img,
				.goods,
				.time {
					font-size: 24rpx;
					color: #515256;
					margin-top: 10rpx;
				}
				.img{
					display: flex;
					view{
						display: flex;
						align-items: center;
						image{
							margin-right: 10rpx;
							width: 120rpx;
							height: 120rpx;
						}
					}
				}
				.goods{
					display: flex;
					.goods_item{
						display: flex;
						flex: 1;
						.goods_item_img{
							margin-right: 10rpx;
							image{
								width: 100rpx;
								height: 100rpx;
							}
						}
					}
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