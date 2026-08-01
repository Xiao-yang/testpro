<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" :style="{'overflow-y': showLately ? 'hidden' : ''}">
		<bc-title bgColor="#13aae3" color1="#fff" color2="#fff" :title="isReturn ? '销售退货' : '销售'" rightBtn="手动添加" @rightClick="handleGoGoods" :showBack="true" color="red"></bc-title>
		<view class="cell" v-if="!isEdit">
			<view class="item" @click="handleClick1">
				<view class="left">
					选择仓库
				</view>
				<view class="right">
					<text>{{value1}}</text>
					<image src="/static/next1.png" mode="" style="height: 35rpx;width: 35rpx;"></image>
				</view>
			</view>
			<view class="item" @click="handleClick2">
				<view class="left">
					选择客户
				</view>
				<view class="right">
					<text>{{value2}}</text>
					<image src="/static/next1.png" mode="" style="height: 35rpx;width: 35rpx;"></image>
				</view>
			</view>
			<view class="item" @click="handleClick3">
				<view class="left">
					开单日期
				</view>
				<view class="right">
					<text>{{value3}}</text>
					<image src="/static/images/fail.png" mode="" style="height: 38rpx;width: 38rpx;padding: 0rpx 20rpx;" @click.stop="handleDelVal" v-if="value3"></image>
					<image src="/static/next1.png" mode="" style="height: 35rpx;width: 35rpx;"></image>
				</view>
			</view>
		</view>

		<view class="btn">
			<view class="item" @click="handleQr">
				<view class="img" style="background-color: #13aae3;">
					<image src="/static/test10.png" mode="" style="height: 80rpx;width: 80rpx;"></image>
				</view>
				<view class="text">
					扫描商品
				</view>
			</view>
		</view>
		<!-- 商品列表 -->
		<view class="goods" ref="goods" v-if="goodsObj.goods_list.length > 0">
			<List @showTip="handleShowTip" type="sales" :isEdit="isEdit" :list="goodsObj.goods_list" @handleInput3="handleInput9" @handleInput1="handleInput1" @handleInput2="handleInput2" @handleDel="handleDel"></List>
			<view class="details">
				<view class="form">
					<view class="item">
						<view class="left">
							总数量:
						</view>
						<view class="right">
							<input type="number" v-model="Num" border="none" :disabled="true" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							总金额(元):
						</view>
						<view class="right">
							<input type="number" v-model="Price" border="none" :disabled="true" />
						</view>
					</view>
					<view class="item" v-if="isShowRatio && !isEdit">
						<view class="" style="width: 50%;display: flex;align-items: center;">
							<view>总积分:</view>
							<view style="flex: 1;margin-left: 20rpx;">{{customerRatio}}</view>
						</view>
						<view class="" style="width: 50%;display: flex;align-items: center;">
							<view>本单积分:</view>
							<view style="flex: 1;margin-left: 20rpx;">{{Ratio}}</view>
						</view>
					</view>
					<view class="item" style="align-items: flex-start;padding-bottom: 0rpx;">
						<view class="left" style="color: red;">
							应收总金额(元):
						</view>
						<view class="right" style="align-items: flex-start;">
							<input style="color: red;" @input="handleInput6" type="number" v-model="ActualPrice" border="none" />
							<view class="btnss" @click="isDetail = !isDetail">
								<text>处理订单</text>
								<!-- <u-icon class="icon" style="transform: rotate(90deg)" name="arrow-right-double" color="#000" size="36rpx"></u-icon> -->
								<image src="/static/next1.png" mode="" style="height: 30rpx;width: 30rpx;"></image>
							</view>
						</view>
					</view>
					<view class="isDetail" v-show="isDetail">
						<view class="item">
							<view class="left">
								本单减免(元):
							</view>
							<view class="right">
								<input style="color: red;" @input="handleInput4" type="number" v-model="goodsObj.discount_round" border="none"
								placeholder="请输入折扣优惠" />
							</view>
						</view>
						<view class="item">
							<view class="left">
								本单折扣(%):
							</view>
							<view class="right">
								<input style="color: red;" @input="handleInput3" type="number" v-model="goodsObj.discount_percent" border="none"
								placeholder="请输入折扣(例: 9.5折==95)" />
								<text v-if="goodsObj.discount_percent">(1 - 100)</text>
							</view>
						</view>
						<view class="item">
							<view class="left">
								本单加收(元):
							</view>
							<view class="right">
								<input style="color: red;" @input="handleInput5" type="number" v-model="goodsObj.other_fee" border="none"
								placeholder="加收费用不算入折扣里" />
							</view>
						</view>
						<view class="item">
							<view class="left">
								加收费用说明:
							</view>
							<view class="right">
								<textarea confirmType="done" v-model="goodsObj.other_fee_note" border="none"
								placeholder="请输入加收费用说明" :autoHeight="true"></textarea>
							</view>
						</view>
					</view>
					<view class="item" style="align-items: flex-start;">
						<view class="left">
							已收金额(元):
						</view>
						<view class="right" style="align-items: flex-start;">
							<input type="number" v-model="PaidAmount" border="none" />
						</view>
					</view>
					<view class="item" style="align-items: flex-start;">
						<view class="left">
							本单欠款(元):
						</view>
						<view class="right" style="align-items: flex-start;">
							<input @input="handleInput8" type="number" v-model="dueAmount" border="none" />
							<view class="btnss" @click.stop="dueAmount = ActualPrice">
								<text>整单记账</text>
							</view>
						</view>
					</view>
					<view class="item">
						<view class="left">
							备注:
						</view>
						<view class="right">
							<textarea confirmType="done" v-model="goodsObj.order_info" placeholder="请输入备注" border="none"
							:autoHeight="true"></textarea>
						</view>
					</view>
					<view class="cell">
						<view class="title" style="font-size: 26rpx;">
							相关照片
						</view>
						<bc-uploadImage :multiple="true" :maxCount="1" :imgList="fileList3" @uploadSuccess="uploadSuccess" @uploadDelete="uploadDelete"></bc-uploadImage>
					</view>
				</view>
			</view>
		</view>

		<!--  -->
		<view class="commit" @click="handleCommit">
			{{isEdit ? '确认修改' : '确认商品'}}
		</view>
		<bc-picker :defaultIndex="defaultIndex" v-if="isShowPop" keyName="warehouse_name" @cancel="showpicker = false" @confirm="handleConfirm1"
			:show="showpicker" :columns="warehouseData"
			@close="showpicker = false"></bc-picker>
		<u-datetime-picker 
		    v-if="isShowPop"
		    :show="showTime1" 
		    v-model="valueTime" 
		    mode="datetime"
			@confirm="handleConfirm3"
			@close="showTime1 = false"
			@cancel="showTime1 = false">
		</u-datetime-picker>
		<bc-popup mode="bottom" :show="showClick" :round="20">
			<view class="title1">
				收款方式 
				<text class="" @click="handleGoEdit">
					( 修改订单 )
				</text>
			</view>
            <view class="btns">
				<view class="top bgColor2" @click="handleSaoMa">
					<view class="img">
						<image src="@/static/icons/icon5.png" mode=""></image>
					</view>
					<view class="text">
						<view class="title">
							扫码收款
						</view>
						<view class="tip">
							按住扫描键扫描客户出示的付款码进行收款
						</view>
					</view>
					<view class="next">
						<image src="@/static/next.png" mode=""></image>
					</view>
				</view>
				<view class="top bgColor1" @click="handleQrPay(1)">
					<view class="img">
						<image src="@/static/icons/icon7.png" mode=""></image>
					</view>
					<view class="text">
						<view class="title">
							收款码收款
						</view>
						<view class="tip">
							点击出示收款码，供用户扫码付款
						</view>
					</view>
					<view class="next">
						<image src="@/static/next.png" mode=""></image>
					</view>
				</view>
				<view class="top" @click="handleQrPay(2)">
					<view class="img">
						<image src="@/static/icons/icon2.png" mode=""></image>
					</view>
					<view class="text">
						<view class="title">
							现金收款
						</view>
					</view>
					<view class="next">
						<image src="@/static/next.png" mode=""></image>
					</view>
				</view>
            </view>
		</bc-popup>
		<view class="pops" v-show="showPop" @click="handleClose">
			<view v-if="showClickIndex === 1" class="boxs" @click.stop>
				<view class="swipes">
					<u-swiper v-if="list3.length > 0" keyName="qrcode_image" height="450rpx" :list="list3" indicator indicatorMode="line"
						circular imgMode="aspectFit"></u-swiper>
					<view v-else class="swipes_no">
						暂无收款码
					</view>
				</view>
				<view class="btns">
					<view v-if="list3.length > 0" class="" @click.stop="handleCommitPay(1)">
						确认已付款
					</view>
					<view class="" @click.stop="handleGenerate">
						生成收款码
					</view>
				</view>
			</view>
			<view class="boxs" v-else-if="showClickIndex === 2" @click.stop>
				<view class="form">
					<view class="item">
						<view class="left bc-must-form">
							付款金额:
						</view>
						<view class="right">
							<input disabled type="number" v-model="PaidAmount" border="none" :disabled="true" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							销售客户:
						</view>
						<view class="right" @click="handleClick2">
							{{value2 ? value2 : '新增客户'}}
						</view>
					</view>
					<view class="tip">
						注：请仔细检查销售客户是否正确
					</view>
					<view class="item">
						<view class="left">
							备注:
						</view>
						<view class="right">
							<textarea confirmType="done" v-model="payData.pay_note" placeholder="请输入备注" border="none"
							:autoHeight="true"></textarea>
						</view>
					</view>
				</view>
				<view class="btns">
					<view class="" @click.stop="handleCommitPay(2)">
						确认
					</view>
				</view>
			</view>
		</view>
		<view class="pops" v-show="showPop2" @click="handleClose2">
			<view class="main_box" @click.stop>
				<view class="title">
					请使用微信扫码支付
				</view>
				<view class="tip">
					应付金额: {{PaidAmount}}
				</view>
				<canvas canvas-id="qrcode" style="width: 400rpx; height: 400rpx;"></canvas>
				<view class="tip">
					{{payTip}}
				</view>
			</view>
		</view>
		<view class="order_btn" @click="handleLately">
			<view> 最近 </view>
			<view> 订单 </view>
		</view>
		<bc-popup :show="showLately" mode="bottom" :round="10"  @close="handleCloseLately">
			<view class="lately_title">{{popType === 'scan' ? '选择商品' : '最近订单'}}</view>
			<scroll-view class="lately" :scroll-y="true" @scrolltolower="lower" v-if="popType !== 'scan'">
		        <view class="item" v-for="item in latelyList" :key="item.order_id" @click="handleLatelyCommit(item.order_id)">
					<view class="img">
						<image :lazy-load="true" v-if="item.goods_list.length > 0 && item.goods_list[0].goods_image" :src="item.goods_list[0].goods_image" mode="aspectFill"></image>
						<image :lazy-load="true" v-else src="/static/images/status/noimg.png" mode="aspectFill"></image>
					</view>
					<view class="info">
						<view class="info_item">
							<view class="view1">时间:</view>
							<view class="view2">{{item.order_create_time}}</view>
						</view>
						<view class="info_item">
							<view class="view1">客户:</view>
							<view class="view2">{{item.customer_name}}</view>
						</view>
						<view class="info_item">
							<view class="view1">支付:</view>
							<view class="view2" :style="{color: item.order_pay_status_info === '未支付' ? 'red' : '#6cd12d'}">{{item.order_pay_status_info}}</view>
						</view>
					</view>
		        </view>
				<bc-loadmore :status="loadStatus" />
			</scroll-view>
			<scroll-view v-else class="lately" :scroll-y="true">
			    <view class="" v-for="item in scanList" :key="item.goods_id" @click="handleScanCommit(item)">
					<view class="package" v-if="item.package_id">
						<view class="package_name">
							{{item.package_name}}
							<view class="package_name_text">套餐数量：{{item.package_count}}</view>
							<view class="package_name_text">套餐价格：{{item.total_price}}</view>
						</view>
						<view class="package_goods" v-if="item.package_goods_list.length > 0"
						    v-for="(goods,i) in item.package_goods_list" :key="goods.goods_id">
							<view class="package_goods_img">
								<image :src="goods.goods_image" mode=""></image>
							</view>
							<view class="package_goods_info">
								<view class="">
									商品名称：{{goods.goods_name}}
								</view>
								<view class="">
									商品价格：{{goods.goods_right_price}}
								</view>
								<view class="">
									商品单位：{{goods.goods_unit ? (goods.goods_unit + (goods.goods_unit_name.length > 2 ? goods.goods_unit_name.slice(0,goods.goods_unit_name.indexOf('/')) : '') + ' x ' + (goods.goods_unit_scale + goods.goods_spec)) : ''}}
								</view>
							</view>
						</view>
					</view>
			    	<view class="item" v-else>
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
			    </view>
			</scroll-view>
		</bc-popup>
		<bc-scanpop v-if="isShowPop" :show="SHOWPOP1" @cancel="cancel"></bc-scanpop>
		<bc-scanpop v-if="isShowPop" :show="SHOWPOP2" @cancel="cancel1" :zIndex="999999"></bc-scanpop>
		<bc-popup :show="showTip" mode="center" :round="0"  @close="showTip = false">
			<view style="width: 70vw;font-size: 28rpx;">
				<view style="padding: 20rpx 10rpx;font-weight: bold;border-bottom: 1rpx solid #e4e4e4;">
					限制使用农药提示：
				</view>
				<view style="padding: 50rpx 20rpx;color: red;">{{tipText}}</view>
			</view>
		</bc-popup>
		<bc-popup :show="showPrint" mode="center" :round="5">
			<view class="print">
				<view class="print_tip">
					提示
				</view>
				<view class="print_text">
					是否需要打印销售票据
				</view>
				<view class="print_btn">
					<view @click="handlePrintClose">否</view>
					<view @click="handlePrintConfirm">是</view>
				</view>
			</view>
		</bc-popup>
	</view>
