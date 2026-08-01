<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="销售退货列表" :text="ckName ? ('(' + ckName + ')') : ''" :showBack="true" rightBtn="入库记录"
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
					:key="item.id" @click="handleTabs(item, index)">
					{{item.name}}
				</view>
			</view>
			<view class="search">
				<u-search placeholder="请输入订单号" v-model="params.keyword" @custom="handleSearch" @search="handleSearch"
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
				<view class="item" v-for="item in orderList" :key="item.order_id" @click="handleDetail(item.refund_id)">
					<view class="num">
						<text>订单编号：{{item.refund_order}}</text>
						<text class="list_type">{{item.entry_status_info}}</text>
					</view>
					<view class="name">
						买家名称：{{item.buyer_name}}
					</view>
					<view class="name">
						买家地址：{{item.buyer_province + item.buyer_city + item.buyer_district}}
					</view>
					<view class="time">
						下单时间：{{item.c_time}}
					</view>
					<view class="time">
						买家备注：{{item.buyer_note}}
					</view>
					<view class="btn">
						<!-- <view style="background-color: #fca61d;" @click.stop="handleLogistics(item)">
							物流单
						</view> -->
						<view class="" @click.stop="handleStorage(item)">
							入库
						</view>
					</view>
				</view>
				<bc-loadmore :status="loadStatus"></bc-loadmore>
			</scroll-view>
		</view>
	
		<view class="pop" v-show="storageShow">
			<view class="pop_content">
				<view class="title">
					订单编号：{{storageData.refund_order}}
				</view>
				<view class="title">
					订单商品：
				</view>
				<view class="goods" v-if="storageData.goods_list">
					<checkbox-group @change="checkboxChange">
						<view class="goods_item" v-for="(item, index) in storageData.goods_list.filter(it => it.warehouse && it.warehouse == params.warehouse_id)" :key="item.goods.goods_id">
							<view class="cell_item_top">
								<view class="img">
									<image v-if="item.goods.goods_image" :src="handleImgUrl(item.goods.goods_image)" mode=""></image>
									<image v-else src="/static/images/status/noimg.png" mode=""></image>
								</view>
								<view class="info">
									<view class="name bc-line-2">
										{{item.goods.goods_name}}
									</view>
									<view class="info_item" v-if="item.goods.goods_unit">
										商品单位：{{item.goods.goods_unit ? (item.goods.goods_unit + (item.goods.goods_unit_name && item.goods.goods_unit_name.length > 2 ? item.goods.goods_unit_name.slice(0,item.goods.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods.goods_unit_scale + item.goods.goods_spec)) : ''}}
									</view>
									<view class="num">
										<text class="bc-musts">入库数量：</text>
										<input style="flex: 1;" placeholder="件数换算个数" type="number" :value="item.goodsNum" @input="handleConversion($event, item, item.goods.goods_unit_scale, 'goods_count')" />件
									</view>
									<view class="num">
										<text class="bc-musts bc-opacity">数量换算：</text>
										<u-number-box style="flex: 1;" buttonSize="25" inputWidth="100rpx" integer v-model="item.goods_count"></u-number-box><text style="margin-left: 10rpx;">{{item.goods.goods_spec ? `${item.goods.goods_spec.split('/')[0]}` : ''}}</text>
									</view>
									<view class="time">
										生产批次：
										<view class="" @click="handleAddTime(index)">
											添加生产批次
										</view>
									</view>
								</view>
								<view class="checked">
									<checkbox :disabled="item.entry_status === 2" :name="item.goods.goods_id" :value="item.goods.goods_id">
									</checkbox>
								</view>
							</view>
							<view class="cell_item_bottom" v-if="item.warehouse_info.length > 0">
								<view class="time_item" v-for="(it, i) in item.warehouse_info" :key="i">
									<view class="time_input" @click="handleSelectTime(index, i)">
										<text class="bc-must-new">生产日期：</text>
										<input placeholder="请选择生产日期" style="pointer-events: none;" disabled type="text" v-model="it.manufacture_date" />
									</view>
									<view class="time_input">
										<text class="bc-must-new">质保期限(月)：</text>
										<input placeholder="请填写质保期限" type="number" v-model="it.warranty"/>
									</view>
									<view class="time_input">
										<text class="bc-must-new">商品数量(件)：</text>
										<input style="flex: 1;" placeholder="件数换算个数" type="number" :value="it.goodsNum" @input="handleConversion($event, it, item.goods.goods_unit_scale, 'count')" />
									</view>
									<view class="time_input">
										<text class="bc-opacity">商品数量</text>({{item.goods.goods_spec.split('/')[0]}})：
										<input placeholder="请填写商品数量" type="number" v-model="it.count"/>
										<text v-if="it.unshipped_count">(剩余{{it.unshipped_count}}{{item.goods.goods_spec.split('/')[0]}})</text>
									</view>
									<view class="del" @click="handleDelTime(index, i)">
										<image src="/static/images/fail.png" mode=""></image>
									</view>
								</view>
							</view>
						</view>
					</checkbox-group>
				</view>
				<view class="cell">
					<view class="must">
						备&emsp;&emsp;注：
					</view>
					<input type="text" placeholder="请输入备注" v-model="note" />
				</view>
				<view class="title">
					相关照片：
				</view>
				<view class="img">
					<bc-uploadImage :multiple="true" :maxCount="5" :imgList="fileList3" @uploadSuccess="uploadSuccess"
						@uploadDelete="uploadDelete"></bc-uploadImage>
				</view>
				<view class="btn">
					<view class="" @click="handleClose">
						取消入库
					</view>
					<view :class="[isCommit ? 'active' : '']" @click="handleCommit">
						确定入库
					</view>
				</view>
			</view>
		</view>
		<!-- <view class="pop" v-show="expressShow">
			<view class="pop_content">
				<expressVue :expressData="expressData" @close="expressShow = false" @commit="handleCommitExpress"></expressVue>
			</view>
		</view> -->
		<bc-picker :defaultIndex="defaultIndex" keyName="warehouse_name" @cancel="showpicker = false" @confirm="handleConfirm3" :show="showpicker"
			:columns="warehouseData" :closeOnClickOverlay="true" @close="showpicker = false"></bc-picker>
	    <u-datetime-picker closeOnClickOverlay @cancel="showTime3 = false" @confirm="handleConfirm4" :show="showTime3"
 	    	v-model="value3" mode="date"></u-datetime-picker>
	</view>
</template>

<script defer>
	// import expressVue from '../component/express.vue';
	import {
		mallOrderInboundRefundList,
		mallOrderInboundRefundEntry,
		mallOrderExpressCreate,
		merchantWarehouseByManager,
		merchantGoodsWarehouseInfoAggregationByDateView
	} from '@/api/warehouse.js'
	export default {
		// components:{
		// 	expressVue
		// },
		data() {
			return {
				statusBarHeight: 0,
				isSearch: false,
				loadStatus: 'loading',
				tabIndex: 0,
				tabList: [
					{name: '全部', id: ""},
					{name: '未入库', id: "0"},
					{name: '部分入库', id: "1"},
					{name: '已入库', id: "2"},
					{name: '不需要入库', id: "3"},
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
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					keyword: "",
					warehouse_id: "",
					entry_status: "" //0未入库 1部分入库 2已入库 3不需要入库
				},
				orderList: [],
				total: '',
				time1: '',
				time2: '',
				storageData: {},
				storageShow: false,
				fileList3: [],
				goodsIdList: [],
				expressShow: false,
				expressData: {
					order_id: "",
					order_code: "",
					warehouse_entry_id: "",
					express_code: "",
					express_name: "",
					car_number: "",
					driver_phone: "",
					driver_name: "",
					express_type: 2,
					bear: 1,
					images_list: [],
					amount: 0,
					order_list: []
				},
				showpicker: false,
				warehouseData: [],
				defaultIndex: [0],
				ckName: '',
 				isCommit: false,
				note: '',
 				showTime3: false,
 				value3: Date.now(),
 				selectIndex: '',
 				selectIndex1: '',
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getWarehouseList()
		},
		methods: {
			handleRightClick(){
				uni.navigateTo({
					url: "/pages/warehouse/inventory/recordList?type=3"
				})
			},
			handleConversion(e, item, scale, type){
				item.goodsNum = Math.abs(e.detail.value)
				item[type] = Math.round(Math.abs(e.detail.value) * scale);
			},
			handleConfirm4(e) {
 				this.storageData.goods_list[this.selectIndex].warehouse_info[this.selectIndex1].manufacture_date = this.getTimes(e.value)
 				this.showTime3 = false
 			},
 			handleSelectTime(index, i){
 				this.selectIndex = index
 				this.selectIndex1 = i
 				this.showTime3 = true
 			},
 			handleAddTime(index){
 				this.storageData.goods_list[index].warehouse_info.unshift({
 					manufacture_date: '',
 					warranty: '',
 					count: ''
 				})
 			},
 			handleDelTime(index, i){
 				this.storageData.goods_list[index].warehouse_info.splice(i, 1)
 			},
			updateSell(){
				this.params.page = 1
				this.orderList = []
				this.getOrderList()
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
			handleCommitExpress(){
				this.expressShow = false
				this.expressData.order_list = []
				mallOrderExpressCreate(this.expressData).then(res => {
					uni.$u.toast("填写物流单成功");
					this.params.page = 1
					this.orderList = []
					this.getOrderList()
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleLogistics(item){
				this.expressShow = true
				this.expressData.order_id = item.order_id
				this.expressData.order_list = item.warehouse_entry
				this.expressData.order_code = ''
				this.expressData.warehouse_entry_id = ''
				this.expressData.express_code = ''
				this.expressData.express_name = ''
				this.expressData.car_number = ''
				this.expressData.driver_phone = ''
				this.expressData.driver_name = ''
				this.expressData.bear = 1
				this.expressData.images_list = []
				this.expressData.amount = 0
			},
			handleCommit() {
				if(this.isCommit) return
				if(this.goodsIdList.length <= 0){
					uni.$u.toast('请选择入库商品');
					return
				}
				
				const arr1 = this.storageData.goods_list
					.filter(item => this.goodsIdList.includes(item.goods.goods_id))
					.map(item => ({
						goods_id: item.goods.goods_id,
						goods_count: item.goods_count,
  						warehouse_info: item.warehouse_info.length > 0 ? item.warehouse_info.map(it => ({
 							manufacture_date: it.manufacture_date,
 							warranty: it.warranty,
 							goods_info_count: it.count
 						})) : []
					}));
				let isTrue = this.validateGoodsData(arr1)
 				if(!isTrue.valid){
 					uni.$u.toast(isTrue.error);
 					return
 				}
				
				this.isCommit = true
				uni.showLoading({
					title: '入库中',
					mask: true
				});
				const arr2 = this.fileList3.map(item => item.url)
				mallOrderInboundRefundEntry({
					refund_id: this.storageData.refund_id,
					goods_list: arr1,
					images_list: arr2,
					note: this.note
				}).then(res => {
					uni.$u.toast("入库成功");
					this.handleClose()
					this.params.page = 1
					this.orderList = []
					this.getOrderList()
				}).catch(err => {
					uni.$u.toast(err.msg);
				}).finally(() =>{
 					this.isCommit = false
 					uni.hideLoading();
 				})
			},
			validateGoodsData(goodsList) {
 			    for (let item of goodsList) {
 			        let totalGoodsInfoCount = 0;
 			        for (let warehouse of item.warehouse_info) {
 			            if (!warehouse.manufacture_date) {
 			                return { valid: false, error: `生产日期不能为空` };
 			            }
 						const warranty = parseInt(warehouse.warranty);
 						if (!warehouse.warranty || isNaN(warranty) || warranty <= 0 || warranty.toString() !== warehouse.warranty.toString()) {
 						    return { valid: false, error: '质保期限不能为空且需为正整数' };
 						}
 						const goods_count = parseInt(warehouse.goods_info_count);
 						if (!warehouse.goods_info_count || isNaN(goods_count) || goods_count <= 0 || goods_count.toString() !== warehouse.goods_info_count.toString()) {
 						    return { valid: false, error: '商品数量不能为空且需为正整数' };
 						}
 			            totalGoodsInfoCount += Number(warehouse.goods_info_count);
 			        }
 			        if (totalGoodsInfoCount > item.goods_count) {
 			            return { valid: false, error: `生产批次累积商品数量不能大于${item.goods_count}` };
 			        }
 			    }
 			    return { valid: true };
 			},
			checkboxChange(item) {
				this.goodsIdList = item.detail.value
			},
			handleClose() {
				this.note = ''
				this.storageShow = false
				this.storageData = {}
				this.fileList3 = []
				this.goodsIdList = []
			},
			handleStorage(item) {
				this.storageShow = true
				// this.storageData.goods_list.forEach(item => this.$set(item, "warehouse_info", []))
				let obj = JSON.parse(JSON.stringify(item))
 				merchantGoodsWarehouseInfoAggregationByDateView({
 					warehouse_id: this.params.warehouse_id,
 					goods_id_list: obj.goods_list.map(item => item.goods.goods_id)
 				}).then(res => {
 					if(res.length > 0){
						obj.goods_list.forEach((item, index) => this.$set(item, "warehouse_info", res.find(it => item.goods_id == it.goods_info.id).list))
 						this.storageData = obj
 					}else{
 						this.storageData = obj
						this.storageData.goods_list.forEach(item => this.$set(item, "warehouse_info", []))
 					}
					if(this.storageData.goods_list <= 0) return
					this.storageData.goods_list.forEach(item =>{
						item.goodsNum = this.handleUnitConversion(item.goods_count, Number(item.goods.goods_unit_scale))
						if(item.warehouse_info.length > 0){
							item.warehouse_info.forEach(it =>{
								it.goodsNum = this.handleUnitConversion(it.count, Number(item.goods.goods_unit_scale))
							})
						}
					})
 				}).catch(err => {
 					uni.$u.toast(err.msg);
 				})
			},
			uploadSuccess(item) {
				this.fileList3.push({
					url: item
				})
			},
			uploadDelete(item) {
				this.fileList3.splice(item.index, 1)
			},
			// handleRightClick() {
			// 	this.showTime = !this.showTime
			// 	if (this.showTime) {
			// 		this.timeIndex = 0
			// 		this.params.start_date = this.timeSlotChange('本月').slice(0, this.timeSlotChange('本月').indexOf(' '))
			// 		this.params.end_date = this.timeSlotChange('本月').slice(this.timeSlotChange('本月').indexOf(' ') + 1, this
			// 			.timeSlotChange('本月').length)
			// 		this.params.page = 1
			// 		this.orderList = []
			// 		this.getOrderList()
			// 	} else {
			// 		this.params.start_date = ""
			// 		this.params.end_date = ""
			// 		this.params.page = 1
			// 		this.orderList = []
			// 		this.getOrderList()
			// 	}
			// },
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
				this.params.entry_status = item.id
				this.orderList = []
				this.getOrderList()
			},
			handleDetail(id) {
				uni.navigateTo({
					url: `/pages/warehouse/return/detail?id=${id}&warehouse=` + this.params.warehouse_id
				})
			},
			getOrderList() {
				this.loadStatus = 'loading'
				if (this.params.end_date) {
					this.params.end_date = this.params.end_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				if (this.params.start_date) {
					this.params.start_date = this.params.start_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				mallOrderInboundRefundList(this.params).then(res => {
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

		.pop {
			position: fixed;
			left: 0;
			top: 0;
			width: 100vw;
			height: 100vh;
			background-color: rgba(0, 0, 0, .4);
			z-index: 999;

			.pop_content {
				padding: 20rpx;
				position: absolute;
				left: 0;
				bottom: 0;
				width: 100%;
				background-color: #fff;
				font-size: 25rpx;

				.title {
					margin-bottom: 10rpx;
				}

				.goods {
					padding: 0rpx 10rpx;
					max-height: 50vh;
					overflow-y: scroll;
                    background-color: #f3f4f6;
                    
                    .goods_item {
                    	border-bottom: 6rpx dashed #fa685d;
                    	.cell_item_top{
                    		padding: 10rpx 0rpx;
                    		display: flex;
                    		
                    		.img {
                    			image {
                    				width: 120rpx;
                    				height: 120rpx;
                    				vertical-align: bottom;
                    			}
                    		}
                    		
                    		.info {
                    			margin: 0rpx 10rpx;
                    			flex: 1;
                    		
                    			.name {
                    				margin-bottom: 10rpx;
                    			}
                    			.num{
                    				margin-top: 10rpx;
                    				display: flex;
                    				align-items: center;
									text{
										font-size: 24rpx;
									}
                    				input{
                    					padding: 5rpx 10rpx;
                    					border-bottom: 1rpx solid #ebecee;
                    					font-size: 24rpx;
										background-color: #fff;
                    					flex: 1;
                    				}
                    			}
                    			.time{
                    				margin-top: 5rpx;
                    				display: flex;
                    				align-items: center;
                    				view{
                    					padding: 0rpx 15rpx;
                    					display: flex;
                    					align-items: center;
                    					justify-content: center;
                    					height: 50rpx;
                    					background-color: #6cd12d;
                    					color: #fff;
                    					font-size: 24rpx;
                    				}
                    			}
                    		}
                    	}
                    	.cell_item_bottom{
                    		flex: 1;
                    		.time_item{
                    			position: relative;
                    			margin-bottom: 10rpx;
                    			padding: 0rpx 5rpx;
                    			font-size: 24rpx;
                    			border-radius: 5rpx;
                    			background-color: #fff;
                    			.time_input{
                    				display: flex;
                    				align-items: center;
									position: relative;
                    				input{
                    					padding: 8rpx;
                    					border-bottom: 1rpx solid #ececec;
                    					font-size: 24rpx;
                    					flex: 1;
                    				}
                    			}
                    			.del{
                    				position: absolute;
                    				top: 0rpx;
                    				right: 0rpx;
                    				image{
                    					width: 45rpx;
                    					height: 45rpx;
                    					vertical-align: bottom;
                    				}
                    			}
                    		}
                    	}
                    }
				}
				
				.cell{
					display: flex;
					align-items: center;
					width: 100%;
					.must{
						margin-bottom: 10rpx;
					}
					input{
						flex: 1;
						margin-right: 10rpx;
						padding: 10rpx 20rpx;
						font-size: 24rpx;
						background-color: #fff;
						border-bottom: 1rpx solid #f8f8f8;
					}
				}
				

				.img {
					padding: 0rpx 10rpx;
				}

				.btn {
					margin-top: 10rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					width: 100%;

					view {
						width: 48%;
						height: 80rpx;
						line-height: 80rpx;
						text-align: center;
						background-color: #6fcb28;
						color: #fff;
					}

					view:nth-child(1) {
						background-color: #fff;
						border: 1rpx solid #dddddd;
						color: #666;
					}
					
					.active{
 						background-color: #ccc;
 						color: #fff;
 					}
				}
			
			}
		}
	}
</style>