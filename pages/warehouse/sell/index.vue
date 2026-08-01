<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="按销售单出库" :text="ckName ? ('(' + ckName + ')') : ''" :showBack="true" :rightBtn="showTime ? '取消筛选' : '时间筛选'"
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
				<view class="search_item">
					<u-search placeholder="请输入订单号/客户名称" v-model="params.keyword" @custom="handleSearch" @search="handleSearch"
						:showAction="true" actionText="搜索" shape="square"></u-search>
					<view class="search_btn" @click="handleClickInput">
						仓库
					</view>
				</view>
				<view class="search_item" style="margin-top: 10rpx;">
					<u-search placeholder="请输入商品名称" v-model="params.goods_keyword" @custom="handleSearch" @search="handleSearch"
						:showAction="true" actionText="搜索" shape="square"></u-search>
					<view class="search_btn" style="opacity: 0;">
						仓库
					</view>
				</view>
			</view>
		</view>
		<view class="content">
			<scroll-view scroll-y="true"
				:style="{ 'height': `calc(100vh - ${statusBarHeight + 44}px - 250rpx - ${!showTime ? '0rpx' : timeIndex === 2 ? '100rpx' : '50rpx'})`}"
				@scrolltolower="handleLoad">
				<view class="item" v-for="item in orderList" :key="item.order_id" @click="handleDetail(item.order_id)">
					<view class="num">
						<text>订单编号：{{item.order_no}}</text>
						<text class="list_type">{{item.order_goods_outbound_status}}</text>
					</view>
					<view class="name">
						支付状态：{{item.pay_status_info}}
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
						<view style="background-color: #fca61d;" @click.stop="handleGoLogistics(item)">
							物流单
						</view>
						<view style="background-color: #5ac725;" @click.stop="handlePrint(item)">
							打印
						</view>
						<!-- <view style="background-color: #fca61d;" @click.stop="handleLogistics(item)">
							物流单
						</view> -->
						<view class="" @click.stop="handleStorage(item)" v-if="item.order_status !== 4 && item.order_status !== 6">
							出库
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
		<view class="pop" v-show="storageShow">
			<view class="pop_content">
				<view class="title">
					订单编号：{{storageData.order_no}}
				</view>
				<view class="title">
					订单商品：
				</view>
				<view class="goods" v-if="storageData.mall_order_goods_outbound_list">
					<checkbox-group @change="checkboxChange">
						<view class="goods_item" v-for="(item, index) in storageData.mall_order_goods_outbound_list" :key="item.goods_id">
							<view class="img">
								<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" mode=""></image>
								<image v-else src="/static/images/status/noimg.png" mode=""></image>
							</view>
							<view class="info">
								<view class="name bc-line-2">
									{{item.goods_name}}
								</view>
								<view class="name bc-line-2">
									已出库数：{{item.outbound_count}} 件
								</view>
								<view class="name bc-line-2">
									未出库数：{{item.unshipped_count}} 件
								</view>
								<view class="num">
									<u-number-box :max="item.count" inputWidth="120rpx" integer v-model="item.initialCount"></u-number-box>
								</view>
								<view class="ctime" v-if="item.list && item.list.length > 0">
								    <view class="ctime_title">
								    	生产批次：
								    </view>
									<view class="ctime_content">
										<view :class="['ctime_item', it.goods_count <= 0 ? 'ctime_no_active' : '', it.isChecked ? 'ctime_active' : '']" v-for="(it, i) in item.list" :key="i" @click="handleSelectTime(item.goods_id, i, it.goods_count <= 0)">
											<view class="ctime_time">
												{{it.manufacture_date}} 至 {{it.expiration_date}}
											</view>
											<view class="ctime_num" v-if="it.goods_count <= 0">
												<text>库存数量：</text>
												<text>{{it.goods_count}}</text>
											</view>
											<view class="ctime_num" v-else @click.stop>
												<text>出库数量：</text>
												<u-number-box :disabled="it.goods_count <= 0" integer inputWidth="100rpx" v-model="it.goods_count"></u-number-box>
											</view>
											<view :class="['ctime_tip', it.isChecked ? 'ctime_tip_active' : '']" v-if="it.goods_count > 0">
												✔
											</view>
										</view>
									</view>
								</view>
							</view>
							<view class="checked">
								<checkbox :checked="item.isChecked" :name="item.goods_id" :value="item.goods_id">
								</checkbox>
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
						取消出库
					</view>
					<view :class="[isCommit ? 'active' : '']" @click="handleCommit">
						确定出库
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
	</view>
</template>

