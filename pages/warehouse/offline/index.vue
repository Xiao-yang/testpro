<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="线下销售单出库" :text="ckName ? ('(' + ckName + ')') : ''" :showBack="true" :rightBtn="showTime ? '取消筛选' : '时间筛选'"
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
				<u-search placeholder="请输入订单号/物流单号/商品名称" v-model="params.key_word" @custom="handleSearch" @search="handleSearch"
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
				<view class="item" v-for="item in orderList" :key="item.id" @click="handleDetail(item.id)">
					<view class="num">
						<text>订单编号：{{item.order_code}}</text>
						<text v-show="item.order_goods_status == 2" class="list_type">已出库</text>
						<text v-show="item.order_goods_status == 3" class="list_type">部分出库</text>
					</view>
					<view class="name">
						销售仓库：{{item.warehouse_name}}
					</view>
					<view class="name">
						客户名称：{{item.buyer_name}}
					</view>
					<view class="name">
						客户地址：{{item.buyer_name + item.buyer_phone + item.buyer_province + item.buyer_city + item.buyer_area + item.buyer_address}}
					</view>
					<view class="time">
						下单时间：{{item.c_time}}
					</view>
					<view class="time">
						订单备注：{{item.order_info}}
					</view>
					<view class="btn">
						<view style="background-color: #fca61d;" @click.stop="handleGoLogistics(item)">
							物流单
						</view>
						<!-- <view style="background-color: #fca61d;" @click.stop="handleLogistics(item)">
							物流单
						</view> -->
						<view class="" @click.stop="handleStorage(item)" v-if="item.order_goods_status !== 2 && item.status === 1">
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
					订单编号：{{storageData.order_code}}
				</view>
				<view class="title">
					订单商品：
				</view>
				<view class="goods" v-if="storageData">
					<checkbox-group @change="checkboxChange">
						<view class="goods_item" v-for="(item, index) in storageData.goods_list" :key="item.goods_id">
							<view class="img">
								<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" mode=""></image>
								<image v-else src="/static/images/status/noimg.png" mode=""></image>
							</view>
							<view class="info">
								<view class="name bc-line-2">
									{{item.goods_name}}
								</view>
								<view class="num">
									<text class="">商品规格：</text>
									{{item.goods_unit ? (item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods_unit_scale + item.goods_spec)) : ''}}
								</view>
								<view class="num">
									已出库数：{{item.outbound_count}} <text style="margin-left: 10rpx;">{{item.specification_type === 1 ? '件' : (item.goods_spec ? `${item.goods_spec.split('/')[0]}` : '')}}</text>
								</view>
								<view class="num">
									未出库数：{{item.unshipped_count}} <text style="margin-left: 10rpx;">{{item.specification_type === 1 ? '件' : (item.goods_spec ? `${item.goods_spec.split('/')[0]}` : '')}}</text>
								</view>
								<!-- <view class="num">
									<text class="bc-musts">出库数量：</text>
									<input style="flex: 1;" placeholder="件数换算个数" type="number" :value="item.goodsNum" @input="handleConversion($event, item, item.goods_unit_scale)" />件
								</view> -->
								<view class="num">
									<text class="bc-musts">出库数量：</text>
									<u-number-box :max="item.count" buttonSize="25" inputWidth="100rpx" integer v-model="item.initialCount"></u-number-box><text style="margin-left: 10rpx;">{{item.specification_type === 1 ? '件' : (item.goods_spec ? `${item.goods_spec.split('/')[0]}` : '')}}</text>
								</view>
								<view class="num" @click="handleSelectTime(index)">
									<text class="">生产日期：</text>
									<input v-model="item.manufacture_date" disabled type="text" style="pointer-events: none;" placeholder="请选择生产日期"/>
								</view>
								<view class="num">
									<text class="">有&ensp;效&ensp;期：</text>
									<input v-model="item.warranty" type="number" placeholder="请填写有效期" />( 月 )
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
		<u-datetime-picker closeOnClickOverlay @cancel="showTime3 = false" @confirm="handleConfirm4" :show="showTime3"
			v-model="value3" mode="date"></u-datetime-picker>
	</view>
