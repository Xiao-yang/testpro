<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="退货单详情" :showBtn="false" rightBtn="编辑" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="content">
			<!-- 商品列表 -->
			<view class="title">
				商品列表
			</view>
			<view class="goods_list">
				<view class="item" v-for="(item, index) in orderData.goods_list" :key="index">
					<view class="img">
						<view class="package bc-line-2" v-if="item.package_id">
							{{item.package_name}}
						</view>
						<image v-if="item.goods_image" :src="item.goods_image" :lazy-load="true" mode="aspectFill"></image>
						<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
					</view>
					<view class="info">
						<view class="name">
							{{item.goods_name}}
						</view>
						<view class="price">
							<view class="left">
								<view class="">
									价格: {{item.goods_price}} 元
								</view>
								<view class="">
									数量: {{item.goods_count}}
								</view>
								<view class="">
									总价: {{item.goods_total_price}} 元
								</view>
							</view>
						</view>
					</view>
					<view class="icon">
					</view>
				</view>
			</view>

			<view class="cell">
				<view class="item1">
					<view class="title1">
						{{type === 'sales' ? '客户' : '供应商'}}名称:
					</view>
					<view class="text">
						{{type === 'sales' ? orderData.customer_name : orderData.supplier_name}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						{{type === 'sales' ? '客户' : '供应商'}}电话:
					</view>
					<view class="text">
						{{type === 'sales' ? orderData.customer_phone : orderData.supplier_phone}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						{{type === 'sales' ? '客户' : '供应商'}}地址:
					</view>
					<view class="text">
						{{type === 'sales' ? (orderData.customer_province + orderData.customer_city + orderData.customer_area + orderData.customer_address):(orderData.supplier_province + orderData.supplier_city + orderData.supplier_area + orderData.supplier_address)}}
					</view>
					<view class="icon">
					</view>
				</view>
			</view>
			
			<view class="cell" v-if="orderData.delivery_info && orderData.delivery_info.length > 0">
				<view class="item1">
					<view class="title1">
						收货人名称:
					</view>
					<view class="text">
						{{orderData.delivery_info[0].name}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						收货人电话:
					</view>
					<view class="text">
						{{orderData.delivery_info[0].phone}}
					</view>
					<view class="icon" style="padding-right: 20rpx;box-sizing: border-box;background-color: #fff;" @click="handlePhone(orderData.delivery_info[0].phone)">
						<u-icon name="phone-fill" color="#6cd12d" size="45rpx"></u-icon>
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						配送方式:
					</view>
					<view class="text">
						{{orderData.delivery_info[0].delivery_type_info}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						收货省市区:
					</view>
					<view class="text">
						{{orderData.delivery_info[0].province + orderData.delivery_info[0].city + orderData.delivery_info[0].area}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						详细地址:
					</view>
					<view class="text">
						{{orderData.delivery_info[0].address}}
					</view>
					<view class="icon">
					</view>
				</view>
			</view>

			<view class="cell" v-if="orderData.create_operator">
				<view class="item1">
					<view class="title1">
						操作人:
					</view>
					<view class="text">
						{{orderData.create_operator.name ? orderData.create_operator.name : ''}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						操作人电话:
					</view>
					<view class="text">
						{{orderData.create_operator.phone ? orderData.create_operator.phone : ''}}
					</view>
					<view class="icon">
					</view>
				</view>
			</view>
            
			<view class="cell">
				<view class="item1">
					<view class="title1">
						单号:
					</view>
					<view class="text">
						{{orderData.order_code}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						开单日期:
					</view>
					<view class="text">
						{{orderData.order_create_time}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						备注:
					</view>
					<view class="text">
						{{orderData.order_info}}
					</view>
					<view class="icon">
					</view>
				</view>
			</view>

			<view class="cell">
				<view class="item1">
					<view class="title1" style="width: 280rpx;">
						退货商品总数量:
					</view>
					<view class="text">
						{{orderData.order_goods_count}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1" style="width: 280rpx;">
						退货商品总金额(元):
					</view>
					<view class="text">
						{{orderData.order_origin_price}}
					</view>
					<view class="icon">
					</view>
				</view>
				<!-- <view class="item1">
					<view class="title1" style="width: 280rpx;">
						实际总金额(元):
					</view>
					<view class="text">
						{{orderData.order_sale_price}}
					</view>
					<view class="icon">
					</view>
				</view> -->
				<view class="item1">
					<view class="title1" style="width: 280rpx;">
						已退金额(元):
					</view>
					<view class="text">
						{{orderData.order_pay_price}}
					</view>
					<!-- <view class="icon" style="padding: 10rpx 10rpx;">
						<text>{{orderData.order_pay_status_info}}</text>
					</view> -->
				</view>
			</view>

			<view class="upload">
				<view class="text">
					相关照片:
				</view>
				<view class="up">
					<!-- <image style="width: 140rpx;height: 140rpx;" :src="item.url" mode="aspectFill" v-for="(item, index) in fileList3" :key="index"></image> -->
					<u-upload disabled :deletable="false" :fileList="fileList3" @afterRead="afterRead"
						@delete="deletePic" name="1" multiple :maxCount="1" :previewFullImage="true"></u-upload>
				</view>
			</view>

			<view class="btn">
				<view class="item" @click="handleClick" v-if="orderData.order_goods_status !== 2 && !isCopy">
					<view class="img">
						<image src="/static/icons/icon1.png" mode=""></image>
					</view>
					<view class="text">
						{{type === 'sales' ? '入库' : '出库'}}
					</view>
				</view>
				<view class="item" @click="handleBluetooth" v-if="!isCopy">
					<view class="img">
						<image src="/static/icons/icon4.png" mode=""></image>
					</view>
					<view class="text">
						打印票据
					</view>
				</view>
				<view class="item" @click="handleCopy" v-if="isCopy">
					<view class="img">
						<image src="/static/icons/icon5.png" mode=""></image>
					</view>
					<view class="text">
						复制订单
					</view>
				</view>
				<view class="item" @click="handleGenerate(1)" v-if="!isCopy">
					<view class="img">
						<image src="/static/icons/icon7.png" mode=""></image>
					</view>
					<view class="text">
						订单二维码
					</view>
				</view>

				<view class="item" @click="handleDel" v-if="!isCopy">
					<view class="img">
						<image src="/static/icons/icon6.png" mode=""></image>
					</view>
					<view class="text">
						取消开单
					</view>
				</view>
				
				<view class="item" @click="handleExport">
 					<view class="img">
 						<image src="/static/icons/icon3.png" mode=""></image>
 					</view>
 					<view class="text">
 						导出订单
 					</view>
 				</view>
			</view>
		</view>
		<view class="pops" v-show="showPop2" @click="handleClose2">
			<view class="main_box" @click.stop>
				<canvas canvas-id="qrcode" style="width: 450rpx; height: 450rpx;"></canvas>
				<view class="tip">请扫码</view>
			</view>
		</view>
		<bc-picker v-if="isCopy" :defaultIndex="pickerIndex" cancelText="取消" keyName="warehouse_name"
			@cancel="showpicker = false" @confirm="handleConfirm1" :show="showpicker" :columns="warehouseData"
			@close="showpicker = false"></bc-picker>
		<bc-popup :show="showPrint" mode="bottom" :round="10"  @close="showPrint = false">
			<view class="print">
				<view class="print_box">
					<view class="btn" @click="handleCloud">
						<image v-if="show === 1" class="image2" src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20233826/16957138966789982901" mode=""></image>
						<image class="image1" src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20230425/16956218595387021063" mode="" style="width: 160rpx;"></image>
						<view>云打印</view>
					</view>
					<view class="btn" @click="handleBluetoothPrint">
						<image v-if="show === 2" class="image2" src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20233826/16957138966789982901" mode=""></image>
						<image class="image1" src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20230425/16956218622787647043" mode="" style="width: 120rpx;"></image>
						<view>蓝牙打印</view>
					</view>
				</view>
				<view class="next" v-if="show !== 0" @click="handleNext">
					下一步
				</view>
			</view>
		</bc-popup>
		<bc-export-data :showExport="showExport" :fileUrl="fileUrl" :orderName="orderName" @handleClose1="showExport = false"></bc-export-data>
	</view>
</template>

<script defer>
	import uQRCode from '@/assets/js/uqrcode.js'
	import {
		purchaseReturnOrderDetail,
		saleReturnOrderDetail,
		saleReturnOrderUpdate,
		purchaseReturnOrderUpdate,
		orderScanDetail,
		orderScanCreate,
		orderExport
	} from "@/api/user.js"
	import {
		warehouseList
	} from '@/api/warehouse.js'
	import {
		qrPayCreate,
		qrPayUpdate,
		jsapiPayUpdate
	} from '@/api/pay.js'
	export default {
		data() {
			return {
				showPop: false,
				showPop2: false,
				// 导航栏高度
				navBarHeight: 90,
				fileList3: [],
				orderData: {},
				id: '',
				type: '',
				list3: [],
				payData: {
					order_id: "",
					pay_type: "4", //  1 微信支付 2 支付宝支付 3 银行卡支付 4现金支付 5 其他方式
					pay_price: 0,
					pay_note: ""
				},
				qrId: '',
				Timer1: null,
				Timer2: null,
				isEdit: true,
				isCopy: false,
				pickerIndex: [0],
				showpicker: false,
				warehouseData: [],
				isWarehouse: true,
				showPrint: false,
				show: 0,
				exportParams:{
 					company_id: uni.getStorageSync('userInfo').user_company_id,
 					warehouse_id: "",
 					customer_id: "",
 					supplier_id: "",
 					goods_id: "",
 					order_id: "",
 					order_type: 0,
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
 				orderName: '销售退货订单'
			};
		},
		onLoad(options) {
			if (options.order_code) {
				orderScanDetail({
					order_code: options.order_code
				}).then(res => {
					console.log(res,33333);
					this.$nextTick(() => {
						uni.hideLoading();
					})
					this.id = res.order_id
					this.type = res.order_type === 2 ? 'purchase' : 'sales'
					this.orderName = res.order_type === 2 ? '进货退货订单' : '销售退货订单'
					clog
					this.isEdit = false
					this.getDetail(this.id)
					if(res.order_company_id !== uni.getStorageSync('userInfo').user_company_id){
						this.isCopy = true
					}
				}).catch(err => {
					this.$nextTick(() => {
						uni.hideLoading();
					})
					uni.$u.toast(err.msg);
				})
			} else {
				this.id = options.id
				this.type = options.type
				this.orderName = options.type === 'purchase' ? '进货退货订单' : '销售退货订单'
				console.log(this.orderName, options.type);
				this.getDetail(this.id)
			}
		},
		onShow() {
			if(uni.getStorageSync('printType')){
				this.show = uni.getStorageSync('printType')
			}
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
			clearInterval(this.Timer1)
		},
		onUnload() {
			uni.$off('scancodedate')
		},
		methods: {
			handleNext(){
				if(this.show === 1){
					this.handleCloud()
				}else if(this.show === 2){
					this.handleBluetoothPrint()
				}else{
					uni.$u.toast('请选择蓝牙打印或云打印');
				}
			},
			handleCloud(){
				uni.navigateTo({
					url: `/pages/order/cloudPrint?type=${this.type}&order=` + encodeURIComponent(JSON
						.stringify(this.orderData))
				})
				uni.setStorageSync('printType', 1)
				this.showPrint = false
			},
			handleBluetoothPrint() {
				let facilityInfo = uni.getStorageSync('DeviceInfo')
				if(facilityInfo.deviceModel === 'V2s_STCN'){
					uni.navigateTo({
						url: `/pages/bleConnect/sunmiPrint?type=${this.type}&order=` + encodeURIComponent(JSON
							.stringify(this.orderData))
					})
				}else{
					uni.navigateTo({
						url: `/pages/bleConnect/bleConnect?type=${this.type}&order=` + encodeURIComponent(JSON
							.stringify(this.orderData))
					})
				}
				uni.setStorageSync('printType', 2)
				this.showPrint = false
			},
			handlePhone(phone){
				uni.makePhoneCall({
					phoneNumber: phone, //仅为示例
					success: () =>{
					    console.log("拨打电话成功！")
					},
					fail: () =>{
					    uni.showToast({
					    	title: "请开启拨号权限",
					    	icon: 'error',
					    	duration: 2000
					    })
					}
				})
			},
			sendUpdate(){
				this.getDetail(this.id)
			},
			handleQr() {
				this.showPop = true
			},
			async handleGenerate(i) {
				this.showPop = false
				this.showPop2 = true
				await uQRCode.make({
					canvasId: 'qrcode',
					componentInstance: this,
					text: this.orderData.order_code,
					size: uni.upx2px(450),
					margin: 20,
					backgroundColor: '#ffffff', //背景颜色
					foregroundColor: '#000000',
					fileType: 'jpg',
					correctLevel: uQRCode.defaults.correctLevel,
				}).then(res => {
					if(i === 1){
						console.log(111);
					}
				})
			},
			handleClose() {
				this.showPop = false
			},
			handleClose2() {
				this.showPop2 = false
				clearInterval(this.Timer2)
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleBluetooth() {
				this.showPrint = true
				// uni.navigateTo({
				// 	url: `/pages/order/print?type=${this.type}&order=` + encodeURIComponent(JSON
				// 		.stringify(this.orderData))
				// })
			},
			handleCopy(){
				if(this.isWarehouse){
					uni.showLoading({
						title: '获取仓库中'
					});
					this.getWarehouseList()
					this.isWarehouse = false
				}else{
					uni.$u.toast('请选择仓库');
					this.showpicker = true
				}
			},
			handleConfirm1(e,index) {
				this.pickerIndex = [index]
				this.orderScanCreate(this.orderData.order_code,e.warehouse_id)
			},
			handleGo() {
				if(!this.isEdit) return
				if (this.orderData.order_pay_status === 2) {
					uni.showModal({
						title: '提示',
						content: '该订单已支付，不可重新编辑',
						showCancel: false,
						success: (res) => {
							if (res.confirm) {

							}
						}
					});
					return
				}
				if (this.type === 'sales') {
					this.pageSkipCheck(10, false, `/pages/home/sales?id=${this.orderData.order_id}&type=return`)
				} else {
					this.pageSkipCheck(7, false, `/pages/home/purchase?id=${this.orderData.order_id}&type=return`)
				}
			},
			handleDel() {
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							this.orderData.status = 0
							// 销售
							if (this.type === 'sales') {
								saleReturnOrderUpdate(this.orderData).then(result => {
									uni.$u.toast('删除成功!');
									setTimeout(() => {
										var pages = getCurrentPages();
										var prevPage = pages[pages.length - 2];
										prevPage.$vm.updateList();
										uni.navigateBack()
									}, 500)
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							} else {
								purchaseReturnOrderUpdate(this.orderData).then(result => {
									uni.$u.toast('删除成功!');
									setTimeout(() => {
										var pages = getCurrentPages();
										var prevPage = pages[pages.length - 2];
										prevPage.$vm.updateList();
										uni.navigateBack()
									}, 500)
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							}
						} else if (res.cancel) {

						}
					}
				});
			},
			handleClick() {
				uni.showModal({
					title: '提示',
					content: '确定要' + (this.type === 'sales' ? '入库吗' : '出库吗'),
					success: (res) => {
						if (res.confirm) {
							this.orderData.order_goods_status = 2
							// 销售
							if (this.type === 'sales') {
								saleReturnOrderUpdate(this.orderData).then(result => {
									uni.$u.toast('入库成功!');
									this.getDetail(this.id)
									uni.setStorageSync('isUpdate', true)
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							} else {
								purchaseReturnOrderUpdate(this.orderData).then(result => {
									uni.$u.toast('出库成功!');
									this.getDetail(this.id)
									uni.setStorageSync('isUpdate', true)
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							}
						}
					}
				});
			},
			afterRead(item) {},
			deletePic(event) {},
			getDetail(id) {
				// 销售
				if (this.type === 'sales') {
					saleReturnOrderDetail({
						order_id: id
					}).then(res => {
						console.log('smdx',id, res);
						this.orderData = res
						this.fileList3 = []
						if (res.order_image_list.length > 0) {
							this.fileList3.push({
								url: res.order_image_list[0]
							})
						}
						this.list3 = res.company_qrcode_list
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				} else {
					purchaseReturnOrderDetail({
						order_id: id
					}).then(res => {
						this.orderData = res
						this.fileList3 = []
						if (res.order_image_list.length > 0) {
							this.fileList3.push({
								url: res.order_image_list[0]
							})
						}
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
			},
			orderScanCreate(code, id){
				orderScanCreate({
					order_code: code,
					warehouse: id
				}).then(res => {
					uni.$u.toast('复制成功');
					let type = res.order_type === 2 ? 'purchase' : 'sales'
					uni.navigateTo({
						url: `/pages/order/orderDetail?id=${res.order_id}&type=${type}`
					})
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getWarehouseList() {
				warehouseList().then(res => {
					this.$nextTick(() => {
						uni.hideLoading();
					})
					uni.$u.toast('请选择仓库');
					this.warehouseData = res.list
					this.showpicker = true
				}).catch(err => {
					this.$nextTick(() => {
						uni.hideLoading();
					})
					uni.$u.toast(err.msg);
				})
			},
			handleExport(){
 			    this.exportOrder()
 			},
 			exportOrder(){
 				uni.showLoading({
 					title: '导出中'
 				});
 				this.exportParams.customer_id = this.orderData.customer_id
 				this.exportParams.supplier_id = this.orderData.supplier_id
 				this.exportParams.order_id = this.orderData.order_id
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
		width: 100%;
		background-color: #f8f8f8;

		.content {
			padding: 0rpx 0rpx 20rpx 0rpx;
			width: 100%;
			box-sizing: border-box;
			font-size: 26rpx !important;
			color: #333 !important;

			.title {
				padding: 20rpx 20rpx 20rpx 20rpx;
				width: 100%;
				box-sizing: border-box;
				background-color: #fff;
			}

			.goods_list {
				padding-bottom: 20rpx;
				width: 100%;
				background-color: #fff;
				box-sizing: border-box;

				.item {
					padding: 10rpx 30rpx 10rpx 40rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					width: 100%;
					font-size: 26rpx;
					border-top: 1rpx solid #f8f8f8;
					box-sizing: border-box;

					.img {
						margin-right: 20rpx;

						image {
							width: 130rpx;
							height: 130rpx;
							border-radius: 10rpx;
						}
						.package{
							width: 130rpx;
							font-size: 24rpx;
							color: red;
						}
					}

					.info {
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						align-items: center;
						flex: 1;

						.name {
							margin-bottom: 10rpx;
							width: 100%;
						}

						.price {
							display: flex;
							width: 100%;

							.left {
								width: 50%;
							}

							.right {
								width: 50%;
							}
						}
					}
				}
			}

			.cell {
				margin-top: 20rpx;
				background-color: #fff;
				width: 100%;
				font-size: 26rpx;
				color: #333;

				.item1 {
					padding: 20rpx 30rpx 20rpx 20rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					box-sizing: border-box;
					border-bottom: 1rpx solid #f8f8f8;

					.text {
						margin: 0rpx 20rpx 0rpx 0rpx;
						flex: 1;
					}

					.title1 {
						width: 200rpx;
					}

					.icon {
						display: flex;
						align-items: center;
						background-color: #6cd12d;
						color: #fff;
						border-radius: 10rpx;
						font-size: 24rpx;
					}
				}
			}

			.upload {
				margin-top: 20rpx;
				padding: 20rpx;
				background-color: #fff;
				width: 100%;
				font-size: 26rpx;
				color: #333;
				box-sizing: border-box;

				.text {
					margin-bottom: 20rpx;
				}

				.up {
					padding: 0rpx 20rpx;
					box-sizing: border-box;
				}
			}

			.btn {
				margin-top: 20rpx;
				padding: 20rpx;
				width: 100%;
				display: flex;
				align-items: center;
				flex-wrap: wrap;
				background-color: #fff;
				box-sizing: border-box;

				.item {
					margin: 0rpx 12rpx 20rpx 12rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					width: 29%;

					.img {
						image {
							width: 80rpx;
							height: 80rpx;
						}
					}

					.text {
						font-size: 24rpx;
					}
				}
			}

		}

		.pops {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background-color: rgba(0, 0, 0, 0.6);
			z-index: 9999;

			.boxs {
				padding: 20rpx;
				position: absolute;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				width: 650rpx;
				border-radius: 20rpx;
				background-color: #fff;
				box-sizing: border-box;

				.swipes {
					margin: 0 auto;
					width: 600rpx;
					height: 600rpx;
				}

				.btns {
					margin-top: 20rpx;
					width: 100%;

					view {
						margin: 0 auto;
						margin-bottom: 20rpx;
						width: 90%;
						height: 88rpx;
						background-color: #6cd12d;
						font-size: 25rpx;
						color: #fff;
						text-align: center;
						line-height: 88rpx;
					}
				}
			}

			.main_box {
				position: fixed;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				width: 100%;
				height: 600rpx;
				background-color: #fff;

				.tip {
					font-size: 24rpx;
				}
			}
		}
	
	    .print{
			width: 100%;
	    	.print_box{
				margin: 0 auto;
				width: 85%;
	    		padding-top: 50rpx;
	    		box-sizing: border-box;
	    		display: flex;
	    		align-items: center;
	    		justify-content: space-around;
	    		.btn{
	    		    position: relative;
	    		    display: flex;
	    		    align-items: center;
	    		    justify-content: center;
	    		    flex-direction: column;
	    		    margin-bottom: 50rpx;
	    		    // width: 50%;
	    		    height: 250rpx;
	    		    text-align: center;
	    		    font-size: 30rpx;
	    		    color: #333;
	    		    .image1{
	    			    margin-bottom: 20rpx;
	    			    height: 120rpx;
	    		    }
	    		    .image2{
	    			    position: absolute;
	    			    right: -10rpx;
	    			    top: 0rpx;
	    			    width: 55rpx;
	    			    height: 55rpx;
	    			    z-index: 999;
	    		    }
	    		}
	    	}
	    	.next{
	    		margin: 0 auto;
	    		margin-bottom: 50rpx;
	    		border: 1rpx solid #68baea;
	    		color: #68baea;
	    		font-size: 26rpx;
	    		width: 80%;
	    		height: 88rpx;
	    		text-align: center;
	    		line-height: 88rpx;
	    	}
	    }
	}

	/deep/ .u-form-item__body__left__content__label {
		font-size: 26rpx;
	}

	/deep/ .uni-input-input {
		font-size: 24rpx;
	}

	/deep/ .input-placeholder {
		font-size: 24rpx;
	}

	/deep/ .u-cell__title-text {
		font-size: 26rpx;
	}

	/deep/ .uni-textarea-textarea {
		font-size: 24rpx;
	}
</style>