<script defer>
	// import expressVue from '../component/express.vue';
	import {
		merchantMallOrderList,
		mallOrderOutbound,
		mallOrderExpressCreate,
		merchantWarehouseByManager,
		merchantGoodsWarehouseInfoAggregationByDateView
	} from '@/api/warehouse.js'
	import {
		searchGoods
	} from '@/api/goods.js'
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
					{name: '全部', id: 0},
					{name: '未发货', id: 9},
					{name: '待收货', id: 3},
					{name: '已完成', id: 5}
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
					area_keyword: "",
					customer_area_keyword: "",
					goods_keyword: "",
					order_type: 1,
					role_id: "",
					customer_id: "",
					employee_id: "",
					status: 0,
					start_date: "",
					end_date: "",
					export: 0,
					warehouse_id: "",
					role_template: 7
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
				note: ''
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getWarehouseList()
		},
		onShow() {
			uni.$on('scancodedate', (data) => {
				// 判断code存不存在
				if (!data.code) {
					uni.showToast({
						title: '扫码失败请重扫',
						icon: 'error',
						duration: 4000
					});
					return
				}
				// 判断是否选择了订单出库
				if(!this.storageShow){
					// 如果是订单直接搜索订单，其他东西不管
					const prefix = "oRdEr-";
					if (data.code.includes(prefix)) {
					    const orderNumber = data.code.substring(prefix.length);
						this.params.keyword = orderNumber
						this.handleSearch()
					}else{
						uni.showToast({
							title: '请选择出库订单',
							icon: 'error',
							duration: 4000
						});
					}
				}else{
					uni.showLoading({
						title: '加载中'
					});
					searchGoods({
						goods_code: data.code,
						goods_keyword: '',
						warehouse_id: this.params.warehouse_id
					}).then(res => {
						if (res.list.length === 0) {
						    uni.hideLoading();
							uni.showToast({
								title: '找不到该商品',
								icon: 'error',
								duration: 4000
							});
						    return;
						}
						const targetProduct = this.storageData.mall_order_goods_outbound_list.find(itemA => 
						    res.list.some(itemB => itemB.goods_id == itemA.goods_id)
						);
						if(targetProduct){
							if(targetProduct.isChecked){
								// 当数量超出销售数量时，不再追加数量
								if(targetProduct.initialCount >= targetProduct.count){
									uni.showToast({
										title: '数量已达限制',
										icon: 'error',
										duration: 4000
									});
									return
								}
								targetProduct.initialCount += 1
							}else{
								this.goodsIdList.push(targetProduct.goods_id)
								targetProduct.isChecked = true
								if(targetProduct.list && targetProduct.list.length > 0){
									targetProduct.list[0].isChecked = true
								}
							}
						}else{
							uni.showToast({
								title: '找不到该商品',
								icon: 'error',
								duration: 4000
							});
						}
						
						this.$nextTick(() =>{
							uni.hideLoading();
						})
					}).catch(err => {
						uni.hideLoading();
						uni.$u.toast(err.msg);
					})
				}
			})
		},
		onHide() {
			uni.$off('scancodedate')
		},
		onUnload() {
			uni.$off('scancodedate')
		},
		methods: {
			handleGoLogistics(item){
				uni.navigateTo({
					url: `/pages/warehouse/sell/logistics?id=${item.order_id}&wId=${this.params.warehouse_id}`
				})
			},
			handleSelectTime(id, i, isTrue){
				if(isTrue) {
					uni.$u.toast('该批次库存为0，无法选择');
					return
				}
				let Index = this.storageData.mall_order_goods_outbound_list.findIndex(item => item.goods_id == id)
				this.storageData.mall_order_goods_outbound_list[Index].list[i].isChecked = !this.storageData.mall_order_goods_outbound_list[Index].list[i].isChecked
			},
			handlePrint(item){
				uni.navigateTo({
					url: `/pages/warehouse/component/cloudPrint?order_id=${item.order_id}&order_no=` + item.order_no
				})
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
					uni.$u.toast('请选择出库商品');
					return
				}
				
				const arr1 = this.storageData.mall_order_goods_outbound_list
					.filter(item => this.goodsIdList.includes(item.goods_id))
					.map(item => ({
						mall_goods_id: item.mall_goods_id,
						goods_count: item.initialCount,
						warehouse_id: item.warehouse ? item.warehouse : '',
						warehouse_info: item.list && item.list.length > 0 ? item.list.filter(it => it.isChecked).map(it => ({
							manufacture_date: it.manufacture_date,
							goods_info_count: it.goods_count,
						})) : []
					}));
			    let obj = this.validateGoodsData(arr1)
				if(!obj.valid){
					uni.$u.toast(obj.error);
					return
				}
				const arr2 = this.fileList3.map(item => item.url)
				this.isCommit = true
				uni.showLoading({
					title: '出库中',
					mask: true
				});
				mallOrderOutbound({
					order_id: this.storageData.order_id,
					goods_list: arr1,
					images_list: arr2,
					note: this.note
				}).then(res => {
					uni.$u.toast("出库成功");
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
			        let totalGoodsInfoCount = item.warehouse_info.reduce((sum, warehouse) => sum + warehouse.goods_info_count, 0);
			        if (totalGoodsInfoCount > item.goods_count) {
			            return { valid: false, error: `生产批次出库数量超出，请修改` };
			        }
			    }
			    return { valid: true };
			},
			checkboxChange(item) {
				let goodsId = this.findSingleDifference(item.detail.value,this.goodsIdList)
				const targetProduct = this.storageData.mall_order_goods_outbound_list.find(item => item.goods_id == goodsId);
				if(item.detail.value.length > this.goodsIdList.length){ // 选中
					targetProduct.isChecked = true
					if(targetProduct.list && targetProduct.list.length > 0){
						targetProduct.list[0].isChecked = true
					}
				}else{
					targetProduct.isChecked = false
					if(targetProduct.list && targetProduct.list.length > 0){
						targetProduct.list.forEach(item => item.isChecked = false)
					}
				}
				this.goodsIdList = item.detail.value
			},
			findSingleDifference(arr1, arr2) {
			    const longer = arr1.length > arr2.length ? arr1 : arr2;
			    const shorter = arr1.length > arr2.length ? arr2 : arr1;
			    const shorterSet = new Set(shorter);
			    return longer.find(item => !shorterSet.has(item));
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
				let obj = JSON.parse(JSON.stringify(item))
				let newArr = obj.mall_order_goods_outbound_list.filter(item => item.warehouse == this.params.warehouse_id)
				obj.mall_order_goods_outbound_list = newArr
				
				merchantGoodsWarehouseInfoAggregationByDateView({
					warehouse_id: this.params.warehouse_id,
					goods_id_list: obj.mall_order_goods_outbound_list.map(item => item.goods_id)
				}).then(res => {
					if(res.length > 0){
						obj.mall_order_goods_outbound_list.forEach((item, index) =>{
							item.list = res.find(it => item.goods_id == it.goods_info.id).list
						})
						this.storageData = obj
					}else{
						this.storageData = obj
					}
					this.storageData.mall_order_goods_outbound_list.forEach(item =>{
						this.$set(item, 'isChecked', false)
						this.$set(item, 'initialCount', 1)
						if(item.list && item.list.length > 0){
							item.list.forEach(it =>{
								this.$set(it, 'isChecked', false)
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
				this.params.status = item.id
				this.orderList = []
				this.getOrderList()
			},
			handleDetail(id) {
				uni.navigateTo({
					url: `/pages/warehouse/sell/detail?id=${id}&warehouse=` + this.params.warehouse_id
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
				merchantMallOrderList(this.params).then(res => {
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
				height: 150rpx;
				.search_item{
					display: flex;
					align-items: center;
				}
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

					.goods_item {
						padding: 10rpx 0rpx;
						margin-bottom: 10rpx;
						display: flex;
						// align-items: center;
						justify-content: space-between;
						border-bottom: 1rpx solid #dddddd;

						.img {
							image {
								width: 120rpx;
								height: 120rpx;
								vertical-align: bottom;
							}
						}

						.info {
							margin: 0rpx 15rpx;
							flex: 1;

							.name {
								margin-bottom: 10rpx;
							}
							.ctime{
								.ctime_content{
									.ctime_item{
										position: relative;
										margin-top: 5rpx;
										padding: 0rpx 10rpx;
										border: 1rpx solid #666;
										border-radius: 5rpx;
										.ctime_time{
											margin-top: 5rpx;
										}
										.ctime_num{
											display: flex;
											align-items: center;
											input{
												flex: 1;
											}
										}
										.ctime_tip{
											position: absolute;
											right: -45rpx;
											top: 40%;
											transform: translate(0, -50%);
											color: #ccc;
											font-weight: bold;
											font-size: 32rpx;
										}
										.ctime_tip_active{
											color: #6fcb28;
										}
									}
									.ctime_no_active{
										color: #ccc;
										border: 1rpx solid #ccc;
									}
									.ctime_active{
										border: 1rpx solid #6fcb28;
										background-color: rgba(111, 203, 40, .5);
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