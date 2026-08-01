<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="开单详情" :showBtn="!isEmployee && isEdit && !isSmall" rightBtn="编辑" @rightClick="handleGo" :showBack="true"></bc-title>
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
					<view class="text" style="word-break: break-all;">
						{{orderData.order_info}}
					</view>
					<view class="icon">
					</view>
				</view>
			</view>
			
			<view class="cell" v-if="orderData.return_order && orderData.return_order.order_list.length > 0">
				<view class="item1">
					<view class="title1">
						退货订单:
					</view>
					<view style="flex: 1;">
						<view style="line-height: 50rpx;text-decoration: underline;color: #1b6ef3;" v-for="item in orderData.return_order.order_list" :key="item.order_id" @click="handleGoReturn(item)">
							{{item.order_code}}
						</view>
					</view>
				</view>
			</view>

			<view class="cell">
				<view class="item1">
					<view class="title1">
						商品总数量:
					</view>
					<view class="text">
						{{orderData.order_goods_count}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						应收金额(元):
					</view>
					<view class="text">
						{{orderData.order_origin_price}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						折扣(%):
					</view>
					<view class="text">
						{{orderData.discount_percent}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						折扣优惠(元):
					</view>
					<view class="text">
						{{orderData.discount_round}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						其他费用(元):
					</view>
					<view class="text">
						{{orderData.other_fee}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						其他费用说明:
					</view>
					<view class="text">
						{{orderData.other_fee_note}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						实收金额(元):
					</view>
					<view class="text">
						{{orderData.order_sale_price}}
					</view>
					<view class="icon">
					</view>
				</view>
			</view>

			<view class="cell">
				<view class="item1">
					<view class="title1">
						已付金额:
					</view>
					<view class="text">
						{{orderData.order_pay_price}}
					</view>
					<view
						v-if="orderData.order_pay_status === 2 && (Number(orderData.order_sale_price) - Number(orderData.order_pay_price)) == 0"
						class="icon" style="padding: 10rpx 10rpx;">
						<text>已支付</text>
					</view>
					<view v-else class="icon">
						<view style="display: flex;padding: 10rpx 10rpx;background-color: #e44d44;" v-if="!isCopy" @click="handlePay">
							<text>去支付</text><u-icon name="arrow-right" color="#fff" size="30rpx"></u-icon>
						</view>
					</view>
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

			<view class="btn" v-if="isPermission">
				<view class="item" @click="handlePay" v-if="orderData.order_pay_status !== 2 && !isCopy">
					<view class="img">
						<image src="/static/icons/icon2.png" mode=""></image>
					</view>
					<view class="text">
						确认已付款
					</view>
				</view>
				<view class="item" @click="handleQr" v-if="type === 'sales' && orderData.order_pay_status !== 2 && !isCopy">
					<view class="img">
						<image src="/static/icons/jz.png" mode=""></image>
					</view>
					<view class="text">
						收款码
					</view>
				</view>
				<view class="item" @click="handleSaoMa" v-if="type === 'sales' && orderData.order_pay_status !== 2 && !isCopy">
					<view class="img">
						<image src="/static/icons/icon5.png" mode=""></image>
					</view>
					<view class="text">
						扫码收款
					</view>
				</view>
				<view class="item" @click="handleClick" v-if="orderData.order_goods_status !== 2 && !isCopy">
					<view class="img">
						<image src="/static/icons/icon1.png" mode=""></image>
					</view>
					<view class="text">
						{{type === 'sales' ? '出库' : '入库'}}
					</view>
				</view>
				<!-- <view class="item" @click="handleBill" v-if="!isCopy">
					<view class="img">
						<image src="/static/icons/icon3.png" mode=""></image>
					</view>
					<view class="text">
						电子票据
					</view>
				</view> -->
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

				<view class="item" @click="handleDel" v-if="!isCopy && !isPay">
					<view class="img">
						<image src="/static/icons/icon6.png" mode=""></image>
					</view>
					<view class="text">
						取消开单
					</view>
				</view>
				<view class="item" @click="showReturn = true" v-if="!isEmployee && !isCopy">
					<view class="img">
						<image src="/static/icons/icon8.png" mode=""></image>
					</view>
					<view class="text">
						退货
					</view>
				</view>
				<view class="item" @click="handleAddCode(orderData.order_id)" v-if="isEmployee">
					<view class="img">
						<image src="/static/icons/icon8.png" mode=""></image>
					</view>
					<view class="text">
						添加物流单号
					</view>
				</view>
				<view class="item" @click="handleExport" v-if="!isCopy">
					<view class="img">
						<image src="/static/icons/icon3.png" mode=""></image>
					</view>
					<view class="text">
						导出订单
					</view>
				</view>
			</view>
		</view>
		<view class="pops" v-show="showPop" @click="handleClose">
			<view class="boxs" @click.stop>
				<view class="swipes">
					<u-swiper keyName="qrcode_image" height="500rpx" :list="list3" indicator indicatorMode="line"
						circular imgMode="widthFix"></u-swiper>
				</view>
				<view class="btns">
					<view class="" @click.stop="handleCommit">
						确认已付款
					</view>
					<view class="" @click.stop="handleGenerate(2)">
						生成收款码
					</view>
				</view>
			</view>
		</view>
		<view class="pops" v-show="showPop2" @click="handleClose2">
			<view class="main_box" @click.stop v-if="payTypeShow === 2">
				<view class="title">
					请使用微信扫码支付
				</view>
				<view class="tip">
					应付金额: {{Number(orderData.order_sale_price) - Number(orderData.order_pay_price)}}
				</view>
				<canvas canvas-id="qrcode" style="width: 400rpx; height: 400rpx;"></canvas>
				<view class="tip">
					{{payTip}}
				</view>
			</view>
			<view class="main_box" @click.stop v-else>
				<canvas canvas-id="qrcode" style="width: 400rpx; height: 400rpx;"></canvas>
				<view class="tip">
					{{payTip}}
				</view>
			</view>
		</view>
		<bc-picker v-if="isCopy" :defaultIndex="pickerIndex" cancelText="取消" keyName="warehouse_name"
			@cancel="showpicker = false" @confirm="handleConfirm1" :show="showpicker" :columns="warehouseData"
			@close="showpicker = false"></bc-picker>
		<bc-popup :show="showReturn" mode="bottom" :round="10"  @close="handleCloseReturn">
			<view class="return">
				<view class="return_title">
					请选择需要退货的商品
				</view>
				<view class="return_goods">
					<view class="goods_item" v-for="(item, index) in ReturnGoodsData" :key="item.goods_id">
						<view class="img">
							<view class="package bc-line-2" v-if="item.package_id">
								{{item.package_name}}
							</view>
							<image v-if="item.goods_image" :src="item.goods_image" :lazy-load="true" mode="aspectFill"></image>
							<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
						</view>
						<view class="text">
							<view class="name bc-line-2">
								{{item.goods_name}}
							</view>
							<view class="price">
								<text style="margin-right: 20rpx;">价格:</text><input type="number" v-model="item.goods_price">
							</view>
							<view class="price" style="">
								<text style="margin-right: 20rpx;">数量:</text>
								<u-number-box color="#666" bgColor="#f7f8fa" iconStyle="color: #ccc" type="number"  :max="item.maxCount" v-model="item.goods_count"></u-number-box>
							</view>
						</view>
						<view class="check">
							<checkbox-group @change="checkboxChange(item)">
								<checkbox :checked="item.checked" :name="item.goods_id"></checkbox >
							</checkbox-group>
						</view>
					</view>
				</view>
				<view class="return_input">
					<text>订单实收金额:</text><input disabled type="number" :value="orderData.order_pay_price">
				</view>
				<view class="return_input">
					<text>退货商品总金额:</text><input disabled type="number" :value="goodsPrice">
				</view>
				<view class="return_input" style="margin-bottom: 50rpx;">
					<text>退款金额:</text><input type="number" v-model="returnPrice">
				</view>
				<view class="return_btn" @click="handleReturn">
					确认退货
				</view>
			</view>
		</bc-popup>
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
	    <bc-popup :show="isShowNo" mode="center" :round="10"  @close="isShowNo = false">
	    	<view class="return" style="width: 80vw;">
	    		<view class="return_title">
	    			添加物流单号
	    		</view>
	    		<view class="return_input" style="margin-bottom: 50rpx;">
	    			<text>物流单号:</text>
					<textarea style="max-height: 40vh;overflow-y: scroll;" :maxlength="-1" :autoHeight="true" placeholder="请填写物流单号" v-model="addCode.order_info"></textarea>
	    		</view>
	    		<view class="return_btn" @click="handleAddCodeCommit">
	    			确认
	    		</view>
	    	</view>
	    </bc-popup>
	</view>
</template>

<script defer>
	import uQRCode from '@/assets/js/uqrcode.js'
	import Voice from '@/js_sdk/QuShe-baiduYY/QS-baiduyy/QS-baiduyy.js'
	import {
		purchaseOrderDetail,
		saleOrderDetail,
		saleOrderUpdate,
		purchaseOrderUpdate,
		payOrderCreate,
		orderScanDetail,
		orderScanCreate,
		saleReturnOrderCreate,
		purchaseReturnOrderCreate,
		orderExport,
		purchaseOrderUpdateOrderInfo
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
				payTip: '请扫码',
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
				showReturn: false,
				ReturnGoodsList: [],
				ReturnGoodsData: [],
				returnValue: 0,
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
				orderName: '销售订单',
				isPermission: true,
				payTypeShow: 1,
				isSmall: false,
				isShowNo: false,
				addCode: {
					order_id: '',
					order_info: ''
				},
				isPay: false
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
					this.orderName = res.order_type === 2 ? '进货订单' : '销售订单'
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
				this.orderName = this.type === 'purchase' ? '进货订单' : '销售订单'
				this.isSmall = options.small ? true : false
				this.isPay = options.Pay ? true : false
				this.getDetail(this.id)
			}
		},
		onShow() {
			uni.$on('scancodedate', (data) => {
				if (data.code) {
					if(/^[a-zA-Z]*$/.test(data.code[0]) && data.code.trim().length === 20){
						console.log('订单');
						return
					}
					if(this.orderData.order_pay_status === 2 && (Number(this.orderData.order_sale_price) - Number(this.orderData.order_pay_price)) == 0){
						console.log('已支付');
						return
					}
					if (this.type === 'sales' && !this.isCopy) {
						uni.showLoading({
							title: '收款中'
						});
						qrPayCreate({
							order_id: this.orderData.order_id,
							pay_code: data.code,
							pay_amount: Number(this.orderData.order_sale_price) - Number(this.orderData.order_pay_price),
							pay_note: ""
						}).then(res => {
							this.Timer1 = setInterval(() => {
								this.updatePay1(res.order_id)
							}, 1000)
						}).catch(err => {
							uni.$u.toast(err.msg);
							this.$nextTick(() => {
								uni.hideLoading();
							})
						})
					}
				} else {
					uni.$u.toast('扫码失败,请重新扫描');
				}
			})
			if(uni.getStorageSync('printType')){
				this.show = uni.getStorageSync('printType')
			}
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
		},
		onUnload() {
			uni.$off('scancodedate')
			clearInterval(this.Timer1)
			clearInterval(this.Timer2)
		},
		computed: {
			returnPrice: {
				get(){
					let num = 0
					this.ReturnGoodsList.forEach(item => {
						num += Number(item.goods_price) * Number(item.goods_count)
					})
					if(this.orderData.order_goods_status === 2){
						if(num > Number(this.orderData.order_pay_price)){
							num = Number(this.orderData.order_pay_price)
							uni.$u.toast('退款金额大于订单实收金额');
						}
					}else{
						if(num > Number(this.orderData.order_pay_price)){
							num = Number(this.orderData.order_pay_price)
							// uni.$u.toast('退款金额大于订单实收金额');
						}
					}
					this.returnValue = num
					return num.toFixed(2)
				},
				set(value){
					this.returnValue = Number(value)
					if(Number(value) > Number(this.orderData.order_pay_price)){
						uni.$u.toast(`退款金额大于订单实收金额`);
					}
				}
			},
			goodsPrice() {
				let num = 0
				this.ReturnGoodsList.forEach(item => {
					num += Number(item.goods_price) * Number(item.goods_count)
				})
				return num.toFixed(2)
			}
		},
		methods: {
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
					this.getDetail(this.id)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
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
				// 判断设备是否为商米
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
			sendPay(DATA){
				uni.showToast({
					title: '支付成功',
					icon: 'success',
					duration: 1500
				})
				this.getDetail(this.id)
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
			handleSaoMa() {
				uni.scanCode({
					success: (res) => {
						uni.showLoading({
							title: '收款中'
						});
						qrPayCreate({
							order_id: this.orderData.order_id,
							pay_code: res.result,
							pay_amount: Number(this.orderData.order_sale_price) - Number(this.orderData.order_pay_price),
							pay_note: ""
						}).then(res => {
							this.Timer1 = setInterval(() => {
								this.updatePay1(res.order_id)
							}, 1000)
						}).catch(err => {
							uni.$u.toast(err.msg);
							this.$nextTick(() => {
								uni.hideLoading();
							})
						})
					},
					catch (e) {
						uni.$u.toast('扫码失败,请重新扫描');
						this.$nextTick(() => {
							uni.hideLoading();
						})
					}
				});
			},
			handleQr() {
				this.showPop = true
			},
			async handleGenerate(i) {
				this.showPop = false
				this.showPop2 = true
				let strUrl
				if(i === 1){
					this.payTypeShow = 1
					strUrl = this.orderData.order_code
				}else{
					this.payTypeShow = 2
					strUrl = `https://erp.tevv.com.cn/static/index.html?amount=${Number(this.orderData.order_sale_price) - Number(this.orderData.order_pay_price)}&orderId=${this.orderData.order_id}`
				}
				await uQRCode.make({
					canvasId: 'qrcode',
					componentInstance: this,
					text: strUrl,
					size: uni.upx2px(400),
					margin: 20,
					backgroundColor: '#ffffff', //背景颜色
					foregroundColor: '#000000',
					fileType: 'jpg',
					correctLevel: uQRCode.defaults.correctLevel,
				}).then(res => {
					if(i === 1){
						console.log(111);
					}else{
						this.Timer2 = setInterval(() => {
							this.updatePay2(this.id)
						}, 1000)
					}
					
				})
			},
			handleCommit() {
				this.payData.order_id = this.orderData.order_id
				this.payData.pay_price = Number(this.orderData.order_sale_price) - Number(this.orderData.order_pay_price)
				payOrderCreate(this.payData).then(res => {
					uni.$u.toast('保存成功!');
					setTimeout(() => {
						this.getDetail(this.id)
					}, 100)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
				setTimeout(() => {
					this.showPop = false
				}, 200)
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
			handleBill() {
				uni.navigateTo({
					url: "/pages/order/bill"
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
				if(!this.isPermission) return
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
					this.pageSkipCheck(10, false, '/pages/home/sales?id=', this.orderData.order_id)
				} else {
					this.pageSkipCheck(7, false, '/pages/home/purchase?id=', this.orderData.order_id)
				}
			},
			handleClick() {
				uni.showModal({
					title: '提示',
					content: '确定要' + (this.type === 'sales' ? '出库吗' : '入库吗'),
					success: (res) => {
						if (res.confirm) {
							this.orderData.order_goods_status = 2
							// 销售
							if (this.type === 'sales') {
								saleOrderUpdate(this.orderData).then(result => {
									uni.$u.toast('出库成功!');
									Voice('出库成功')
									this.getDetail(this.id)
									uni.setStorageSync('isUpdate', true)
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							} else {
								purchaseOrderUpdate(this.orderData).then(result => {
									uni.$u.toast('入库成功!');
									Voice('入库成功')
									this.getDetail(this.id)
									uni.setStorageSync('isUpdate', true)
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							}
						} else if (res.cancel) {

						}
					}
				});
			},
			handlePay() {
				if(!this.isPermission) return
				uni.navigateTo({
					url: `/pages/order/orderPay?orderId=${this.orderData.order_id}&salePrice=${this.orderData.order_sale_price}&payPrice=${this.orderData.order_pay_price}`
				})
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
								saleOrderUpdate(this.orderData).then(result => {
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
								purchaseOrderUpdate(this.orderData).then(result => {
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
			checkboxChange(value){
				if(value.package_id){
					if (this.ReturnGoodsList.length > 0) {
						let isHave = this.ReturnGoodsList.find(item => item.package_id && item.package_id == value.package_id)
						console.log(isHave,3333333333);
						if(isHave){
							this.orderData.goods_list.forEach((item, index) =>{
								if(item.package_id && item.package_id === isHave.package_id){
									this.orderData.goods_list[index].checked = false
								}
							})
							this.ReturnGoodsList = this.ReturnGoodsList.filter(item => item.package_id !== isHave.package_id)
						}else{
							this.orderData.goods_list.forEach((item, index) =>{
								if(item.package_id && item.package_id === value.package_id){
									this.ReturnGoodsList.push(item)
									this.orderData.goods_list[index].checked = true
								}
							})
						}
					} else {
						console.log(222222222);
						this.orderData.goods_list.forEach((item, index) =>{
							if(item.package_id && item.package_id === value.package_id){
								this.ReturnGoodsList.push(item)
								this.orderData.goods_list[index].checked = true
							}
						})
					}
				}else{
					if (this.ReturnGoodsList.length > 0) {
						let Index = this.ReturnGoodsList.findIndex(item => !item.package_id && item.goods_id == value.goods_id)
						if (Index !== -1) {
							this.ReturnGoodsList.splice(Index, 1)
						} else {
							this.ReturnGoodsList.push(value)
						}
					} else {
						this.ReturnGoodsList.push(value)
					}
				}
			},
			handleCloseReturn(){
				this.showReturn = false
				this.ReturnGoodsList = []
			},
			handleReturn(){
				if(this.ReturnGoodsList.length <= 0){
					uni.$u.toast(`请选择要退货的商品`);
					return
				}
				uni.showLoading({
					title: '加载中'
				});
				// if(this.returnValue > Number(this.orderData.order_pay_price)){
				// 	uni.$u.toast(`退款金额大于订单实收金额`);
				// 	return
				// }
				let obj = this.orderData
				const newObj = Object.assign({}, {
					warehouse_id: obj.warehouse_id, 
					order_info: obj.order_info,
					order_goods_count: obj.order_goods_count,
					order_pay_info: obj.order_pay_info,
					discount_percent: obj.discount_percent,
					discount_round: obj.discount_round,
					other_fee: obj.other_fee,
					other_fee_note: obj.other_fee_note,
					order_image_list: obj.order_image_list,
					order_create_time: obj.order_create_time,
				})
				this.ReturnGoodsList.forEach(item => {
					item.goods_total_price = item.goods_price * item.goods_count
					if(item.package_id){
						item.package_count = item.goods_count
					}
				})
				newObj.goods_list = this.ReturnGoodsList
				newObj.original_order_id = obj.order_id
				newObj.order_pay_price = this.returnValue.toString()
				newObj.order_goods_count = this.ReturnGoodsList.reduce((pre,cur)=> pre+cur.goods_count,0)
				newObj.order_origin_price = this.ReturnGoodsList.reduce((pre,cur)=> pre+(cur.goods_count * cur.goods_price),0)
				newObj.order_sale_price = this.returnValue.toString()
				console.log(newObj, '数据');
				// return
				// 销售
				if (this.type === 'sales') {
					newObj.customer_id = obj.customer_id
					saleReturnOrderCreate(newObj).then(result => {
						uni.hideLoading();
						this.ReturnGoodsList = []
						this.showReturn = false
						uni.$u.toast('退货成功!');
						uni.navigateTo({
							url: `/pages/order/orderReturnDetail?id=${result.order_id}&type=sales`
						})
					}).catch(err => {
						uni.hideLoading();
						uni.$u.toast(err.msg);
					})
				} else {
					newObj.supplier_id = obj.supplier_id
					purchaseReturnOrderCreate(newObj).then(result => {
						uni.hideLoading();
						this.ReturnGoodsList = []
						this.showReturn = false
						uni.$u.toast('退货成功!');
						uni.navigateTo({
							url: `/pages/order/orderReturnDetail?id=${result.order_id}&type=purchase`
						})
					}).catch(err => {
						uni.hideLoading();
						uni.$u.toast(err.msg);
					})
				}
				this.getDetail(this.id)
			},
			handleGoReturn(item){
				if (this.type === 'sales') {
					uni.navigateTo({
						url: `/pages/order/orderReturnDetail?id=${item.order_id}&type=sales`
					})
				} else {
					uni.navigateTo({
						url: `/pages/order/orderReturnDetail?id=${item.order_id}&type=purchase`
					})
				}
			},
			afterRead(item) {},
			deletePic(event) {},
			getDetail(id) {
				// 销售
				if (this.type === 'sales') {
					saleOrderDetail({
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
						this.orderData.goods_list.forEach(item =>{
							item.maxCount = item.goods_count
							item.checked = false
						})
						this.list3 = res.company_qrcode_list
						this.ReturnGoodsData = JSON.parse(JSON.stringify(this.orderData.goods_list))
					}).catch(err => {
						uni.$u.toast(err.msg);
						if(err.msg === '暂无此权限'){
							this.isPermission = false
						}
					})
				} else {
					purchaseOrderDetail({
						order_id: id
					}).then(res => {
						this.orderData = res
						this.fileList3 = []
						if (res.order_image_list.length > 0) {
							this.fileList3.push({
								url: res.order_image_list[0]
							})
						}
						this.orderData.goods_list.forEach(item =>{
							item.maxCount = item.goods_count
							item.checked = false
						})
						this.ReturnGoodsData = JSON.parse(JSON.stringify(this.orderData.goods_list))
					}).catch(err => {
						uni.$u.toast(err.msg);
						if(err.msg === '暂无此权限'){
							this.isPermission = false
						}
					})
				}
			},
			updatePay1(id) {
				qrPayUpdate({
					order_id: id
				}).then(res => {
					if (res.pay_status === 2) {
						this.$nextTick(() => {
							uni.hideLoading();
						})
						uni.showToast({
							title: res.pay_status_info,
							icon: 'success',
							duration: 1500
						})
						this.getDetail(this.id)
						clearInterval(this.Timer1)
					} else {
						this.$nextTick(() => {
							uni.hideLoading();
						})
						uni.showToast({
							title: '收款失败',
							icon: 'error',
							duration: 1500
						})
						clearInterval(this.Timer1)
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
					clearInterval(this.Timer1)
					this.$nextTick(() => {
						uni.hideLoading();
					})
				})
			},
			updatePay2(id) {
				jsapiPayUpdate({
					order_id: id
				}).then(res => {
					if (res.pay_status === 2) {
						this.$nextTick(() => {
							uni.hideLoading();
						})
						uni.showToast({
							title: res.pay_status_info,
							icon: 'success',
							duration: 1500
						})
						this.getDetail(this.id)
						clearInterval(this.Timer2)
						this.payTip = res.pay_status_info
						this.showPop2 = false
					} else {
						this.payTip = res.msg
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
					clearInterval(this.Timer2)
					this.$nextTick(() => {
						uni.hideLoading();
					})
				})
			},
			orderScanCreate(code, id){
				orderScanCreate({
					order_code: code,
					warehouse: id
				}).then(res => {
					uni.$u.toast(res.msg);
					let type = res.data.order_type === 2 ? 'purchase' : 'sales'
					uni.navigateTo({
						url: `/pages/order/orderDetail?id=${res.data.order_id}&type=${type}`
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
						flex-shrink: 0;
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
				width: 75%;
				border-radius: 20rpx;
				background-color: #fff;
				box-sizing: border-box;

				.swipes {
					margin: 0 auto;
					width: 450rpx;
					height: 500rpx;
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
				padding: 50rpx 40rpx 20rpx;
				box-sizing: border-box;
				position: fixed;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				width: 75%;
				// height: 600rpx;
				background-color: #fff;
				border-radius: 50rpx;
				.tip{
					font-size: 24rpx;
				}
				.title{
					margin-bottom: 5rpx;
					font-size: 26rpx;
					font-weight: 700;
				}
			}
		}
	
	    .return{
			// position: relative;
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
			.return_goods{
				box-sizing: border-box;
				font-size: 25rpx;
				max-height: 600rpx;
				overflow-y: scroll;
				.goods_item{
					padding: 5rpx 0rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 10rpx;
					border-bottom: 1rpx solid #f8f8f8;
					.img{
						image{
							width: 140rpx;
							height: 140rpx;
							border-radius: 10rpx;
						}
					}
					.text{
						margin: 0rpx 20rpx;
						flex: 1;
						.name{
							margin-bottom: 10rpx;
						}
						.price{
							display: flex; 
							align-items: center;
							input{
								flex: 1;
								padding: 3rpx 0rpx;
								margin: 3rpx 0rpx;
								border-bottom: 1rpx solid #f8f8f8;
							}
						}
					}
					.package{
						width: 140rpx;
						font-size: 24rpx;
						color: red;
					}
				}
				
			}
			.return_input{
				margin-top: 30rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				font-size: 25rpx;
				text{
					display: inline-block;
					min-width: 210rpx;
				}
				input{
					flex: 1;
					margin-left: 20rpx;
					border-bottom: 1rpx solid #f8f8f8;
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