</template>

<script defer>
	// import expressVue from '../component/express.vue';
	import {
		offlineOrderList,
		offlineOrderOutbound
	} from '@/api/user.js'
	import {
		purchaseOrderExpressCreate,
		merchantWarehouseByManager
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
				tabList: [{
						name: '全部',
						id: 1
					},
					{
						name: '待支付',
						id: 2
					},
					{
						name: '待发货',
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
					order_by: "",
					page: 1,
					size: 20,
					status: 1, //1 全部 2 未支付 3 未发货
					start_date: "",
					end_date: "",
					key_word: "",
					supplier_id: "",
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
					express_type: 1,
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
				selectIndex: ''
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
						this.params.key_word = orderNumber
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
						warehouse_id: ''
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
						const targetProduct = this.storageData.goods_list.find(itemA => 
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
			// handleConversion(e, item, scale){
			// 	item.goodsNum = Math.abs(e.detail.value)
			// 	item.goods_count = Math.round(Math.abs(e.detail.value) * scale);
			// },
			handleGoLogistics(item){
				uni.navigateTo({
					url: `/pages/warehouse/offline/logistics?id=${item.id}&wId=${this.params.warehouse_id}`
				})
			},
			handleConfirm4(e) {
				this.storageData.goods_list[this.selectIndex].manufacture_date = this.getTimes(e.value)
				this.showTime3 = false
			},
			handleSelectTime(index){
				this.selectIndex = index
				this.showTime3 = true
			},
			updateRestock(){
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
				purchaseOrderExpressCreate(this.expressData).then(res => {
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
				this.expressData.order_id = item.id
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
				const arr1 = this.storageData.goods_list
					.filter(item => this.goodsIdList.includes(item.goods_id))
					.map(item => ({
						goods_id: item.goods_id,
						goods_count: item.initialCount,
						manufacture_date: item.manufacture_date,
						warranty: item.warranty
					}));
				// let obj = this.checkGoodsList(arr1)
				// if(!obj.valid){
				// 	uni.$u.toast(obj.error);
				// 	return
				// }
				this.isCommit = true
				uni.showLoading({
					title: '出库中',
					mask: true
				});
				const arr2 = this.fileList3.map(item => item.url)
				
				offlineOrderOutbound({
					order_id: this.storageData.id,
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
			checkGoodsList(goodsList) {
				for (let item of goodsList) {
				    if (!item.manufacture_date) {
				        return { valid: false, error: '生产日期不能为空' };
				    }
				    // 确保 warranty 是大于零的正整数且没有小数部分
				    const warranty = parseInt(item.warranty);
				    if (!item.warranty || isNaN(warranty) || warranty <= 0 || warranty.toString() !== item.warranty.toString()) {
				        return { valid: false, error: '有效期不能为空且需为正整数' };
				    }
				}
				return { valid: true };
			},
			// checkboxChange(item) {
			// 	this.goodsIdList = item.detail.value
			// },
			checkboxChange(item) {
				let goodsId = this.findSingleDifference(item.detail.value,this.goodsIdList)
				const targetProduct = this.storageData.goods_list.find(item => item.goods_id == goodsId);
				if(item.detail.value.length > this.goodsIdList.length){ // 选中
					targetProduct.isChecked = true
				}else{
					targetProduct.isChecked = false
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
				this.storageData = JSON.parse(JSON.stringify(item))
				this.storageData.goods_list.forEach(item =>{
					this.$set(item, 'isChecked', false)
					this.$set(item, 'initialCount', 1)
					item.count = item.goods_count
					item.manufacture_date = ""
					item.warranty = ""
					// item.goodsNum = this.handleUnitConversion(item.goods_count, Number(item.goods_unit_scale))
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
					url: "/pages/warehouse/offline/detail?id=" + id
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
				offlineOrderList(this.params).then(res => {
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
					// padding: 0rpx 10rpx;
					max-height: 50vh;
					overflow-y: scroll;

					.goods_item {
						padding: 10rpx 0rpx;
						margin-bottom: 10rpx;
						display: flex;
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
							margin: 0rpx 10rpx;
							flex: 1;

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
									flex: 1;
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