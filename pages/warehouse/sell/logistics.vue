<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="订单物流单列表" :showBack="true"></bc-title>
		<view class="test">
			<view class="search">
				<view class="search_item">
					<u-search shape="square" placeholder="请输入物流单号" v-model="params.key_word" height="60rpx" :clearabled="true"
						@search="handleSearch" @custom="handleSearch"></u-search>
				</view>
			</view>
		</view>
		<view class="content" :style="{ 'paddingTop': '108rpx'}">
			<view style="border-bottom: 1rpx solid #f8f8f8;" v-for="(item,index) in logisticsData" :key="item.id">
				<view class="item">
					<view class="title">
						<text class="bc-line-2">物流单号 - {{item.code}}</text>
					</view>
					<view class="info">
						<view class="info_content">
							<view class="info_item">
 								<view>快递费用：</view>
 								<view>{{item.amount}}元</view>
 							</view>
							<view class="info_item">
								<view>快递公司：</view>
								<view>{{item.express_name}}</view>
							</view>
							<view class="info_item">
								<view>开单时间：</view>
								<view>{{item.c_time}}</view>
							</view>
							<view class="info_item">
								<view>开单商品：</view>
								<text>
									<view class="goods" v-for="it in item.goods_list" :key="it.goods_id">
										<view class="goods_img">
											<image :src="it.goods_image" mode=""></image>
										</view>
										<view class="goods_info">
											<view class="name">
												{{it.goods_name}}
											</view>
											<view class="unit">
												{{it.goods_unit ? (it.goods_unit + (it.goods_unit_name && it.goods_unit_name.length > 2 ? it.goods_unit_name.slice(0,it.goods_unit_name.indexOf('/')) : '') + ' x ' + (it.goods_unit_scale + it.goods_spec)) : ''}}
											</view>
										</view>
										<view class="goods_num">
											x{{it.goods_count}}件
										</view>
									</view>
								</text>
							</view>
							<view class="info_item">
								<view>快递图片：</view>
								<image @click="handlePreview(item.images_list)" :src="it" mode="" v-for="(it, i) in item.images_list" :key="i"></image>
							</view>
						</view>
					</view>
					<view class="btns">
						<view class="" @click="handleDel(item)">删除</view>
						<view class="" @click="handleEdit(item)">修改</view>
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus"></bc-loadmore>
		</view>
		<view class="btn1">
			<view class="" @click="handleStorage">
				新增物流单
			</view>
		</view>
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
								<view class="name">
								    {{item.goods_unit ? (item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods_unit_scale + item.goods_spec)) : ''}}
								</view>
								<view class="num" style="display: flex;align-items: center;">
									<u-number-box inputWidth="120rpx" integer v-model="item.initialCount"></u-number-box>
									<text style="margin-left: 10rpx;">件</text>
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
 						快递费用：
 					</view>
 					<input type="number" placeholder="请输入快递费用" v-model="amount" />
 				</view>
				<view class="cell">
					<view class="must">
						快递单号：
					</view>
					<input @focus="isFocus = true" @blur="isFocus = false" type="text" placeholder="请输入快递单号" v-model="code" />
				</view>
				<view class="cell">
					<view class="must">
						快递公司：
					</view>
					<view class="" @click="expressShow = true">
						<input style="pointer-events: none;" disabled type="text" placeholder="请选择快递公司" v-model="expressName" />
					</view>
				</view>
				<!-- <view class="cell">
					<view class="must">
						快递公司编号：
					</view>
					<input type="text" placeholder="请输入快递公司编号" v-model="expressCoding" />
				</view> -->
				<view class="title">
					快递图片：
				</view>
				<view class="img">
					<bc-uploadImage :multiple="true" :maxCount="3" :imgList="fileList3" @uploadSuccess="uploadSuccess"
						@uploadDelete="uploadDelete"></bc-uploadImage>
				</view>
				<view class="btn">
					<view class="" @click="handleClose">
						取消
					</view>
					<view :class="[isCommit ? 'active' : '']" @click="handleCommit">
						{{isEdit ? '确认修改' : '确认新增'}}
					</view>
				</view>
			</view>
		</view>
		<u-popup mode="bottom" :show="expressShow" @close="expressShow = false">
			<view class="pop1">
				<view class="search">
					<u-search shape="square" placeholder="请输入快递公司名称" v-model="expressParams.key_word" height="60rpx" :clearabled="true"
						@search="handleExpressSearch" @custom="handleExpressSearch"></u-search>
				</view>
				<scroll-view class="lately" :scroll-y="true" @scrolltolower="handleLower">
					<view class="item" v-for="item in expressData" :key="item.id">
						<view class="" @click="handleClickExpress(item)">{{item.name}}</view>
					</view>
					<bc-loadmore :status="expressLoadStatus"></bc-loadmore>
				</scroll-view>
			</view>
		</u-popup>
	</view>
