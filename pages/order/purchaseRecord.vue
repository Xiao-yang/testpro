<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="进货开单列表" :rightBtn="isSearch ? '取消搜索' : '搜索'" @rightClick="handleSearchClick" :showBack="true"></bc-title>
		<u-sticky :offsetTop="statusBarHeight + 44">
			<u-tabs :list="list1" @click="handleTab" lineWidth="150rpx" lineHeight="4rpx"></u-tabs>
			<SelectTime :searchParams="searchParams" :value2.sync="value2" @selectTime1="handleSelectTime1" @selectTime2="handleSelectTime2" @handleExport="handleExport" :isSearch="isSearch" :value1.sync="value1" :time1.sync="time1" :time2.sync="time2" @search="handleSearch" @change="handleSearch"></SelectTime>
		</u-sticky>
		<view class="content">
			<view class="tip">
				共{{ total }}条记录
			</view>
			<view class="item" v-for="item in PurchaseOrderList" :key="item.order_id" @click="handleDetail(item.order_id)">
				<view class="text">
					<text>订单号:</text>
					<text>{{item.order_code}}</text>
				</view>
				<view class="text">
					<text>开单日期:</text>
					<text>{{item.order_create_time}}</text>
				</view>
				<view class="text">
					<text>供应商:</text>
					<text>{{item.supplier_name}}</text>
				</view>
				<view class="text">
					<text>总数量:</text>
					<text>{{item.order_goods_count}}</text>
				</view>
				<view class="text" style="display: flex;" v-if="item.search_goods && item.search_goods.length > 0">
 					<view style="width: 180rpx;">商品:</view>
 					<view style="flex: 1;">
 					    <span style="color: red;" v-for="(it, i) in item.search_goods" :key="it">{{it}}{{item.search_goods.length != 1 && i != (item.search_goods.length - 1) ? ' , ' : ''}}</span>
 					</view>
 				</view>
 				<view class="text" style="display: flex;" v-if="item.search_brand && item.search_brand.length > 0">
 					<view style="width: 180rpx;">品牌:</view>
 					<view style="flex: 1;">
 					    <text style="color: red;" v-for="(it, i) in item.search_brand" :key="it">{{it}}{{item.search_brand.length != 1 && i != (item.search_brand.length - 1) ? ' , ' : ''}}</text>
 					</view>
 				</view>
				<view class="text name">
					<text>类型:</text>
					<text>{{item.order_type_info}}</text>
				</view>
				<view class="text">
					<text>总金额:</text>
					<text>{{item.order_sale_price}} 元</text>
				</view>
				<view class="text">
					<text>备注:</text>
					<text class="bc-line-1">{{item.order_info}}</text>
				</view>
				<view class="text" v-if="tabIndex === 0">
					<text>状态:</text>
					<view style="display: flex;align-items: center;">
						<view class="status" :style="{backgroundColor: item.order_goods_status_info == '已发货'? '#6cd12d' : '#ea1b6c'}">{{item.order_goods_status_info == '已发货'? '已入库' : '未入库'}}</view>
						<view class="status" :style="{backgroundColor: item.order_pay_status_info == '已支付'? '#6cd12d' : '#ea1b6c'}">{{item.order_pay_status_info}}</view>
					</view>
				</view>

				<view class="btn" v-if="tabIndex === 2">
					<view class="" @click.stop="handleDel(item)">
						取消开单
					</view>
					<view class="" style="background-color: #6cd12d;" @click.stop="handleWarehouse(item)">
						入库
					</view>
				</view>
				<view class="btn1" v-else-if="tabIndex === 1">
					<view class="">
						<text>已付金额:</text>
						<text>
							<text>{{ 0 }}</text> 元
						</text>
					</view>
					<view class="" style="background-color: #6cd12d;" @click.stop="handlePay(item)">
						付款给供应商
					</view>
				</view>
				<view class="btn" v-if="isEmployee && tabIndex === 0">
					<view class="" style="background-color: #6cd12d;" @click.stop="handleAddCode(item.order_id)">
						添加物流单号
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
		</view>
		<bc-export-data :showExport="showExport" :fileUrl="fileUrl" orderName="进货订单" @handleClose1="showExport = false"></bc-export-data>
		<bc-popup :show="showScan" mode="bottom" :round="10"  @close="showScan = false">
 			<view class="lately_title">选择商品</view>
 			<scroll-view class="lately" :scroll-y="true">
 			    <view class="item" v-for="item in scanList" :key="item.goods_id" @click="handleScanCommit(item)">
 			    	<view class="img">
 			    		<image :lazy-load="true" v-if="item.goods_image" :src="item.goods_image" mode="aspectFill"></image>
 						<image :lazy-load="true" v-else src="/static/images/status/noimg.png" mode="aspectFill"></image>
 			    	</view>
 					<view class="info">
 						<view class="info_item">
 							<view class="view1">商品品牌:</view>
 							<view class="view2">{{item.goods_brand}}</view>
 						</view>
 						<view class="info_item">
 							<view class="view1">商品名称:</view>
 							<view class="view2">{{item.goods_name}}</view>
 						</view>
 						<view class="info_item">
 							<view class="view1">商品单位:</view>
 							<view class="view2 bc-line-2">{{item.goods_unit ? (item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods_unit_scale + item.goods_spec)) : ''}}</view>
 						</view>
 						<view class="info_item">
 							<view class="view1">价格:</view>
 							<view class="view2">{{item.goods_sale_price}}</view>
 						</view>
 						<view class="info_item">
 							<view class="view1">库存:</view>
 							<view class="view2">{{item.goods_stock}}</view>
 						</view>
 					</view>
 			    </view>
 			</scroll-view>
 		</bc-popup>
	    <bc-popup :show="isShowNo" mode="center" :round="10"  @close="isShowNo = false">
 	    	<view class="return" style="width: 80vw;">
 	    		<view class="return_title">
 	    			添加物流单号
 	    		</view>
 	    		<view class="return_input" style="margin-bottom: 50rpx;">
 	    			<text>物流单号:</text><textarea style="max-height: 40vh;overflow-y: scroll;" :maxlength="-1"  :autoHeight="true" placeholder="请填写物流单号" v-model="addCode.order_info"></textarea>
 	    		</view>
 	    		<view class="return_btn" @click="handleAddCodeCommit">
 	    			确认
 	    		</view>
 	    	</view>
 	    </bc-popup>
	</view>