</template>

<script defer>
	import List from './component/list.vue'
	import uQRCode from '@/assets/js/uqrcode.js'
	import {
		searchGoods
	} from '@/api/goods.js'
	import {
		warehouseList
	} from '@/api/warehouse.js'
	import {
		getCustomer,
		saleOrderCreate,
		saleOrderDetail,
		saleOrderUpdate,
		payOrderCreate,
		saleOrderList,
		saleReturnOrderUpdate,
		saleReturnOrderDetail
	} from '@/api/user.js'
	import {
		qrPayCreate,
		qrPayUpdate,
		jsapiPayUpdate
	} from '@/api/pay.js'
	export default {
		components:{
			List
		},
		data() {
			return {
				defaultIndex: [0],
				loadStatus: 'loading',
				paramsList: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					desc: "123",
					order_by: "",
					page: 1,
					size: 10,
					status: '2', //1 全部 2 未支付 3 未发货
					start_date: "",
					end_date: "",
					keyword: "",
					customer_id: ""
				},
				latelyList: [],
				scanList: [],
				popType: 'lately',
				showLately: false,
				isLatelyEdit: false,
				SHOWPOP1: false,
				SHOWPOP2: false,
				isDetail: false,
				items: [{
                    value: '4',
                    name: '现金支付',
                    checked: 'true'
                },
                {
                    value: '1',
                    name: '微信支付'
                },
                {
                    value: '2',
                    name: '支付宝支付'
                },
                {
                    value: '3',
                    name: '银行卡支付'
                },
                {
                    value: '5',
                    name: '其他方式'
                }],
                current: 0,
				showTime1: false,
 				valueTime: Date.now(),
				fileList3: [],
				showpicker: false,
				showClick: false,
				showClickIndex: 1,
				warehouseData: uni.getStorageSync('warehouseList') || [],
				SupplierData: [],
				warehouse_id: uni.getStorageSync('warehouseInfo').id || '',
				goodsInfo: [],
				goodsObj: {
					// customer_id:  uni.getStorageSync('customerInfo').customer_id || "",
					id_card_no:  "",
					phone:  "",
					customer_id:  "",
					goods_list: [],
					order_info: "",
					order_goods_count: 1,
					order_pay_info: "",
					order_origin_price: 0,
					order_sale_price: 0,
					order_pay_price: 0,
					discount_percent: 100,
					discount_round: 0,
					other_fee: 0,
					other_fee_note: "",
					order_image_list: "",
					warehouse_id: "",
					order_create_time: ""
				},
				goods: {
					goods_id: '',
					goods_count: '',
					goods_price: '',
					goods_total_price: '',
					goods_image: ''
				},
				rules: {},
				showMen: false,
				showDate: false,
				value1: uni.getStorageSync('warehouseInfo').value || '',
				// value2: uni.getStorageSync('customerInfo').customer_name || '前往选择',
				value2: '前往选择',
				// customerRatio: uni.getStorageSync('customerInfo').credit || '',
				customerRatio: '',
				customer_id: '',
				value3: '',
				params: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					desc: "",
					order_by: "",
					page: 1
				},
				isEdit: false,
				isShowPop: false,
				orderData: {},
				Timer1: null,
				Timer2: null,
				isPay: false,
				showPop: false,
				showPop2: false,
				payTip: '请扫码',
				list3: [],
				payData: {
					order_id: "",
					pay_type: 4, //  1 微信支付 2 支付宝支付 3 银行卡支付 4现金支付 5 其他方式
					pay_price: 0,
					pay_note: ""
				},
				payEdit: '',
				payAmount: '',
				invoke: true,
				isReturn: false,
				isPesticide: false,
				showTip: false,
				tipText: '',
				showPrint: false,
				dueAmount: 0,
				isShowRatio: true,
				isModel: false // 用于判断当前是否弹出模态框了
			};
		},
		computed: {
			Num() {
				let num = 0
				this.goodsObj.goods_list.forEach(item => {
					num += Number(item.goods_count)
				})
				return num
			},
			Price() {
				let price = 0
				this.goodsObj.goods_list.forEach(item => {
					price += Number(item.goods_price) * Number(item.goods_count)
				})
				return parseFloat(Number(price.toFixed(2)))
			},
			Ratio() {
				let num = 0
				this.goodsObj.goods_list.forEach(item =>{
					num += Number(item.goods_credit)
				})
				return num
			},	
			ActualPrice: {
				get(){
					let price = 0
					price = this.Price * (this.goodsObj.discount_percent > 0 ? (this.goodsObj.discount_percent / 100) : 1) -
						Number(this.goodsObj
							.discount_round) + Number(this.goodsObj.other_fee)
					return parseFloat(Number(price.toFixed(2)))
				},
				set(value){
					this.goodsObj.discount_percent = 100
				    if(value > this.Price){
						this.goodsObj.other_fee = parseFloat((Number(value) - Number(this.Price)).toFixed(2))
						this.goodsObj.discount_round = 0
					}
					if(value < this.Price){
						this.goodsObj.discount_round = parseFloat((Number(this.Price) - Number(value)).toFixed(2))
						this.goodsObj.other_fee = 0
					}
					if(value == this.Price){
						this.goodsObj.discount_round = 0
						this.goodsObj.other_fee = 0
					}
				}
			},
			PaidAmount: {
				get(){
					let price = this.ActualPrice - this.dueAmount
					if(price < 0){
						price = this.ActualPrice
						this.dueAmount = 0
					}
					return parseFloat(Number(price.toFixed(2)))
				},
				set(value){
					if(value < 0){
						uni.$u.toast('实收金额应大于零');
						return
					}
					if(value > this.ActualPrice){
						uni.$u.toast('实收金额大于应收金额');
					}else{
						this.dueAmount = this.ActualPrice - value
					}
				}
			}
		},
		onLoad(options) {
			if(options.btn){
				this.$nextTick(() => {
					uni.hideLoading();
				})
			}
			if (options.code) { // 扫码进来
				uni.showLoading({
					title: '加载中'
				});
				this.handleScanGoods(options.code)
			}
			if (options.id) { // 编辑
			    if(options.type){
 					this.isReturn = true
 				}
				uni.showLoading({
					title: '加载中'
				});
				this.getsaleOrderDetail(options.id)
				this.isEdit = true
			}
			if(options.payEdit){
				this.payEdit = options.payEdit
				this.payAmount = Number(options.payAmount)
			}
			this.getCustomerList()
			this.showClick = false
		},
		onReady(){
			this.isShowPop = true
		},
		onShow() {
			if(!this.value1){
				this.getWarehouseList()
			}
			// if(this.value2 === '前往选择'){
			// 	this.getCustomerList()
			// }
			uni.$on('scancodedate', (data) => {
				if(this.SHOWPOP1){
					this.SHOWPOP1 = false
					uni.setStorageSync('SHOWPOP1', true)
				}
				if(this.SHOWPOP2){
					this.SHOWPOP2 = false
					uni.setStorageSync('SHOWPOP2', true)
				}
				if (data.code) {
					if(this.isPay){
						uni.showLoading({
							title: '收款中'
						});
						qrPayCreate({
							order_id: this.orderData.order_id,
							pay_code: data.code,
							pay_amount: this.PaidAmount,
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
					}else{
						uni.hideLoading();
						uni.showLoading({
							title: '加载中'
						});
						this.getGoodsData(data.code)
					}
				} else {
					uni.$u.toast('扫码失败,请重新扫描');
					this.$nextTick(() => {
						uni.hideLoading();
					})
				}
			})
			if (uni.getStorageSync('goodsData')) {
				uni.showLoading({
					title: '加载中'
				});
				let arr = uni.getStorageSync('goodsData')
				let newArr = []
				// 判断是否存在套餐
				arr.forEach(item =>{
					if(item.package_id){
						item.package.package_goods_list.forEach(pack =>{
							let obj = {
								package_id: item.package_id,
								count: pack.count,
								package_name: item.goods_name,
								goods_name: pack.goods_name,
								goods_id: pack.goods_id,
								goods_count: pack.count,
								goods_price: pack.goods_right_price,
								goods_total_price: pack.count * Number(pack.goods_right_price),
								goods_image: pack.goods_image,
								goods_pd_no: pack.goods_pd_no,
								goods_brand: pack.goods_brand ? pack.goods_brand : '',
								goods_unit: pack.goods_unit ? pack.goods_unit : '',
								pesticide_cert_info: pack.pesticide_cert_info,
								goods_crop: '',
								goods_spec: pack.goods_spec ? pack.goods_spec : '',
								goods_unit_scale: pack.goods_unit_scale ? pack.goods_unit_scale : '',
								goods_unit_name: pack.goods_unit_name ? pack.goods_unit_name : '',
								credit_ratio: item.credit_ratio ? item.credit_ratio : '',
								goods_credit: (item.credit_ratio * pack.goods_right_price * pack.count).toFixed(0),
								isCredit: false
							}
							if(obj.pesticide_cert_info.indication_weights && obj.pesticide_cert_info.indication_weights.length > 0){
								obj.pesticide_cert_info.indication_weights = this.unique(obj.pesticide_cert_info.indication_weights, 'crop')
								if(obj.pesticide_cert_info.indication_weights.length > 0){
									obj.pesticide_cert_info.indication_weights[0].checked = true
								}else{
									obj.pesticide_cert_info.indication_weights.forEach(item => {
										item.checked = false
									})
								}
							}
							newArr.push(obj)
						})
					}else{
						newArr.push(item)
					}
				})
				this.goodsObj.goods_list = [...new Set([...this.goodsObj.goods_list, ...newArr])]
				this.$nextTick(() => {
					uni.hideLoading();
				})
				uni.removeStorageSync('goodsData')
			}
		},
		onHide() {
			uni.$off('scancodedate')
		},
		onUnload() {
			uni.$off('scancodedate')
			clearInterval(this.Timer1)
			clearInterval(this.Timer2)
		},
		watch: {
		　　'goodsObj.goods_list'(newValue, oldValue) {
		　　　　let Index = newValue.findIndex(item => item.goods_pd_no !== '')
				// 存在农药，情况客户信息，手动选择客户
				if(Index > -1 && !this.isEdit && this.value2 === '默认客户'|| !this.value2){
					this.value2 = ''
					this.customerRatio = ''
					this.goodsObj.customer_id = ''
					// uni.removeStorageSync('customerInfo')
					this.isPesticide = true
				}
		　　},
		    'goodsObj.goods_list.length': {
				handler(newValue, oldValue){
					if(newValue !== oldValue){
						this.$nextTick(() => {
							let infos = uni.createSelectorQuery().select(".goods")
						    infos.boundingClientRect((data) => {
								uni.pageScrollTo({
								    scrollTop: data && data.height ? data.height : 0,
								    duration: 0
								})
							}).exec()
						},300)
					}		
				}
			}
		},
		methods: {
			handleShowTip(text){
				this.tipText = text
				this.showTip = true
			},
			lower(){
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				this.paramsList.page += 1
				setTimeout(() => {
					this.getSaleOrderList()
				}, 100);
			},
			handleScanCommit(goodsData){
				// 判断是否为套餐
				if(goodsData.package_id){
					// 判断是否存在该套餐
					if(this.goodsObj.goods_list.length > 0){
						let isHave = this.goodsObj.goods_list.findIndex(item => item.package_id === goodsData.package_id)
						if (isHave !== -1) {
							this.goodsObj.goods_list.forEach(item => {
								if (item.package_id === goodsData.package_id) {
									item.goods_count = Number(item.goods_count) + item.count
									item.goods_total_price = parseFloat((Number(item.goods_count) * Number(item
										.goods_price)).toFixed(2))
									// isCredit 是指商品积分有没有手动修改过，如在积分输入框修改了积分，那么增加减少该商品时积分将不再变化
									if(!item.isCredit){
										item.goods_credit = (item.goods_total_price * item.credit_ratio).toFixed(0)
									}
								}
							})
						} else {
							let newArr = []
							goodsData.package_goods_list.forEach(pack =>{
								let obj = {
									package_id: goodsData.package_id,
									count: pack.count,
									package_name: goodsData.package_name,
									goods_name: pack.goods_name,
									goods_id: pack.goods_id,
									goods_count: pack.count,
									goods_price: pack.goods_right_price,
									goods_total_price: pack.count * Number(pack.goods_right_price),
									goods_image: pack.goods_image,
									goods_pd_no: pack.goods_pd_no,
									goods_brand: pack.goods_brand ? pack.goods_brand : '',
									goods_unit: pack.goods_unit ? pack.goods_unit : '',
									pesticide_cert_info: pack.pesticide_cert_info,
									goods_crop: '',
									goods_spec: pack.goods_spec ? pack.goods_spec : '',
									goods_unit_scale: pack.goods_unit_scale ? pack.goods_unit_scale : '',
									goods_unit_name: pack.goods_unit_name ? pack.goods_unit_name : '',
									credit_ratio: goodsData.credit_ratio ? goodsData.credit_ratio : '',
									goods_credit: (goodsData.credit_ratio * pack.goods_right_price * pack.count).toFixed(0),
									isCredit: false
								}
								if(obj.pesticide_cert_info.indication_weights && obj.pesticide_cert_info.indication_weights.length > 0){
								    obj.pesticide_cert_info.indication_weights = this.unique(obj.pesticide_cert_info.indication_weights, 'crop')
								    if(obj.pesticide_cert_info.indication_weights.length > 0){
								    	obj.pesticide_cert_info.indication_weights[0].checked = true
								    }else{
								    	obj.pesticide_cert_info.indication_weights.forEach(item => {
								    		item.checked = false
								    	})
								    }
								}
								newArr.push(obj)
							})
							if(this.goodsObj.goods_list.length > 0){
								this.goodsObj.goods_list = [...new Set([...this.goodsObj.goods_list, ...newArr])]
							}else{
								this.goodsObj.goods_list = newArr
							}
						}
					}else{
						let newArr = []
						goodsData.package_goods_list.forEach(pack =>{
							let obj = {
								package_id: goodsData.package_id,
								count: pack.count,
								package_name: goodsData.package_name,
								goods_name: pack.goods_name,
								goods_id: pack.goods_id,
								goods_count: pack.count,
								goods_price: pack.goods_right_price,
								goods_total_price: pack.count * Number(pack.goods_right_price),
								goods_image: pack.goods_image,
								goods_pd_no: pack.goods_pd_no,
								goods_brand: pack.goods_brand ? pack.goods_brand : '',
								goods_unit: pack.goods_unit ? pack.goods_unit : '',
								pesticide_cert_info: pack.pesticide_cert_info,
								goods_crop: '',
								goods_spec: pack.goods_spec ? pack.goods_spec : '',
								goods_unit_scale: pack.goods_unit_scale ? pack.goods_unit_scale : '',
								goods_unit_name: pack.goods_unit_name ? pack.goods_unit_name : '',
								credit_ratio: goodsData.credit_ratio ? goodsData.credit_ratio : '',
								goods_credit: (goodsData.credit_ratio * pack.goods_right_price * pack.count).toFixed(0),
								isCredit: false
							}
							if(obj.pesticide_cert_info.indication_weights && obj.pesticide_cert_info.indication_weights.length > 0){
							    obj.pesticide_cert_info.indication_weights = this.unique(obj.pesticide_cert_info.indication_weights, 'crop')
							    if(obj.pesticide_cert_info.indication_weights.length > 0){
							    	obj.pesticide_cert_info.indication_weights[0].checked = true
							    }else{
							    	obj.pesticide_cert_info.indication_weights.forEach(item => {
							    		item.checked = false
							    	})
							    }
							}
							newArr.push(obj)
						})
						if(this.goodsObj.goods_list.length > 0){
							this.goodsObj.goods_list = [...new Set([...this.goodsObj.goods_list, ...newArr])]
						}else{
							this.goodsObj.goods_list = newArr
						}
					}
				}else{
					if(this.goodsObj.goods_list.length > 0){
						let isHave = this.goodsObj.goods_list.find(item => !item.package_id && item.goods_id === goodsData.goods_id)
						if (isHave) {
							this.goodsObj.goods_list.forEach(item => {
								if (!item.package_id && item.goods_id === isHave.goods_id) {
									item.goods_count = Number(item.goods_count) + 1
									item.goods_total_price = parseFloat((Number(item.goods_count) * Number(item
										.goods_price)).toFixed(2))
									if(!item.isCredit){
										item.goods_credit = (item.goods_total_price * item.credit_ratio).toFixed(0)
									}
								}
							})
						} else {
							let obj = {
								goods_name: goodsData.goods_name,
								goods_id: goodsData.goods_id,
								goods_count: 1,
								goods_price: goodsData.goods_sale_price,
								goods_total_price: 1 * Number(goodsData
									.goods_sale_price),
								goods_image: goodsData.goods_image,
							    goods_pd_no : goodsData.goods_pd_no,
								goods_brand : goodsData.goods_brand ? goodsData.goods_brand : '', 
								goods_unit : goodsData.goods_unit ? goodsData.goods_unit : '' + goodsData.goods_unit_name ? goodsData.goods_unit_name : '',
							    pesticide_cert_info : goodsData.pesticide_cert_info,
							    goods_crop: '',
								goods_spec: goodsData.goods_spec ? goodsData.goods_spec : '',
								goods_unit_scale: goodsData.goods_unit_scale ? goodsData.goods_unit_scale : '',
								goods_unit_name: goodsData.goods_unit_name ? goodsData.goods_unit_name : '',
								credit_ratio: goodsData.credit_ratio ? goodsData.credit_ratio : '',
								goods_credit: (goodsData.credit_ratio * goodsData.goods_sale_price).toFixed(0),
								isCredit: false
							}
							if(obj.pesticide_cert_info.indication_weights && obj.pesticide_cert_info.indication_weights.length > 0){
							    obj.pesticide_cert_info.indication_weights = this.unique(obj.pesticide_cert_info.indication_weights, 'crop')
							    if(obj.pesticide_cert_info.indication_weights.length > 0){
							    	obj.pesticide_cert_info.indication_weights[0].checked = true
							    }else{
							    	obj.pesticide_cert_info.indication_weights.forEach(item => {
							    		item.checked = false
							    	})
							    }
							}
							this.goodsObj.goods_list.push(obj)
						}
					}else{
						let obj = {
							goods_name: goodsData.goods_name,
							goods_id: goodsData.goods_id,
							goods_count: 1,
							goods_price: goodsData.goods_sale_price,
							goods_total_price: 1 * Number(goodsData
								.goods_sale_price),
							goods_image: goodsData.goods_image,
							goods_pd_no : goodsData.goods_pd_no,
							goods_brand : goodsData.goods_brand ? goodsData.goods_brand : '',
							goods_unit : goodsData.goods_unit ? goodsData.goods_unit : '' + goodsData.goods_unit_name ? goodsData.goods_unit_name : '',
							pesticide_cert_info : goodsData.pesticide_cert_info,
							goods_crop: '',
							goods_spec: goodsData.goods_spec ? goodsData.goods_spec : '',
							goods_unit_scale: goodsData.goods_unit_scale ? goodsData.goods_unit_scale : '',
							goods_unit_name: goodsData.goods_unit_name ? goodsData.goods_unit_name : '',
							credit_ratio: goodsData.credit_ratio ? goodsData.credit_ratio : '',
							goods_credit: (goodsData.credit_ratio * goodsData.goods_sale_price).toFixed(0),
							isCredit: false
						}
						if(obj.pesticide_cert_info.indication_weights && obj.pesticide_cert_info.indication_weights.length > 0){
						    obj.pesticide_cert_info.indication_weights = this.unique(obj.pesticide_cert_info.indication_weights, 'crop')
						    if(obj.pesticide_cert_info.indication_weights.length > 0){
						    	obj.pesticide_cert_info.indication_weights[0].checked = true
						    }else{
						    	obj.pesticide_cert_info.indication_weights.forEach(item => {
						    		item.checked = false
						    	})
						    }
						}
						this.goodsObj.goods_list.push(obj)
					}
				}
				this.showLately = false
			},
			handleLatelyCommit(id){
				uni.showLoading({
					title: '加载中'
				});
				this.getsaleOrderDetail(id)
				this.isEdit = true
				this.showLately = false
				this.isLatelyEdit = true
			},
			handleCloseLately(){
				this.showLately = false
			},
			handleLately(){
				if(this.latelyList.length <= 0){
					this.getSaleOrderList()
				}
				this.popType = 'lately'
				this.showLately = true
			},
			cancel(){
				this.SHOWPOP1 = false
				uni.setStorageSync('SHOWPOP1', true)
			},
			cancel1(){
				this.SHOWPOP2 = false
				uni.setStorageSync('SHOWPOP2', true)
			},
			sendCustomerValue(DATA){
 				this.value2 = DATA.name
				this.customerRatio = DATA.credit
 				this.customer_id = DATA.customer_id
				this.goodsObj.customer_id = DATA.customer_id
				this.goodsObj.id_card_no = DATA.id_card_no
				this.goodsObj.phone = DATA.phone
				this.goodsObj.customer_name = DATA.name
 			},
			sendPay(DATA){
				uni.showToast({
					title: '支付成功',
					icon: 'success',
					duration: 1000
				})
				uni.$off('scancodedate')
				if(uni.getStorageSync('salesPrint') === 3){
					setTimeout(() =>{
						this.selectPrint()
					},1100)
				}else{
					this.selectPrint()
				}
			},
			sendEditPay(DATA, dueAmount, PaidAmount){
				this.goodsObj = DATA[0]
				this.orderData = DATA[1]
				this.dueAmount = dueAmount
				this.PaidAmount = PaidAmount
				this.isShowRatio = false
			},
			goBack(){
				uni.navigateBack()
			},
			handleQr() {
				if(!uni.getStorageSync('SHOWPOP1')){
					this.SHOWPOP1 = true
					return
				}
				
				uni.scanCode({
					success: (res) => {
						uni.showLoading({
							title: '加载中'
						});
						this.getGoodsData(res.result)
					},
					catch (e) {
						uni.$u.toast('扫码失败,请重新扫描');
						this.$nextTick(() => {
							uni.hideLoading();
						})
					}
				});
			},
			handleGoGoods() {
				if(this.goodsObj.goods_list.length > 0){
					let arr = []
					this.goodsObj.goods_list.forEach(item => {
						if(item.package_id){
							arr.push({'package_id': item.package_id})
						}else{
							arr.push({'goods_id': item.goods_id})
						}
					})
					uni.navigateTo({
						url: `/pages/home/addGoods?id=${this.warehouse_id}&name=${this.value1}&type=sales&goodsArr=` + encodeURIComponent(JSON.stringify(arr))
					})
				}else{
					uni.navigateTo({
						url: `/pages/home/addGoods?id=${this.warehouse_id}&name=${this.value1}&type=sales`
					})
				}
			},
			handleClick1() {
				if(this.invoke){
					this.getWarehouseList()
					this.invoke = false
				}
				// 定位当前选择的仓库
 				let Index = this.warehouseData.findIndex(item => item.warehouse_name === this.value1)
 				if(Index !== -1){
 					this.defaultIndex = [Index]
 				}
				this.showpicker = true
			},
			handleConfirm1(e) {
				// 存在商品，切换仓库需清除前仓库商品
				if (this.goodsObj.goods_list.length > 0) {
					uni.showModal({
						title: '提示',
						content: '切换仓库会清空已选择商品，是否切换',
						success: (res) => {
							if (res.confirm) {
								this.goodsObj.goods_list = []
								this.value1 = e.warehouse_name
								this.warehouse_id = e.warehouse_id
							} else if (res.cancel) {
								return
							}
						}
					});
				}else{
					this.value1 = e.warehouse_name
					this.warehouse_id = e.warehouse_id
				}
				uni.setStorageSync('warehouseInfo', {value: e.warehouse_name, id: e.warehouse_id})
				this.showpicker = false
			},
			handleClick2() {
				uni.navigateTo({
 					url: "/pages/personnel/customerSelectList"
 				})
			},
			handleAddData() {
				this.showMen = false
				this.pageSkipCheck(3, false, "/pages/personnel/addCustomer")
			},
			handleClick3() {
				this.showTime1 = true
			},
			handleConfirm3(e) {
 				this.showTime1 = false
 				this.value3 = this.getOrderTime(e.value)
 			},
 			handleDelVal(){
 				this.showTime1 = false
 				this.value3 = ''
 			},

			handleInput1(index) {
				this.goodsObj.goods_list[index].goods_total_price = parseFloat((this.goodsObj.goods_list[index].goods_count * this
					.goodsObj.goods_list[index].goods_price).toFixed(2))
				if(Number(this.goodsObj.goods_list[index].goods_price) < 0){
					uni.$u.toast('商品价格需大于零');
				}
				if(!this.goodsObj.goods_list[index].isCredit){
					this.goodsObj.goods_list[index].goods_credit = ((this.goodsObj.goods_list[index].goods_price * this.goodsObj.goods_list[index].credit_ratio) * this.goodsObj.goods_list[index].goods_count).toFixed(0)
				}
			},
			handleInput9(index){
				this.goodsObj.goods_list[index].isCredit = true
			},
			handleInput2(index) {
				// 计算当前点击的商品总价
				this.goodsObj.goods_list[index].goods_total_price = parseFloat((this.goodsObj.goods_list[index].goods_count * this
					.goodsObj.goods_list[index].goods_price).toFixed(2))
					
				// 计算当前点击的商品积分
				if(!this.goodsObj.goods_list[index].isCredit){
					this.goodsObj.goods_list[index].goods_credit = ((this.goodsObj.goods_list[index].goods_price * this.goodsObj.goods_list[index].credit_ratio) * this.goodsObj.goods_list[index].goods_count).toFixed(0)
				}
				
				// 套餐商品增加或减少的倍数
				let num = this.goodsObj.goods_list[index].goods_count / this.goodsObj.goods_list[index].count
				
				// 当前点击的商品为套餐商品，该套餐的其他商品数量与总价都需变
				if(this.goodsObj.goods_list[index].package_id){
					this.goodsObj.goods_list.forEach((item, i) =>{
						if(item.package_id && item.package_id === this.goodsObj.goods_list[index].package_id){
							// 除去当前点击的套餐商品，该套餐的其他商品数量与总价都需变
							if(i !== index){
								item.goods_count = item.count * num
								item.goods_total_price = parseFloat((item.count * num * item.goods_price).toFixed(2))
								if(!item.isCredit){
									item.goods_credit = (item.goods_total_price * item.credit_ratio).toFixed(0)
								}
							}
						}
					})
				}
				
			},
			handleInput3(e) {
				let data = e.detail.value
				if (Number(data) > 100 || Number(data) < 0) {
					uni.showToast({
						title: '折扣值应在0-100之间',
						duration: 2000,
						icon: 'none'
					});
					this.goodsObj.discount_percent = 100
				}
				if (Number(this.ActualPrice) < 0) {
					uni.showToast({
						title: '实际总金额不能小于零',
						duration: 2000,
						icon: 'none'
					});
					this.goodsObj.discount_percent = 100
				}
			},
			handleInput4(e) {
				let data = e.detail.value
				if (Number(data) > Number(this.Price) * (Number(this.goodsObj.discount_percent) > 0 ? (Number(this.goodsObj
						.discount_percent) / 100) : 1) || Number(data) < 0) {
					uni.showToast({
						title: '折扣不能大于总金额或小于零',
						duration: 2000,
						icon: 'none'
					});
					this.goodsObj.discount_round = 0
				}
				if (Number(this.ActualPrice) < 0) {
					uni.showToast({
						title: '实际总金额不能小于零',
						duration: 2000,
						icon: 'none'
					});
					this.goodsObj.discount_round = 0
				}
			},
			handleInput5() {
				if (this.goodsObj.other_fee < 0) {
					uni.$u.toast('其他费用金额不能小于零')
					this.goodsObj.other_fee = 0
				}
			},
			handleInput6(){
				if (this.ActualPrice < 0) {
					uni.$u.toast('实收总金额不能小于零')
					this.goodsObj.discount_round = 0
					this.goodsObj.other_fee = 0
				}
			},
			handleInput8(n){
				let num = n.detail.value
				if(num > this.ActualPrice){
					uni.$u.toast('本单欠款不能大于应收金额')
					this.dueAmount = 0
				}
				if(num < 0){
					uni.$u.toast('本单欠款不能小于零')
					this.dueAmount = 0
				}
			},
			handleDel(index) {
				let tip = '确定要删除吗'
				if(this.goodsObj.goods_list[index].package_id){
					tip = '确定要删除该套餐吗'
				}
				uni.showModal({
					title: '提示',
					content: tip,
					success: (res) => {
						if (res.confirm) {
							if(this.goodsObj.goods_list[index].package_id){
								let newArr = this.goodsObj.goods_list.filter((item,i) =>item.package_id !== this.goodsObj.goods_list[index].package_id)
								this.goodsObj.goods_list = newArr
							}else{
								this.goodsObj.goods_list.splice(index, 1)
							}
							uni.showToast({
								title: '删除成功',
								duration: 2000
							});
						}
					}
				});
			},
			handleCommit() {
				// return
				// 判断是否销售的农药，并且判断是否已选择非默认客户
				if(this.isPesticide && this.goodsObj.customer_id === ''){
					uni.$u.toast('请选择销售客户');
					return
				}
				if(!this.isEdit && this.goodsObj.customer_name === '默认客户'){
					uni.$u.toast('请选择除默认客户外的销售客户');
					return
				}
				if (this.goodsObj.goods_list.length <= 0) {
					uni.$u.toast('请添加商品');
					return
				}
				if (this.goodsObj.goods_list.find(item => item.goods_count <= 0)) {
					uni.$u.toast('商品数量需大于零');
					return
				}
				let isCrop = false
				let isLimit = false
				// 判断是否勾选了作物场地
				this.goodsObj.goods_list.forEach((item,index) =>{
					// if(item.pesticide_cert_info.indication_weights && item.pesticide_cert_info.indication_weights.length > 0){
					// 	let Index = item.pesticide_cert_info.indication_weights.findIndex(item1 => item1.checked === true)
					// 	if(Index === -1){
					// 		uni.$u.toast('请勾选施用作物或场地');
					// 		isCrop = true
					// 	}
					// }
					// 判断是否存在限制使用农药
					if(item.pesticide_cert_info && item.pesticide_cert_info.limit_status){
						isLimit = true
					}
				})
				if(isCrop) return
				
				this.goodsObj.order_goods_count = Number(this.Num)
				this.goodsObj.order_origin_price = Number(this.Price)
				this.goodsObj.discount_round = Number(this.goodsObj.discount_round)
				this.goodsObj.other_fee = Number(this.goodsObj.other_fee)
				this.goodsObj.order_sale_price = Number(this.ActualPrice)
				this.goodsObj.order_image_list = this.fileList3[0] ? this.fileList3[0].url : ''
				this.goodsObj.discount_percent = Number(this.goodsObj.discount_percent == 0 ? 100 : this.goodsObj
					.discount_percent)
				
				// 编辑
				if (this.isEdit) {
					this.goodsObj.goods_list.forEach((item,index) =>{
						if(item.pesticide_cert_info.indication_weights && item.pesticide_cert_info.indication_weights.length > 0 && item.goods_crop === ''){
							let newArr = []
							item.pesticide_cert_info.indication_weights.forEach(item1 => {
								if(item1.checked){
									newArr.push(item1.crop)
								}
							})
							item.goods_crop = newArr.join(',')
						}
						if(item.package_id){
							item.package_count = item.goods_count
						}
					})
					if(this.isReturn){
						saleReturnOrderUpdate(this.goodsObj).then(res => {
 							uni.$u.toast('修改成功!');
 							uni.$off('scancodedate')
 							setTimeout(() =>{
 								var pages = getCurrentPages();
 								var prevPage = pages[pages.length - 2]; //上一个页面
 								prevPage.$vm.sendUpdate(); // sendValue是A页面自定义的方法
 								uni.navigateBack()
 							},500)
 						}).catch(err => {
 							uni.$u.toast(err.msg);
 						})
					}else{
						saleOrderUpdate(this.goodsObj).then(res => {
							uni.$u.toast('修改成功!');
							if(this.isLatelyEdit){
								if(Number(this.dueAmount) == Number(res.order_sale_price)){
									this.warehousings(res)
									if(uni.getStorageSync('salesPrint') === 3){
							            setTimeout(() =>{
								            this.selectPrint()
							            },1100)
						            }else{
							            this.selectPrint()
						            }
									return
								}
								this.showClick = true
								this.orderData = res
								this.isPay = true
								this.list3 = res.company_qrcode_list
								this.payData.order_id = this.orderData.order_id
								this.payData.pay_price = Number(this.PaidAmount)
								this.customer_id = this.orderData.customer_id
								this.value2 = this.orderData.customer_name
								return
							}
							uni.$off('scancodedate')
							if(this.payEdit){
								if(Number(this.dueAmount) == Number(res.order_sale_price)){
									this.warehousings(res)
									setTimeout(() =>{
 										uni.navigateBack({
 											delta: 2
 										})
 									},300)
									return
								}
								let arr = [this.goodsObj, res]
								var pages = getCurrentPages();
								var prevPage = pages[pages.length - 2]; //上一个页面
								prevPage.$vm.sendEditPay(arr, this.dueAmount, this.PaidAmount); // sendValue是A页面自定义的方法
								uni.navigateBack()
							}else{
								setTimeout(() => {
									var pages = getCurrentPages();
									var prevPage = pages[pages.length - 2]; //上一个页面
									prevPage.$vm.sendUpdate(); // sendValue是A页面自定义的方法
									uni.navigateBack()
								}, 500)
							}
						}).catch(err => {
							uni.$u.toast(err.msg);
						})
					}
				} else {
					// 判断限制使用农药并且客户身份证号或手机号信息不全，需补全信息
					if(isLimit && (!this.goodsObj.id_card_no || !this.goodsObj.phone)){
						uni.showModal({
							title: '销售限制农药提示',
							content: '销售产品中含有限制农药且销售客户身份证号或手机号信息不全',
							cancelText: '换个客户',
							confirmText: '补全信息',
							success: (res) => {
								if (res.confirm) {
									uni.navigateTo({
										url: "/pages/personnel/addCustomer?salesEdit=1&id=" + this.goodsObj.customer_id
									})
								}else{
									this.handleClick2()
								}
							}
						});
					}else if(isLimit && (!this.validateIdandBusinessLicense(this.goodsObj.id_card_no) || !this.validateAllPhone(this.goodsObj.phone))){
						uni.showModal({
							title: '销售限制农药提示',
							content: '销售产品中含有限制农药且销售客户身份证号或手机号信息填写不正确',
							cancelText: '换个客户',
							confirmText: '修改信息',
							success: (res) => {
								if (res.confirm) {
									uni.navigateTo({
										url: "/pages/personnel/addCustomer?salesEdit=1&id=" + this.goodsObj.customer_id
									})
								}else{
									this.handleClick2()
								}
							}
						});
					}else{
						this.goodsObj.order_credit = this.Ratio ? this.Ratio : 0
						this.goodsObj.order_create_time = this.value3
						this.goodsObj.warehouse_id = this.warehouse_id
						this.goodsObj.goods_list.forEach((item,index) =>{
							if(item.pesticide_cert_info.indication_weights && item.pesticide_cert_info.indication_weights.length > 0){
								let newArr = []
								item.pesticide_cert_info.indication_weights.forEach(item1 => {
									if(item1.checked){
										newArr.push(item1.crop)
									}
								})
								item.goods_crop = newArr.join(',')
							}
							if(item.package_id){
								item.package_count = item.goods_count
							}
						})
						// 删除
						saleOrderCreate(this.goodsObj).then(res => {
							uni.$u.toast('开单成功!');
							if(Number(this.dueAmount) == Number(res.order_sale_price)){
								this.warehousings(res)
								if(uni.getStorageSync('salesPrint') === 3){
								    setTimeout(() =>{
								        this.selectPrint()
								    },1100)
								}else{
								    this.selectPrint()
								}
								return
							}
							this.showClick = true
							this.orderData = res
							this.isPay = true
							this.list3 = res.company_qrcode_list
							this.payData.order_id = this.orderData.order_id
							this.payData.pay_price = Number(this.PaidAmount)
							this.customer_id = this.orderData.customer_id
							this.value2 = this.orderData.customer_name
						}).catch(err => {
							uni.$u.toast(err.msg);
						})
					}
				}
			},
			handleGoEdit(){
				uni.navigateTo({
					url: '/pages/home/sales?id=' + this.orderData.order_id + '&payEdit=123&payAmount=' + this.PaidAmount
				})
			},
			handleSaoMa() {
				if(!uni.getStorageSync('SHOWPOP2')){
					this.SHOWPOP2 = true
					return
				}
				uni.scanCode({
					success: (res) => {
						uni.showLoading({
							title: '收款中'
						});
						qrPayCreate({
							order_id: this.orderData.order_id,
							pay_code: res.result,
							pay_amount: this.PaidAmount,
							pay_note: ""
						}).then(res => {
							this.Timer1 = setInterval(() => {
								this.updatePay1(res.order_id)
							}, 1000)
						}).catch(err => {
							this.$nextTick(() => {
								uni.hideLoading();
							})
							uni.$u.toast(err.msg);
						})
					},
					catch (e) {
						this.$nextTick(() => {
							uni.hideLoading();
						})
						uni.$u.toast('扫码失败,请重新扫描');
					}
				});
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
						this.warehousing()
						clearInterval(this.Timer1)
						uni.$off('scancodedate')
						if(uni.getStorageSync('salesPrint') === 3){
							setTimeout(() =>{
								this.selectPrint()
							},1100)
						}else{
							this.selectPrint()
						}
					}else{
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
					this.$nextTick(() => {
						uni.hideLoading();
					})
					uni.$u.toast(err.msg);
					clearInterval(this.Timer1)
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
						this.warehousing()
						clearInterval(this.Timer2)
						this.payTip = res.pay_status_info
						this.showPop2 = false
						uni.$off('scancodedate')
						if(uni.getStorageSync('salesPrint') === 3){
							setTimeout(() =>{
								this.selectPrint()
							},1100)
						}else{
							this.selectPrint()
						}
					} else {
						this.payTip = res.msg
					}
				}).catch(err => {
					this.$nextTick(() => {
						uni.hideLoading();
					})
					uni.$u.toast(err.msg);
					clearInterval(this.Timer2)
				})
			},
			// 支付成功自动出库
			warehousing() {
				this.orderData.order_goods_status = 2
				if(this.PaidAmount >= this.orderData.order_sale_price){
					this.orderData.order_pay_status = 2
				}else if(Number(this.PaidAmount) === 0){
					this.orderData.order_pay_status = 1
				}else{
					this.orderData.order_pay_status = 5
				}
				this.orderData.order_pay_price = this.PaidAmount
				saleOrderUpdate(this.orderData).then(res => {
					uni.setStorageSync('isUpdate',true)
				}).catch(err => {
					if(err.msg === '暂无此权限'){
						uni.setStorageSync('isUpdate',true)
					}else{
						uni.$u.toast(err.msg);
					}
				})
			},
			warehousings(res) {
				let orderData = res
				orderData.order_goods_status = 2
				orderData.order_pay_status = 1
				saleOrderUpdate(orderData).then(res => {
					uni.setStorageSync('isUpdate',true)
				}).catch(err => {
					if(err.msg === '暂无此权限'){
						uni.setStorageSync('isUpdate',true)
					}else{
						uni.$u.toast(err.msg);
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
			handleQrPay(index) {
				this.showPop = true
				this.showClickIndex = index
				this.payData.pay_price = Number(this.PaidAmount)
			},
			radioChange(item){
				this.payData.pay_type = item.detail.value
			},
			async handleGenerate() {
				this.showPop = false
				this.showPop2 = true
				await uQRCode.make({
					canvasId: 'qrcode',
					componentInstance: this,
					text: `https://erp.tevv.com.cn/static/index.html?amount=${this.PaidAmount}&orderId=${this.orderData.order_id}`,
					size: uni.upx2px(400),
					margin: 20,
					backgroundColor: '#ffffff', //背景颜色
					foregroundColor: '#000000',
					fileType: 'jpg',
					correctLevel: uQRCode.defaults.correctLevel,
				}).then(res => {
					this.Timer2 = setInterval(() => {
						this.updatePay2(this.orderData.order_id)
					}, 1000)
				}).catch(err =>{
 					uni.$u.toast(err.msg);
				})
			},
			handleCommitPay(index) {
				if(index === 1){
					this.payData.pay_note = ''
					this.payData.pay_type = 4
				}
				payOrderCreate(this.payData).then(res => {
					if(index === 1){
						uni.showToast({
							title: '支付成功',
							icon: 'success',
							duration: 1000
						})
						this.warehousing()
						uni.$off('scancodedate')
						if(uni.getStorageSync('salesPrint') === 3){
							setTimeout(() =>{
								this.selectPrint()
							},1100)
						}else{
							this.selectPrint()
						}
					}else{
						this.orderData.customer_id = this.customer_id
						this.orderData.order_goods_status = 2
						if(this.PaidAmount >= this.orderData.order_sale_price){
							this.orderData.order_pay_status = 2
						}else if(Number(this.PaidAmount) === 0){
					        this.orderData.order_pay_status = 1
				        }else{
					        this.orderData.order_pay_status = 5
				        }
						this.orderData.order_pay_price = this.PaidAmount
						saleOrderUpdate(this.orderData).then(res => {
							uni.setStorageSync('isUpdate',true)
							uni.showToast({
								title: '支付成功',
								icon: 'success',
								duration: 1000
							})
							uni.$off('scancodedate')
							if(uni.getStorageSync('salesPrint') === 3){
								setTimeout(() =>{
									this.selectPrint()
								},1100)
							}else{
								this.selectPrint()
							}
						}).catch(err => {
							if(err.msg === '暂无此权限'){
								uni.setStorageSync('isUpdate',true)
								uni.showToast({
									title: '支付成功',
									icon: 'success',
									duration: 1000
								})
								uni.$off('scancodedate')
								if(uni.getStorageSync('salesPrint') === 3){
									setTimeout(() =>{
										this.selectPrint()
									},1100)
								}else{
									this.selectPrint()
								}
							}else{
								uni.$u.toast(err.msg);
							}
						})
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
				setTimeout(() => {
					this.showPop = false
				}, 200)
			},
			uploadSuccess(item){
				this.fileList3.push({
					url: item
				})
			},
			uploadDelete(item){
				this.fileList3.splice(item.index, 1)
			},
			getWarehouseList(code) {
				warehouseList().then(res => {
					if(!this.value1 || !this.warehouse_id){
						this.value1 = res.list[0].warehouse_name
						this.warehouse_id = res.list[0].warehouse_id
						uni.setStorageSync('warehouseInfo', {value: this.value1, id: this.warehouse_id})
					}
					this.warehouseData = res.list
					uni.setStorageSync('warehouseList', res.list)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleScanGoods(code){
				this.isModel = true
				// 扫码进来
				searchGoods({
					goods_keyword: code,
					warehouse_id: this.warehouse_id
				}).then(res1 => {
					this.isModel = false
					if (res1.list.length > 0) {
						if(res1.list.length > 1){
							this.$nextTick(() => {
								uni.hideLoading();
							})
							this.popType = 'scan'
							this.showLately = true
							let sum = 0
							res1.list.forEach((item, index) =>{
								if(item.package_list.length > 0){
									item.package_list.forEach(pack =>{
										setTimeout(() =>{
											sum += 1
											pack.credit_ratio = item.credit_ratio
											res1.list.splice(index+sum,0,pack)
										})
									})
								}
							})
							this.scanList = res1.list
						}else{
							// 判断该商品是否存在套餐
							if(res1.list[0].package_list.length > 0){
								this.popType = 'scan'
								this.showLately = true
								res1.list[0].package_list.forEach(pack =>{
									pack.credit_ratio = res1.list[0].credit_ratio
									res1.list.push(pack)
								})
								this.scanList = res1.list
								uni.hideLoading();
								return
							}
							let obj = {
								goods_name: res1.list[0].goods_name,
								goods_id: res1.list[0].goods_id,
								goods_count: 1, // res1.list[0].goods_stock
								goods_price: res1.list[0].goods_sale_price,
								goods_total_price: 1 * Number(res1
									.list[0].goods_sale_price),
								goods_image: res1.list[0].goods_image,
								goods_pd_no : res1.list[0].goods_pd_no,
								goods_brand : res1.list[0].goods_brand ? res1.list[0].goods_brand : '',
								goods_unit : res1.list[0].goods_unit ? res1.list[0].goods_unit : '' + res1.list[0].goods_unit_name ? res1.list[0].goods_unit_name : '',
								pesticide_cert_info : res1.list[0].pesticide_cert_info,
								goods_crop: '',
								goods_spec: res1.list[0].goods_spec ? res1.list[0].goods_spec : '',
								goods_unit_scale: res1.list[0].goods_unit_scale ? res1.list[0].goods_unit_scale : '',
								goods_unit_name: res1.list[0].goods_unit_name ? res1.list[0].goods_unit_name : '',
								credit_ratio: res1.list[0].credit_ratio ? res1.list[0].credit_ratio : '',
								goods_credit: (res1.list[0].credit_ratio * res1.list[0].goods_sale_price).toFixed(0),
								isCredit: false
							}
							if(obj.pesticide_cert_info.indication_weights && obj.pesticide_cert_info.indication_weights.length > 0){
								obj.pesticide_cert_info.indication_weights = this.unique(obj.pesticide_cert_info.indication_weights, 'crop')
								if(obj.pesticide_cert_info.indication_weights.length > 0){
									obj.pesticide_cert_info.indication_weights[0].checked = true
								}else{
									obj.pesticide_cert_info.indication_weights.forEach(item => {
										item.checked = false
									})
								}
							}
							this.goodsObj.goods_list.push(obj)
							// 数组去重
							if(this.goodsObj.goods_list.length > 1){
								const map = new Map();
								this.goodsObj.goods_list = this.goodsObj.goods_list.filter(item => !map.has(item.goods_id) && map.set(item.goods_id, 1));
							}
						}
					} else {
						this.isModel = true
						uni.showModal({
							title: '提示',
							content: '暂无该商品信息，是否前往添加',
							success: (res) => {
								if (res.confirm) {
									this.isModel = false
									uni.hideLoading();
									uni.showLoading({
										title: '加载中'
									});
									uni.navigateTo({
										url: `/pages/goods/addGoods?type=sales&ckID=${this.warehouse_id}&ckNAME=${this.value1}&code=` + encodeURIComponent(code)
									})
								}else{
									uni.hideLoading();
									this.isModel = false
								}
							}
						});
					}
					this.$nextTick(() => {
						uni.hideLoading();
					})
				}).catch(err1 => {
					this.isModel = false
					this.$nextTick(() => {
						uni.hideLoading();
					})
					uni.$u.toast(err1.msg);
				})
			},
			getCustomerList() {
				getCustomer(this.params).then(res => {
					if(res.list.length > 0){
						if(!this.isEdit){ // 编辑
						    const randomIndex = Math.floor(Math.random() * res.list.length);
						    this.goodsObj.customer_id = res.list[randomIndex].customer_id
							this.goodsObj.id_card_no = res.list[randomIndex].id_card_no
							this.goodsObj.phone = res.list[randomIndex].phone
						    this.value2 = res.list[randomIndex].name
						    this.customerRatio = res.list[randomIndex].credit
						}
					}else{
						uni.$u.toast('未找到客户，请前往新增');
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getGoodsData(code) {
				// 当模态框显示时，不再进行扫码操作
				if(this.isModel) return
				this.isModel = true
				searchGoods({
					goods_keyword: code,
					warehouse_id: this.warehouse_id
				}).then(res1 => {
					this.isModel = false
					let obj = {}
					// 1.判断接口是否有数据
					if (res1.list.length > 0) {
						if(res1.list.length > 1){
							this.$nextTick(() => {
								uni.hideLoading();
							})
							this.popType = 'scan'
							this.showLately = true
							let sum = 0
							res1.list.forEach((item, index) =>{
								if(item.package_list.length > 0){
									item.package_list.forEach(pack =>{
										setTimeout(() =>{
											sum += 1
											pack.credit_ratio = item.credit_ratio
											res1.list.splice(index+sum,0,pack)
										})
									})
								}
							})
							this.scanList = res1.list
						}else{
							// 判断该商品是否存在套餐
							if(res1.list[0].package_list.length > 0){
								this.popType = 'scan'
								this.showLately = true
								res1.list[0].package_list.forEach(pack =>{
									pack.credit_ratio = res1.list[0].credit_ratio
									res1.list.push(pack)
								})
								this.scanList = res1.list
								uni.hideLoading();
								return
							}
							// 2.判断goods_list是否已存在商品
							if (this.goodsObj.goods_list.length > 0) {
								// 3.循环判断goods_list里的商品是否与接口返回的商品有重复的,去重
								let isHave = this.goodsObj.goods_list.find(item => item.goods_id === res1.list[0]
									.goods_id)
								if (isHave) {
									this.goodsObj.goods_list.forEach(item => {
										if (!item.package_id && item.goods_id === isHave.goods_id) {
											item.goods_count = Number(item.goods_count) + 1
											item.goods_total_price = parseFloat((Number(item.goods_count) * Number(item
												.goods_price)).toFixed(2))
											if(!item.isCredit){
												item.goods_credit = (item.goods_total_price * item.credit_ratio).toFixed(0)
											}
										}
									})
								} else {
									let obj = {
										goods_name: res1.list[0].goods_name,
										goods_id: res1.list[0].goods_id,
										goods_count: 1, // res1.list[0].goods_stock
										goods_price: res1.list[0].goods_sale_price,
										goods_total_price: 1 * Number(res1.list[0]
											.goods_sale_price),
										goods_image: res1.list[0].goods_image,
										goods_pd_no : res1.list[0].goods_pd_no,
										goods_brand : res1.list[0].goods_brand ? res1.list[0].goods_brand : '',
										goods_unit : res1.list[0].goods_unit ? res1.list[0].goods_unit : '' + res1.list[0].goods_unit_name ? res1.list[0].goods_unit_name : '',
										pesticide_cert_info : res1.list[0].pesticide_cert_info,
										goods_crop: '',
										goods_spec: res1.list[0].goods_spec ? res1.list[0].goods_spec : '',
										goods_unit_scale: res1.list[0].goods_unit_scale ? res1.list[0].goods_unit_scale : '',
										goods_unit_name: res1.list[0].goods_unit_name ? res1.list[0].goods_unit_name : '',
										credit_ratio: res1.list[0].credit_ratio ? res1.list[0].credit_ratio : '',
										goods_credit: (res1.list[0].credit_ratio * res1.list[0].goods_sale_price).toFixed(0),
										isCredit: false
									}
									if(obj.pesticide_cert_info.indication_weights && obj.pesticide_cert_info.indication_weights.length > 0){
										obj.pesticide_cert_info.indication_weights = this.unique(obj.pesticide_cert_info.indication_weights, 'crop')
										if(obj.pesticide_cert_info.indication_weights.length > 0){
											obj.pesticide_cert_info.indication_weights[0].checked = true
										}else{
											obj.pesticide_cert_info.indication_weights.forEach(item => {
												item.checked = false
											})
										}
									}
									this.goodsObj.goods_list.push(obj)
									
								}
								this.$nextTick(() => {
									uni.hideLoading();
								})
								// 数组去重
								if(this.goodsObj.goods_list.length > 1){
									const map = new Map();
									this.goodsObj.goods_list = this.goodsObj.goods_list.filter(item => !map.has(item.goods_id) && map.set(item.goods_id, 1));
								}
							} else {
								let obj = {
									goods_name: res1.list[0].goods_name,
									goods_id: res1.list[0].goods_id,
									goods_count: 1, // res1.list[0].goods_stock
									goods_price: res1.list[0].goods_sale_price,
									goods_total_price: 1 * Number(res1.list[0]
										.goods_sale_price),
									goods_image: res1.list[0].goods_image,
									goods_pd_no : res1.list[0].goods_pd_no,
									goods_brand : res1.list[0].goods_brand ? res1.list[0].goods_brand : '',
									goods_unit : res1.list[0].goods_unit ? res1.list[0].goods_unit : '' + res1.list[0].goods_unit_name ? res1.list[0].goods_unit_name : '',
									pesticide_cert_info : res1.list[0].pesticide_cert_info,
									goods_crop: '',
									checked: false,
									goods_spec: res1.list[0].goods_spec ? res1.list[0].goods_spec : '',
									goods_unit_scale: res1.list[0].goods_unit_scale ? res1.list[0].goods_unit_scale : '',
									goods_unit_name: res1.list[0].goods_unit_name ? res1.list[0].goods_unit_name : '',
									credit_ratio: res1.list[0].credit_ratio ? res1.list[0].credit_ratio : '',
									goods_credit: (res1.list[0].credit_ratio * res1.list[0].goods_sale_price).toFixed(0),
									isCredit: false
								}
								if(obj.pesticide_cert_info.indication_weights && obj.pesticide_cert_info.indication_weights.length > 0){
									obj.pesticide_cert_info.indication_weights = this.unique(obj.pesticide_cert_info.indication_weights, 'crop')
									if(obj.pesticide_cert_info.indication_weights.length > 0){
										obj.pesticide_cert_info.indication_weights[0].checked = true
									}else{
										obj.pesticide_cert_info.indication_weights.forEach(item => {
											item.checked = false
										})
									}
								}
								this.goodsObj.goods_list.push(obj)
								this.$nextTick(() => {
									uni.hideLoading();
								})
							}
						}
					} else {
						this.isModel = true
						this.$nextTick(() => {
							uni.hideLoading();
						})
						uni.showModal({
 							title: '提示',
 							content: '暂无该商品信息，是否前往添加',
 							success: (res) => {
 								if (res.confirm) {
									this.isModel = false
									uni.hideLoading();
									uni.showLoading({
										title: '加载中'
									});
 									uni.navigateTo({
 										url: `/pages/goods/addGoods?type=sales&ckID=${this.warehouse_id}&ckNAME=${this.value1}&code=` + encodeURIComponent(code)
 									})
 								}else{
									uni.hideLoading();
									this.isModel = false
								}
 							}
 						});
					}
				}).catch(err1 => {
					this.isModel = false
					uni.$u.toast(err1.msg);
				})
			},
			getsaleOrderDetail(id) {
				if(this.isReturn){
					saleReturnOrderDetail({
						order_id: id
					}).then(res => {
						this.goodsObj = res
						
						this.goodsObj.goods_list.forEach(item =>{
							item.goods_crop1 = item.goods_crop
							if(item.pesticide_cert_info.indication_weights && item.pesticide_cert_info.indication_weights.length > 0){
								item.pesticide_cert_info.indication_weights = this.unique(item.pesticide_cert_info.indication_weights, 'crop')
								if(item.pesticide_cert_info.indication_weights.length > 0){
									item.pesticide_cert_info.indication_weights[0].checked = true
								}else{
									item.pesticide_cert_info.indication_weights.forEach(item => {
										item.checked = false
									})
								}
							}
						})
						
						this.warehouse_id = res.warehouse_id
						this.fileList3 = []
						if (res.order_image_list.length > 0) {
							this.fileList3.push({
								url: res.order_image_list[0]
							})
						}
						this.$nextTick(() => {
							uni.hideLoading();
						})
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}else{
					saleOrderDetail({
						order_id: id
					}).then(res => {
						this.goodsObj = res
						
						this.goodsObj.goods_list.forEach(item =>{
							// 商品施用作物或场地字段处理
							item.goods_crop1 = item.goods_crop
							if(item.pesticide_cert_info.indication_weights && item.pesticide_cert_info.indication_weights.length > 0){
								item.pesticide_cert_info.indication_weights = this.unique(item.pesticide_cert_info.indication_weights, 'crop')
								if(item.pesticide_cert_info.indication_weights.length > 0){
									item.pesticide_cert_info.indication_weights[0].checked = true
								}else{
									item.pesticide_cert_info.indication_weights.forEach(item => {
										item.checked = false
									})
								}
							}
							// 判断是否为套餐商品
							if(item.package_id){
								item.count = item.goods_count
							}
						})
						if(this.payEdit){
							this.dueAmount = Number(this.goodsObj.order_sale_price) - Number(this.payAmount)
						}
						// else{
						// 	this.dueAmount = Number(this.goodsObj.order_sale_price) - Number(this.goodsObj.order_pay_price)
						// }
						this.warehouse_id = res.warehouse_id
						this.fileList3 = []
						if (res.order_image_list.length > 0) {
							this.fileList3.push({
								url: res.order_image_list[0]
							})
						}
						this.$nextTick(() => {
							uni.hideLoading();
						})
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
			},
			getSaleOrderList() {
				saleOrderList(this.paramsList).then(res => {
					if (this.paramsList.page == 1) {
						this.latelyList = res.list
					} else {
						this.latelyList = [...this.latelyList, ...res.list]
					}
					if (this.latelyList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.paramsList.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.latelyList.length) {
						this.loadStatus = 'loadmore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			selectPrint(){
				if(uni.getStorageSync('salesPrint') === 1){
					let facilityInfo = uni.getStorageSync('DeviceInfo')
					if(facilityInfo.deviceModel === 'V2s_STCN'){
						uni.redirectTo({
							url: `/pages/bleConnect/sunmiPrint?type=sales&order=` + encodeURIComponent(JSON
								.stringify(this.orderData))
						})
					}else{
						uni.redirectTo({
							url: `/pages/bleConnect/bleConnect?type=sales&order=` + encodeURIComponent(JSON
								.stringify(this.orderData))
						})
					}
				}else if(uni.getStorageSync('salesPrint') === 2){
					setTimeout(() =>{
						uni.navigateBack()
					},500)
				}else{
					this.showPrint = true
				}
			},
			handlePrintConfirm(){
				let facilityInfo = uni.getStorageSync('DeviceInfo')
				if(facilityInfo.deviceModel === 'V2s_STCN'){
					uni.redirectTo({
						url: `/pages/bleConnect/sunmiPrint?type=sales&order=` + encodeURIComponent(JSON
							.stringify(this.orderData))
					})
				}else{
					uni.redirectTo({
						url: `/pages/bleConnect/bleConnect?type=sales&order=` + encodeURIComponent(JSON
							.stringify(this.orderData))
					})
				}
			},
			handlePrintClose(){
				uni.navigateBack()
			}
		}
	}
</script>

<style lang="scss" scoped>
	@import './style/sales.scss';
</style>