</template>

<script defer>
	import {
		merchantMallOrderDetail,
	} from '@/api/warehouse.js'
	import {
		expressOrderList,
		expressCodeList,
		expressOrderBathDelete,
		expressOrderCreate,
		expressOrderUpdate
	} from '@/api/mall.js'
	import {
		searchGoods
	} from '@/api/goods.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				expressLoadStatus: 'loading',
				statusBarHeight: 0,
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					key_word: "",
					order_no: "",
					order_code: "",
					offline_order_code: "",
					company_id: uni.getStorageSync('userInfo').user_company_id
				},
				expressParams: {
					desc: "yes",
					order_by: "priority",
					page: 1,
					size: 20,
					key_word: ""
				},
				logisticsData: [],
				expressData: [],
				orderId: '',
				warehouseId: '',
				orderDetail: {},
				storageData: {},
				storageShow: false,
				fileList3: [],
				goodsIdList: [],
				isCommit: false,
				code: '',
				expressCoding: '',
				expressName: '',
				expressShow: false,
				isEdit: '',
				isFocus: false,
				amount: ''
			};
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.orderId = options.id
			this.warehouseId = options.wId
			this.getOrderDeatil()
			this.getExpressCodeList()
		},
		onShow() {
			uni.$on('scancodedate', (data) => {
				// 判断code存不存在
				if (!data.code) {
					uni.showToast({
						title: '扫码失败请重扫',
						icon: 'error',
						duration: 2000
					});
					return
				}
				// 判断快递单号是否聚焦,聚焦填写到快递单号
				if(this.isFocus){
					this.code = data.code
					return
				}
				uni.showLoading({
					title: '加载中'
				});
				// 判断是否弹窗是否已展开
				if(!this.storageShow){
					this.handleStorage()
				}
				searchGoods({
					goods_code: data.code,
					goods_keyword: '',
					warehouse_id: this.warehouseId
				}).then(res => {
					if (res.list.length === 0) {
					    uni.hideLoading();
						uni.showToast({
							title: '找不到该商品',
							icon: 'error',
							duration: 2000
						});
					    return;
					}
					const targetProduct = this.storageData.mall_order_goods_outbound_list.find(itemA => 
					    res.list.some(itemB => itemB.goods_id == itemA.goods_id)
					);
					if(targetProduct){
						if(targetProduct.isChecked){
							targetProduct.initialCount += 1
						}else{
							this.goodsIdList.push(targetProduct.goods_id)
							targetProduct.isChecked = true
						}
					}else{
						uni.showToast({
							title: '找不到该商品',
							icon: 'error',
							duration: 2000
						});
					}
					uni.hideLoading();
				}).catch(err => {
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			})
		},
		onHide() {
			uni.$off('scancodedate')
		},
		onUnload() {
			uni.$off('scancodedate')
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getList()
			}, 100);
		},
		methods: {
			handleCommit() {
				if(this.isCommit) return
				if(this.goodsIdList.length <= 0){
					uni.$u.toast('请选择商品');
					return
				}
				if(!this.code || this.code === ''){
					uni.$u.toast('请填写物流单号');
					return
				}
				if(!this.expressName || this.expressName === ''){
					uni.$u.toast('请选择快递公司');
					return
				}
				
				const arr1 = this.storageData.mall_order_goods_outbound_list
					.filter(item => this.goodsIdList.includes(item.goods_id))
					.map(item => ({
						goods_id: item.goods_id,
						goods_count: item.initialCount
					}));
				const arr2 = this.fileList3.map(item => item.url)
				this.isCommit = true
				uni.showLoading({
					title: '操作中',
					mask: true
				});
				if(this.isEdit){
					expressOrderUpdate({
						warehouse_id: this.warehouseId,
 						amount: this.amount,
						id: this.isEdit,
						code: this.code,
						express_coding: this.expressCoding,
						express_name: this.expressName,
						images_list: arr2,
						company_id: uni.getStorageSync('userInfo').user_company_id,
						express_type: 2,
						goods_list: arr1,
					}).then(res => {
						uni.$u.toast("操作成功");
						this.handleClose()
						this.handleSearch()
					}).catch(err => {
						uni.$u.toast(err.msg);
					}).finally(() =>{
						this.isCommit = false
						uni.hideLoading();
					})
				}else{
					expressOrderCreate({
						warehouse_id: this.warehouseId,
 						amount: this.amount,
						order_no: this.params.order_no,
						order_code: "",
						offline_order_code: "",
						code: this.code,
						express_coding: this.expressCoding,
						express_name: this.expressName,
						images_list: arr2,
						company_id: uni.getStorageSync('userInfo').user_company_id,
						express_type: 2,
						goods_list: arr1,
					}).then(res => {
						uni.$u.toast("操作成功");
						this.handleClose()
						this.handleSearch()
					}).catch(err => {
						uni.$u.toast(err.msg);
					}).finally(() =>{
						this.isCommit = false
						uni.hideLoading();
					})
				}
			},
			checkboxChange(item) {
				let goodsId = this.findSingleDifference(item.detail.value,this.goodsIdList)
				const targetProduct = this.storageData.mall_order_goods_outbound_list.find(item => item.goods_id == goodsId);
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
				this.isEdit = ''
				this.code = ''
				this.expressCoding = ''
				this.expressName = ''
				this.amount = ''
				this.storageShow = false
				this.storageData = {}
				this.fileList3 = []
				this.goodsIdList = []
			},
			handleStorage() {
				this.storageShow = true
				let obj = JSON.parse(JSON.stringify(this.orderDetail))
				let newArr = obj.mall_order_goods_outbound_list.filter(item => item.warehouse == this.warehouseId)
				obj.mall_order_goods_outbound_list = newArr
				this.storageData = obj
				this.storageData.mall_order_goods_outbound_list.forEach(item =>{
					this.$set(item, 'isChecked', false)
					this.$set(item, 'initialCount', 1)
				})
			},
			handleDel(item){
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							expressOrderBathDelete({ids: [item.id]}).then(res => {
								uni.$u.toast('删除成功!');
								this.handleSearch()
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			handleEdit(item){
				this.code = item.code
				this.expressCoding = item.express_coding
				this.expressName = item.express_name
				this.amount = item.amount
				this.isEdit = item.id
				this.fileList3 = item.images_list.map(it =>{
					return{
						url: it
					}
				})
				let obj = JSON.parse(JSON.stringify(this.orderDetail))
				const idSet = new Set(item.goods_list.map(it => it.goods_id));
				this.storageData = obj
				this.storageData.mall_order_goods_outbound_list.forEach(it =>{
					if(idSet.has(it.goods_id)){
						this.$set(it, 'isChecked', true)
						const num = item.goods_list.find(its => its.goods_id === it.goods_id).goods_count
						this.$set(it, 'initialCount', num)
					}else{
						this.$set(it, 'isChecked', false)
						this.$set(it, 'initialCount', 1)
					}
				})
				this.goodsIdList = item.goods_list.map(it => it.goods_id)
				this.storageShow = true
			},
			handlePreview(arr){
				uni.previewImage({
					urls: arr
				});
			},
			uploadSuccess(item) {
				this.fileList3.push({
					url: item
				})
			},
			uploadDelete(item) {
				this.fileList3.splice(item.index, 1)
			},
			handleSearch() {
				this.logisticsData = []
				this.params.page == 1
				this.getList()
			},
			getList() {
				this.loadStatus = 'loading';
				expressOrderList(this.params).then(res => {
					if (this.params.page == 1) {
						this.logisticsData = res.list
					} else {
						this.logisticsData = [...this.logisticsData, ...res.list]
					}
					if (this.logisticsData.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.logisticsData.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getOrderDeatil(){
				merchantMallOrderDetail({order_id: this.orderId}).then(res => {
					this.orderDetail = res
					this.params.order_no = this.orderDetail.order_no
					this.getList()
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleClickExpress(item){
				this.expressCoding = item.code
				this.expressName = item.name
				this.expressShow = false
			},
			getExpressCodeList(){
				this.expressLoadStatus = 'loading';
				expressCodeList(this.expressParams).then(res => {
					if (this.expressParams.page == 1) {
						this.expressData = res.list
					} else {
						this.expressData = [...this.expressData, ...res.list]
					}
					if (this.expressData.length === 0) {
						this.expressLoadStatus = 'empty';
					} else if (res.list.length < this.expressParams.size) {
						this.expressLoadStatus = 'nomore';
					} else if (res.count === this.expressData.length) {
						this.expressLoadStatus = 'nomore';
					} else {
						this.expressLoadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleLower(){
				if (this.expressLoadStatus != 'loadmore') {
					return false
				}
				this.expressLoadStatus = 'loading'
				this.expressParams.page += 1
				setTimeout(() => {
					this.getExpressCodeList()
				}, 100);
			},
			handleExpressSearch(){
				this.expressData = []
				this.expressParams.page == 1
				this.getExpressCodeList()
			}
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
		width: 100%;
		background-color: #f8f8f8;
		.test {
			position: fixed;
			left: 0;
			width: 100%;
			z-index: 999;
			.search {
				padding: 10rpx 30rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				height: 88rpx;
				color: #6cd12d;
				background-color: #fff;
				box-sizing: border-box;
				border-bottom: 1rpx solid #f8f8f8;

				.search_item {
					flex: 1;
				}

				.search_qr {
					margin: 0rpx 10rpx;
				}

				.search_calss {
					font-size: 26rpx;
				}
			}
		}

		.content {
			padding: 0rpx 20rpx;
			padding-top: 88rpx;
			padding-bottom: 120rpx;
			width: 100%;

			.item {
				margin-bottom: 20rpx;
				padding: 15rpx 20rpx;
				width: 100%;
				color: #333;
				background-color: #fff;
				border-radius: 20rpx;
				.title{
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 15rpx;
					font-size: 26rpx;
					padding-bottom: 10rpx;
					border-bottom: 1rpx solid #f8f8f8;
					text{
						margin-right: 5rpx;
						flex: 1;
					}
				}
							
				.info {
					display: flex;
					width: 100%;
					font-size: 24rpx;
					color: #92959b;
					.img{
						image{
							width: 100rpx;
							height: 100rpx;
							border-radius: 10rpx;
						}
					}
					.info_content{
						flex: 1;
						.info_item{
							margin-bottom: 2rpx;
							display: flex;
							width: 100%;
							view:nth-child(1){
							}
							view:nth-child(2){
								flex: 1;
								color: #333;
							}
							image{
								margin-right: 15rpx;
								width: 80rpx;
								height: 80rpx;
							}
							text{
								flex: 1;
								.goods{
									margin-bottom: 10rpx;
									padding: 10rpx;
									display: flex;
									width: 100%;
									background-color: #f8f8f8;
									.goods_img{
										image{
											width: 80rpx;
											height: 80rpx;
										}
									}
									.goods_info{
										margin-right: 10rpx;
										flex: 1;
										.unit{
											font-size: 22rpx;
											color: #666;
										}
									}
									.goods_num{
										font-size: 22rpx;
									}
								}
							}
						}
					}
				}
				.btns{
					display: flex;
					justify-content: flex-end;
					width: 100%;
					view{
						margin-left: 20rpx;
						padding: 5rpx 25rpx;
						font-size: 20rpx;
						color: #666;
						border: 1rpx solid #c7c7c7;
						border-radius: 5rpx;
					}
				}
			}
		}
		.btn1 {
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 110rpx;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;
					
			view {
				margin: 0 auto;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 15rpx;
				width: 90%;
				height: 80rpx;
				background-color: #6cd12d;
				color: #fff;
				font-size: 26rpx;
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
		.pop1{
			padding: 20rpx;
			height: 60vh;
			background-color: #fff;
			font-size: 24rpx;
			.search{
				
			}
			.lately{
				padding-top: 10rpx;
				height: calc(60vh - 100rpx);
				.item{
					padding: 15rpx;
					border-bottom: 1rpx solid #f8f8f8;
				}
			}
		}
	}
</style>