</template>

<script defer>
	import SelectTime from './component/selectTime.vue'
	import {
		purchaseOrderList,
		purchaseOrderUpdate,
		orderExport,
		purchaseOrderUpdateOrderInfo
	} from '@/api/user.js'
	import {
	 		searchGoods
	 	} from '@/api/goods.js'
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
					name: '所有订单'
				}, {
					name: '未付款',
				},{
					name: '未入库',
				}],
				params: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					desc: "123",
					order_by: "",
					page: 1,
					size: 15,
					status: '1', //1 全部 2 未支付 3 未发货
					start_date: "",
					end_date: "",
					keyword: "",
					supplier_id: ""
				},
				PurchaseOrderList:[],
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
				isShowPop: false,
				exportParams:{
 					company_id: uni.getStorageSync('userInfo').user_company_id,
 					warehouse_id: "",
 					customer_id: "",
 					supplier_id: "",
 					goods_id: "",
 					order_id: "",
 					order_type: 1,
 					order_pay_status: 0,
 					order_goods_status: 0,
 					start_date: "",
 					end_date: "",
 					keyword: "",
 					order_by: "",
 					desc: ""
 				},
 				showExport: false,
 				showQr: false,
 				fileUrl: '',
				scanList: [],
 				showScan: false,
 				searchParams: {
 					desc: "123",
 					order_by: "",
 					start_date: "",
 					end_date: "",
 					keyword: "",
 				},
				isShowNo: false,
 				addCode: {
 					order_id: '',
 					order_info: ''
 				}
			};
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			if(options.ID){
				this.time1 = options.start_date ? options.start_date : this.time1
				this.time2 = options.end_date ? options.end_date : this.time2
				this.value1 = options.start_date ? options.start_date : this.value1
				this.value2 = options.end_date ? options.end_date : this.value2
				this.params.end_date = options.end_date || ''
				this.params.start_date = options.start_date || ''
				this.params.supplier_id = options.ID
			}
			this.params.page = 1
			this.getPurchaseOrderList()
		},
		onShow() {
			uni.$on('scancodedate', (data) => {
 				searchGoods({
 					goods_keyword: data.code,
 					warehouse_id: '0'
 				}).then(res => {
 					if (res.list.length > 0) {
 						if(res.list.length > 1){
 							this.showScan = true
 							this.scanList = res.list
 						}else{
 							this.isSearch = true
 							this.params.keyword = res.list[0].goods_name
 							this.searchParams.keyword = res.list[0].goods_name
 						}
 					} else {
 						uni.$u.toast('暂无该商品信息');
 					}
 				}).catch(err =>{
 					uni.$u.toast(err.msg);
 				})
 			})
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
		onHide() {
 			// 移除监听事件      
 			uni.$off('scancodedate')
 			this.showScan = false
 		},
 		onUnload() {
 			uni.$off('scancodedate')
 		},
		methods: {
			updateList(){
				this.PurchaseOrderList = []
				this.params.page = 1
				this.getPurchaseOrderList()
			},
			handleAddCode(id) {
 				this.addCode.order_id = id
 				this.isShowNo = true
 			},
 			handleAddCodeCommit() {
 				if (this.addCode.order_info === '') {
 					uni.$u.toast('请填写物流单号');
 					return
 				}
 				purchaseOrderUpdateOrderInfo(this.addCode).then((res) => {
 					uni.$u.toast('物流单号填写成功');
 					this.isShowNo = false
 					this.addCode.order_info = ''
 					this.params.page = 1
 					this.PurchaseOrderList = []
 					this.getPurchaseOrderList()
 				}).catch(err => {
 					uni.$u.toast(err.msg);
 				})
 			},
			handleScanCommit(item){
 				this.showScan = false
 				this.isSearch = true
 				this.params.keyword = item.goods_name
 				this.searchParams.keyword = item.goods_name
 			},
			handleExport(){
 			    if (this.PurchaseOrderList.length <= 0) {
 			    	uni.showModal({
 			    		title: '提示',
 			    		content: '搜索数据为空，无法导出！',
 			    		showCancel: false,
 			    		success: (res) => {
 			    			if (res.confirm) {
 			    			}
 			    		}
 			    	});
 			    } else {
 			    	this.exportOrder()
 			    }
 			},
			sendPay(DATA){
				console.log(DATA);
			},
			handleSearchClick(){
				this.isSearch = !this.isSearch
				this.params.desc = '123'
				this.params.keyword = ''
				this.searchParams.keyword = ''
 				
 				if(!this.isSearch){
 					this.params.page = 1
 					this.PurchaseOrderList = []
 					this.getPurchaseOrderList()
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
			handlePay(item){
				uni.navigateTo({
					url: `/pages/order/orderPay?orderId=${item.order_id}&salePrice=${item.order_sale_price}&payPrice=${item.order_pay_price}`
				})
			},
			handleDel(item){
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							item.status = 0
							purchaseOrderUpdate(item).then(result => {
									uni.$u.toast('删除成功!');
									this.getPurchaseOrderList()
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						} else if (res.cancel) {
				            
						}
					}
				});
			},
			handleWarehouse(item){
				uni.showModal({
					title: '提示',
					content: '确认入库吗',
					success: (res) => {
						if (res.confirm) {
							item.order_goods_status = 2
							purchaseOrderUpdate(item).then(result => {
									uni.$u.toast('入库成功!');
									this.getPurchaseOrderList()
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						} else if (res.cancel) {
				            
						}
					}
				});
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleDetail(id){
				uni.navigateTo({
					url: `/pages/order/orderDetail?id=${id}&type=purchase`
				})
			},
			handleTab(data) {
				this.tabIndex = data.index
				this.exportParams.order_pay_status = 0
 				this.exportParams.order_goods_status = 0
				if(data.index === 0){
					this.params.status = '1'
				}else if(data.index === 1){
					this.params.status = '2'
					this.exportParams.order_pay_status = 1
				}else{
					this.params.status = '3'
					this.exportParams.order_goods_status = 1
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
				purchaseOrderList(this.params).then(res => {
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
					
 					// 判断是否有keyword
 					if(this.params.keyword){
 						this.PurchaseOrderList.forEach((item1, index1) =>{
 							let arr1 = []
 							let arr2 = []
 							item1.goods_list.forEach((item2, index2) =>{
 								if(item2.goods_name.indexOf(this.params.keyword) !== -1){
 									arr1.push(item2.goods_name)
 								}
 								if(item2.goods_brand && item2.goods_brand.indexOf(this.params.keyword) !== -1){
 									arr2.push(item2.goods_brand)
 								}
 							})
 							this.PurchaseOrderList[index1].search_goods = [...new Set(arr1)]
 							this.PurchaseOrderList[index1].search_brand = [...new Set(arr2)]
 						})
 					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getPurchaseOrderList()
			},
			exportOrder(){
 				uni.showLoading({
 					title: '导出中'
 				});
 				this.exportParams.start_date = this.params.start_date
 				this.exportParams.end_date = this.params.end_date
 				this.exportParams.keyword = this.params.keyword
 				this.exportParams.order_by = this.params.order_by
 				this.exportParams.desc = this.params.desc
 				this.exportParams.supplier_id = this.params.supplier_id
 				orderExport(this.exportParams).then(res =>{
 					uni.hideLoading();
 					this.showExport = true
 					this.fileUrl = res.file_name
 				}).catch(err =>{
 					uni.hideLoading();
 					uni.$u.toast(err.msg);
 				})
 			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		/deep/ .u-tabs__wrapper__nav__item {
			width: 33% !important;
			font-size: 26rpx;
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
					display: flex;
					align-items: center;

					text:nth-child(1) {
						display: inline-block;
						width: 180rpx;
					}
					text:nth-child(2) {
						flex: 1;
					}
				}

				.name {
					background-color: #f8f8f8;
					padding: 5rpx 0rpx;
					box-sizing: border-box;
				}

				.btn {
					display: flex;
					justify-content: flex-end;
					width: 100%;

					view {
						margin-left: 20rpx;
						margin-top: 10rpx;
						padding: 10rpx 20rpx;
						box-sizing: border-box;
						background-color: #e44d44;
						color: #fff;
						border-radius: 10rpx;
						font-size: 24rpx;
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
						font-size: 24rpx;
						color: #fff;
						border-radius: 10rpx;
					}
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
		.lately_title{
 			padding: 20rpx 0rpx;
 			box-sizing: border-box;
 			width: 100%;
 			text-align: center;
 			font-size: 25rpx;
 			font-weight: bold;
 			background-color: #fff;
 			border-radius: 40rpx 40rpx 0rpx 0rpx;
 		}
 		.lately{
 			display: flex;
 			flex-direction: column;
 			align-items: center;
 			justify-content: center;
 			padding: 10rpx 30rpx 20rpx;
 			box-sizing: border-box;
 			width: 100%;
 			height: 750rpx;
 			overflow-y: scroll;
 			.item{
 				margin-bottom: 20rpx;
 				padding-bottom: 10rpx;
 				box-sizing: border-box;
 				display: flex;
 				align-items: center;
 				justify-content: space-between;
 				border-bottom: 1rpx solid #d6d6d6;
 				.img{
 					margin-right: 20rpx;
 					image{
 						width: 120rpx;
 						height: 120rpx;
 						border-radius: 10rpx;
 					}
 				}
 				.info{
 					flex: 1;
 					font-size: 26rpx;
 					.info_item{
 						width: 100%;
 						display: flex;
 						justify-content: space-between;
 						font-size: 26rpx;
 						.view2{
 							margin-left: 20rpx;
 							flex: 1;
 						}
 					}
 				}
 			}
 		}
		.return{
			padding: 20rpx 40rpx;
			box-sizing: border-box;
			max-height: 70%;
			.return_title{
				padding: 0rpx 20rpx 20rpx;
				box-sizing: border-box;
				width: 100%;
				text-align: center;
				font-size: 26rpx;
				font-weight: 600;
			}
			.return_input{
				margin-top: 30rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				font-size: 25rpx;
				text{
					display: inline-block;
					min-width: 180rpx;
				}
			}
			.return_btn{
				margin: 0 auto;
				width: 80%;
				height: 80rpx;
				background-color: #6cd12d;
				color: #fff;
				font-size: 26rpx;
				box-sizing: border-box;
				text-align: center;
				line-height: 80rpx;
				border-radius: 10rpx;
			}
		}
	}
	/deep/ .u-tabs__wrapper__nav__item__text{
		font-size: 26rpx;
	}
</style>