<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" :style="{'overflow-y': showScan ? 'hidden' : ''}">
		<bc-title bgColor="#f9b009" color1="#fff" color2="#fff" :border="false"  :title="isReturn ? '采购车退货' : '采购车'" rightBtn="手动添加" @rightClick="handleGoGoods" :showBack="true" color="red"></bc-title>
        <view class="swiper" v-if="showSwiper">
        	<swiper
        	    style="width: 100%;height: 350rpx;"
        		autoplay
        		indicator-dots
        		circular
        		indicator-color="rgba(255, 255, 255, .3)"
        		indicator-active-color="#fff">
        	    <swiper-item v-for="(item, index) in swiperList" :key="index" class="spitem">
        		   <image @click="handleActivity(item)" :src="handleDetailImgUrl(item.image)" mode="aspectFill"></image>
        	    </swiper-item>
        	</swiper>
        </view>
		<view class="btns" @click="handleClick4">
			<view class="left">
				<image src="/static/icons/mall.png" mode=""></image>
				<text>宝乡通商城进货</text>
			</view>
			<view class="right">
				<image src="/static/next1.png" mode="" style="height: 35rpx;width: 35rpx;"></image>
			</view>
		</view>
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
        			选择供应商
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
				<view class="img" style="background-color: #f9b009;">
					<image src="/static/test10.png" mode="" style="height: 80rpx;width: 80rpx;"></image>
				</view>
				<view class="text">
					扫描商品
				</view>
			</view>
		</view>
		<!-- 商品列表 -->
		<view class="goods" v-if="goodsObj.goods_list.length > 0">
		    <List @showTip="handleShowTip" :list="goodsObj.goods_list" @handleInput1="handleInput1" @handleInput2="handleInput2" @handleDel="handleDel"></List>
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
					<view class="item">
						<view class="left">
							折扣(%):
						</view>
						<view class="right">
							<input @input="handleInput3" type="number" v-model="goodsObj.discount_percent" border="none"
							placeholder="请输入折扣(例: 9.5折 == 95)" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							折扣优惠(元):
						</view>
						<view class="right">
							<input @input="handleInput4" type="number" v-model="goodsObj.discount_round" border="none"
							placeholder="请输入折扣优惠" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							其他费用(元):
						</view>
						<view class="right">
							<input @input="handleInput5" type="number" v-model="goodsObj.other_fee" border="none"
							placeholder="其他费用不算入折扣里" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							其他费用说明:
						</view>
						<view class="right">
							<textarea confirmType="done" v-model="goodsObj.other_fee_note" border="none"
							placeholder="请输入其他费用说明" :autoHeight="true"></textarea>
						</view>
					</view>
					<view class="item">
						<view class="left">
							实际总金额(元):
						</view>
						<view class="right">
							<input type="number" v-model="ActualPrice" border="none" :disabled="true" />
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
			确认{{isEdit ? '修改' : '开单'}}
		</view>
		<bc-picker :defaultIndex="defaultIndex" v-if="isShowPop" cancelText="新增仓库" keyName="warehouse_name" @cancel="handleAddWarehouse" @confirm="handleConfirm1" :show="showpicker"
			:columns="warehouseData" :closeOnClickOverlay="true" @close="showpicker = false"></bc-picker>
		<u-datetime-picker
		    v-if="isShowPop"
		    :show="showTime1" 
		    v-model="valueTime" 
		    mode="datetime"
			@confirm="handleConfirm3"
			@close="showTime1 = false"
			@cancel="showTime1 = false">
		</u-datetime-picker>
		<bc-scanpop v-if="isShowPop" :show="SHOWPOP3" @cancel="cancel"></bc-scanpop>
		<bc-popup :show="showScan" mode="bottom" :round="10"  @close="showScan = false">
			<view class="lately_title">选择商品</view>
			<scroll-view class="lately" :scroll-y="true">
			    <view class="" v-for="item in scanList" :key="item.goods_id" @click="handleScanCommit(item)">
					<view class="item">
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
								<view class="view2">{{item.goods_cost_price}}</view>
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
		<bc-popup :show="showTip" mode="center" :round="0"  @close="showTip = false">
			<view style="width: 70vw;font-size: 28rpx;">
				<view style="padding: 20rpx 10rpx;font-weight: bold;border-bottom: 1rpx solid #e4e4e4;">
					限制使用农药提示：
				</view>
				<view style="padding: 50rpx 20rpx;color: red;">{{tipText}}</view>
			</view>
		</bc-popup>
	</view>
</template>

<script defer>
	import List from './component/list.vue'
	import {
		searchGoods
	} from '@/api/goods.js'
	import {
		warehouseList
	} from '@/api/warehouse.js'
	import {
		getSupplier,
		purchaseOrderCreate,
		purchaseOrderDetail,
		purchaseOrderUpdate,
		purchaseReturnOrderDetail,
		purchaseReturnOrderUpdate
	} from '@/api/user.js'
	import {
		mallHomeV3
	} from '@/api/mall.js'
	export default {
		components:{
			List
		},
		data() {
			return {
				defaultIndex: [0],
				scanList: [],
				showScan: false,
				SHOWPOP3: false,
				showTime1: false,
				valueTime: Date.now(),
				fileList3: [],
				showpicker: false,
				warehouseData: uni.getStorageSync('warehouseList1') || [],
				warehouse_id: uni.getStorageSync('warehouseInfo1').id || '',
				goodsInfo: [],
				goodsObj: {
					supplier_id: uni.getStorageSync('supplierInfo').supplier_id || "",
					supplier_phone: uni.getStorageSync('supplierInfo').supplier_phone || "",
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
				value1: uni.getStorageSync('warehouseInfo1').value || '',
				value2: uni.getStorageSync('supplierInfo').supplier_name || '前往新增',
				value3: '',
				columns: [
					['中国', '美国', '日本']
				],
				params: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					desc: "",
					order_by: "",
					page: 1
				},
				isEdit: false,
				isShowPop: false,
 				invoke: true,
				isReturn: false,
				isModel: false, // 用于判断当前是否弹出模态框了
				swiperList: [],
				showSwiper: false,
				showTip: false,
				tipText: ''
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
			ActualPrice() {
				let price = 0
				price = this.Price * (this.goodsObj.discount_percent > 0 ? (this.goodsObj.discount_percent / 100) : 1) -
					Number(this.goodsObj
						.discount_round) + Number(this.goodsObj.other_fee)
				return parseFloat(Number(price.toFixed(2)))
			},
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
				// this.getWarehouseList(options.code)
			}else if(options.id){ // 编辑
			    if(options.type){
					this.isReturn = true
				}
				uni.showLoading({
					title: '加载中'
				});
				this.getpurchaseOrderDetail(options.id)
				this.isEdit = true
			}
			this.getMallHome()
			
			if(this.goodsObj.supplier_id && !this.goodsObj.supplier_phone){
				this.value2 = '前往新增'
			}
		},
		onReady(){
			this.isShowPop = true
		},
		onShow(options) {
			if(!this.value1){
 				this.getWarehouseList()
 			}
			if(this.value2 === '前往新增'){
				this.getSupplierList()
			}
			uni.$on('scancodedate', (data) => {
				if(this.SHOWPOP3){
					this.SHOWPOP3 = false
					uni.setStorageSync('SHOWPOP3', true)
				}
				 uni.hideLoading();
				uni.showLoading({
					title: '加载中'
				});
				if (data.code) {
					this.getGoodsData(data.code)
				} else {
					uni.$u.toast('扫码失败,请重新扫描');
					this.$nextTick(() =>{
						uni.hideLoading();
					})
				}
			})
			if(uni.getStorageSync('goodsData')){
				uni.showLoading({
					title: '加载中'
				});
				let arr = uni.getStorageSync('goodsData')
				let newArr = []
				arr.forEach(item =>{
					newArr.push(item)
				})
				this.goodsObj.goods_list = [...new Set([...this.goodsObj.goods_list, ...newArr])]
				this.$nextTick(() =>{
					uni.hideLoading();
				})
				uni.removeStorageSync('goodsData')
			}
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
		},
		onUnload() {
			uni.$off('scancodedate')
		},
		methods: {
			handleShowTip(text){
				this.tipText = text
				this.showTip = true
			},
			sendUpdate(DATA){
				this.value1 = DATA.warehouse_name
				this.warehouse_id = DATA.warehouse_id
				uni.setStorageSync('warehouseInfo1', {value: DATA.warehouse_name, id: DATA.warehouse_id})
				this.getWarehouseList()
			},
			handleScanCommit(goodsData){
				if(this.goodsObj.goods_list.length > 0){
					let isHave = this.goodsObj.goods_list.find(item => item.goods_id === goodsData.goods_id)
					if(isHave){
						this.goodsObj.goods_list.forEach(item =>{
							if(item.goods_id === isHave.goods_id){
								item.goods_count = Number(item.goods_count) + 1
								item.goods_total_price = parseFloat((Number(item.goods_count) * Number(item
									.goods_price)).toFixed(2))
							}
						})
					}else{
						let obj = {
							goods_name: goodsData.goods_name,
							goods_id: goodsData.goods_id,
							goods_count: 1, // goodsData.goods_stock
							goods_price: goodsData.goods_cost_price,
							goods_total_price: 1 * Number(goodsData
								.goods_cost_price),
							goods_image: goodsData.goods_image,
							goods_spec: goodsData.goods_spec ? goodsData.goods_spec : '',
							goods_unit_scale: goodsData.goods_unit_scale ? goodsData.goods_unit_scale : '',
							goods_unit_name: goodsData.goods_unit_name ? goodsData.goods_unit_name : '',
							pesticide_cert_info : goodsData.pesticide_cert_info ? goodsData.pesticide_cert_info : ''
						}
						this.goodsObj.goods_list.push(obj)
					}
				}else{
					let obj = {
						goods_name: goodsData.goods_name,
						goods_id: goodsData.goods_id,
						goods_count: 1, // goodsData.goods_stock
						goods_price: goodsData.goods_cost_price,
						goods_total_price: 1 * Number(goodsData
							.goods_cost_price),
						goods_image: goodsData.goods_image,
						goods_spec: goodsData.goods_spec ? goodsData.goods_spec : '',
						goods_unit_scale: goodsData.goods_unit_scale ? goodsData.goods_unit_scale : '',
						goods_unit_name: goodsData.goods_unit_name ? goodsData.goods_unit_name : '',
						pesticide_cert_info : goodsData.pesticide_cert_info ? goodsData.pesticide_cert_info : ''
					}
					this.goodsObj.goods_list.push(obj)
				}
				
				this.showScan = false
			},
			goBack(){
				uni.navigateBack()
			},
			cancel(){
				this.SHOWPOP3 = false
 				uni.setStorageSync('SHOWPOP3', true)
			},
			sendValue(DATA){
				this.value2 = DATA.name
				this.goodsObj.supplier_id = DATA.supplier_id
				this.goodsObj.supplier_name = DATA.name
				this.goodsObj.supplier_phone = DATA.phone
				uni.setStorageSync('supplierInfo', {supplier_id: DATA.supplier_id, supplier_name: DATA.name, supplier_phone: DATA.phone})
			},
			handleAddWarehouse(){
				this.showpicker = false
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse?isUpdate=", true)
			},
			handleQr() {
				if(!uni.getStorageSync('SHOWPOP3')){
 					this.SHOWPOP3 = true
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
						console.log('没啥东西', e);
						uni.$u.toast('扫码失败,请重新扫描');
						this.$nextTick(() =>{
							uni.hideLoading();
						})
					}
				});
			},
			handleGoGoods() {
				if(this.goodsObj.goods_list.length > 0){
					let arr = []
					this.goodsObj.goods_list.forEach(item => {
						arr.push({'goods_id': item.goods_id})
					})
					uni.navigateTo({
						url: `/pages/home/addGoods?id=${this.warehouse_id}&supplierId=${this.goodsObj.supplier_id}&type=purchase&goodsArr=` + encodeURIComponent(JSON.stringify(arr))
					})
				}else{
					uni.navigateTo({
						url: `/pages/home/addGoods?id=${this.warehouse_id}&supplierId=${this.goodsObj.supplier_id}&type=purchase`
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
				this.showpicker = false
				this.value1 = e.warehouse_name
				this.warehouse_id = e.warehouse_id
				uni.setStorageSync('warehouseInfo1', {value: e.warehouse_name, id: e.warehouse_id})
			},
			handleClick2() {
				uni.navigateTo({
					url: "/pages/personnel/supplierSelectList"
				})
			},
			
			handleAddData(){
				this.showMen = false
				this.pageSkipCheck(4, false, "/pages/personnel/addSupplier")
			},
			handleClick3() {
				this.showTime1 = true
			},
			handleClick4() {
				uni.navigateTo({
					url: "/pages/mall/index"
				})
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
			},
			handleInput2(index) {
				this.goodsObj.goods_list[index].goods_total_price = parseFloat((this.goodsObj.goods_list[index].goods_count * this
					.goodsObj.goods_list[index].goods_price).toFixed(2))
			},
			handleInput3(data) {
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
			handleInput4(data) {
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
			handleDel(index) {
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							this.goodsObj.goods_list.splice(index, 1)
							uni.showToast({
								title: '删除成功',
								duration: 2000
							});
						} else if (res.cancel) {

						}
					}
				});
			},
			handleCommit() {
				if(this.goodsObj.supplier_id === ''){
					uni.$u.toast('请选择供应商');
					return
				}
				if(this.goodsObj.goods_list.length <= 0){
					uni.$u.toast('请添加商品');
					return
				}
				if (this.goodsObj.goods_list.find(item => item.goods_count <= 0)) {
					uni.$u.toast('商品数量需大于零');
					return
				}
				this.goodsObj.order_goods_count = Number(this.Num)
				this.goodsObj.order_origin_price = Number(this.Price)
				this.goodsObj.discount_round = Number(this.goodsObj.discount_round)
				this.goodsObj.other_fee = Number(this.goodsObj.other_fee)
				this.goodsObj.order_sale_price = Number(this.ActualPrice)
				this.goodsObj.order_image_list = this.fileList3[0] ? this.fileList3[0].url : ''
				this.goodsObj.discount_percent = Number(this.goodsObj.discount_percent == 0 ? 100 : this.goodsObj.discount_percent)
				
				// 编辑
				if(this.isEdit){
					if(this.isReturn){
						purchaseReturnOrderUpdate(this.goodsObj).then(res => {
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
						purchaseOrderUpdate(this.goodsObj).then(res => {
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
					}
				}else{
					if(!this.goodsObj.supplier_phone || !this.validateAllPhone(this.goodsObj.supplier_phone)){
						uni.showModal({
							title: '提示',
							content: '供应商电话信息不全或号码格式错误',
							cancelText: '换个供应商',
							confirmText: '补全信息',
							success: (res) => {
								if (res.confirm) {
									uni.navigateTo({
										url: "/pages/personnel/addSupplier?purchaseEdit=1&id=" + this.goodsObj.supplier_id
									})
								}else{
									this.handleClick2()
								}
							}
						});
					}else{
						this.goodsObj.order_create_time = this.value3
						this.goodsObj.warehouse_id = this.warehouse_id
						purchaseOrderCreate(this.goodsObj).then(res => {
							uni.$u.toast('创建成功!');
							// 自动入库操作
							let orderData = res
							orderData.order_goods_status = 2
							purchaseOrderUpdate(orderData).then(result => {
								uni.setStorageSync('isUpdate', true)
							}).finally(() =>{
								uni.navigateTo({
									url: `/pages/order/orderDetail?id=${res.order_id}&type=purchase`
								})
							})
							
							this.goodsObj.supplier_id = uni.getStorageSync('supplierInfo').supplier_id || ""
							this.goodsObj.supplier_phone = uni.getStorageSync('supplierInfo').supplier_phone || ""
							this.goodsObj.goods_list = []
							this.goodsObj.order_info = ""
							this.goodsObj.order_goods_count = 1
							this.goodsObj.order_pay_info = ""
							this.goodsObj.order_origin_price = 0
							this.goodsObj.order_sale_price = 0
							this.goodsObj.order_pay_price = 0
							this.goodsObj.discount_percent = 100
							this.goodsObj.discount_round = 0
							this.goodsObj.other_fee = 0
							this.goodsObj.other_fee_note = ""
							this.goodsObj.order_image_list = ""
							this.goodsObj.warehouse_id = ""
							this.goodsObj.order_create_time = ""
						}).catch(err => {
							uni.$u.toast(err.msg);
						})
					}
				}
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
						uni.setStorageSync('warehouseInfo1', {value: this.value1, id: this.warehouse_id})
					}
					this.warehouseData = res.list
					uni.setStorageSync('warehouseList1', res.list)
					// if(this.value1 === ''){
					// 	this.warehouse_id = res.list[0].warehouse_id
					// 	this.value1 = res.list[0].warehouse_name
					// }
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleScanGoods(code){
				this.isModel = true
				searchGoods({
					goods_keyword: code,
					warehouse_id: '0'
				}).then(res1 => {
					this.isModel = false
					console.log(res1);
					if (res1.list.length > 0) {
						if(res1.list.length > 1){
							this.$nextTick(() => {
								uni.hideLoading();
							})
							this.showScan = true
							this.scanList = res1.list
						}else{
							let obj = {
								goods_name: res1.list[0].goods_name,
								goods_id: res1.list[0].goods_id,
								goods_count: 1, // res1.list[0].goods_stock
								goods_price: res1.list[0].goods_cost_price,
								goods_total_price: 1 * Number(res1
									.list[0].goods_cost_price),
								goods_image: res1.list[0].goods_image,
								goods_spec: res1.list[0].goods_spec ? res1.list[0].goods_spec : '',
								goods_unit_scale: res1.list[0].goods_unit_scale ? res1.list[0].goods_unit_scale : '',
								goods_unit_name: res1.list[0].goods_unit_name ? res1.list[0].goods_unit_name : '',
								pesticide_cert_info : res1.list[0].pesticide_cert_info ? res1.list[0].pesticide_cert_info : ''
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
										url: '/pages/goods/addGoods?type=purchase&code=' + encodeURIComponent(code)
									})
								}else{
 									uni.hideLoading();
 									this.isModel = false
 								}
							}
						});
					}
					this.$nextTick(() =>{
						uni.hideLoading();
					})
				}).catch(err1 => {
					this.isModel = false
					this.$nextTick(() =>{
						uni.hideLoading();
					})
					uni.$u.toast(err1.msg);
				})
			},
			getSupplierList() {
				getSupplier(this.params).then(res => {
					if(res.list.length > 0){
						if(this.isEdit){ // 编辑
						}else{
							if(this.value2 === '前往新增' || !this.goodsObj.supplier_id){
								this.goodsObj.supplier_id = res.list[0].supplier_id
								this.goodsObj.supplier_phone = res.list[0].phone
								this.value2 = res.list[0].name
								uni.setStorageSync('supplierInfo', {supplier_id: res.list[0].supplier_id, supplier_name: res.list[0].name, supplier_phone: res.list[0].phone})
							}
						}
					}else{
						uni.$u.toast('未找到供应商，请前往新增');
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
					warehouse_id: '0'
				}).then(res1 => {
					this.isModel = false
					console.log(res1);
					let obj = {}
					// 1.判断接口是否有数据
					if (res1.list.length > 0) {
						if(res1.list.length > 1){
							this.$nextTick(() => {
								uni.hideLoading();
							})
 							this.showScan = true
 							this.scanList = res1.list
 						}else{
							// 2.判断goods_list是否已存在商品
							if (this.goodsObj.goods_list.length > 0) {
								// 3.循环判断goods_list里的商品是否与接口返回的商品有重复的,去重
								let isHave = this.goodsObj.goods_list.find(item => item.goods_id === res1.list[0].goods_id)
								if(isHave){
									this.goodsObj.goods_list.forEach(item =>{
										if(item.goods_id === isHave.goods_id){
											item.goods_count = Number(item.goods_count) + 1
											item.goods_total_price = parseFloat((Number(item.goods_count) * Number(item
												.goods_price)).toFixed(2))
										}
									})
								}else{
									let obj = {
										goods_name: res1.list[0].goods_name,
										goods_id: res1.list[0].goods_id,
										goods_count: 1, // res1.list[0].goods_stock
										goods_price: res1.list[0].goods_cost_price,
										goods_total_price: 1 * Number(res1.list[0]
											.goods_cost_price),
										goods_image: res1.list[0].goods_image,
										goods_spec: res1.list[0].goods_spec ? res1.list[0].goods_spec : '',
										goods_unit_scale: res1.list[0].goods_unit_scale ? res1.list[0].goods_unit_scale : '',
										goods_unit_name: res1.list[0].goods_unit_name ? res1.list[0].goods_unit_name : '',
										pesticide_cert_info : res1.list[0].pesticide_cert_info ? res1.list[0].pesticide_cert_info : ''
									}
									this.goodsObj.goods_list.push(obj)
								}
								this.$nextTick(() =>{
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
									goods_price: res1.list[0].goods_cost_price,
									goods_total_price: 1 * Number(res1.list[0]
										.goods_cost_price),
									goods_image: res1.list[0].goods_image,
									goods_spec: res1.list[0].goods_spec ? res1.list[0].goods_spec : '',
									goods_unit_scale: res1.list[0].goods_unit_scale ? res1.list[0].goods_unit_scale : '',
									goods_unit_name: res1.list[0].goods_unit_name ? res1.list[0].goods_unit_name : '',
									pesticide_cert_info : res1.list[0].pesticide_cert_info ? res1.list[0].pesticide_cert_info : ''
								}
								this.goodsObj.goods_list.push(obj)
								this.$nextTick(() =>{
									uni.hideLoading();
								})
							}
						}
					} else {
						this.isModel = true
						this.$nextTick(() =>{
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
										url: '/pages/goods/addGoods?type=purchase&code=' + encodeURIComponent(code)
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
		    getpurchaseOrderDetail(id){
				if(this.isReturn){
					purchaseReturnOrderDetail({order_id: id}).then(res =>{
						this.goodsObj = res
						this.goodsObj.supplier_id = res.supplier_id
						this.goodsObj.supplier_phone = res.supplier_phone
						this.warehouse_id = res.warehouse_id
						this.value2 = res.supplier_name
						this.fileList3 = []
						if(res.order_image_list.length > 0){
							this.fileList3.push({url: res.order_image_list[0]})
						}
						this.$nextTick(() =>{
							uni.hideLoading();
						})
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}else{
					purchaseOrderDetail({order_id: id}).then(res =>{
						this.goodsObj = res
						this.goodsObj.supplier_id = res.supplier_id
						this.goodsObj.supplier_phone = res.supplier_phone
						this.warehouse_id = res.warehouse_id
						this.value2 = res.supplier_name
						this.fileList3 = []
						if(res.order_image_list.length > 0){
							this.fileList3.push({url: res.order_image_list[0]})
						}
						this.$nextTick(() =>{
							uni.hideLoading();
						})
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
		    },
			getMallHome(){
				mallHomeV3({
					province: "",
					city: "",
					district: "",
					town: "",
					longitude: "",
					latitude: "",
					version: 1,
					purchase: 1
				}).then(res => {
					this.showSwiper = true
					if(res.ad_list.length > 0){
						res.ad_list.forEach(item =>{
							if(item.id === 4){
								this.swiperList = item.data
							}
						})
					}
				}).catch(err => {
					if(err.code == -256){ // 当用户没有商城权限时，隐藏顶部轮播模块
						this.showSwiper = false
						return
					}
					uni.$u.toast(err.msg);
				})
			},
			handleActivity(item){
				this.handleSkip(item.link, item)
			},
			handleSkip(url, data){
				// 判断是否为https://erp.tevv.com.cn
				if(url.indexOf('erp.tevv.com.cn') !== -1){
					let str = this.getString(url, '/#/', '?')
					if(str === 'news'){
						console.log('新闻');
					} else if(str === 'coupon'){
						uni.navigateTo({
							url: "/pages/mall/home/coupon/index"
						})
					} else if(str === 'goods'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/goods/goodsDetail?id=" + id
						})
					} else if(str === 'contact'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/contact/index?id=" + id
						})
					} else if(str === 'shops'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/shop/index?id=" + id
						})
					} else if(str === 'activity'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/activity/index?id=" + id
						})
					} else if(str === 'search'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/search/index?id=" + id
						})
					} else{
						console.log('外链');
					}
				}
			},
			getString(str, start, end) {
			    var parts = str.split(start);
			    if (parts.length === 2) {
			        return parts[1].split(end)[0];
			    }
			    return null;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		padding-bottom: 200rpx;
		width: 100%;
		height: 100vh;
		background-color: #f8f8f8;
		box-sizing: border-box;

		/deep/ .u-cell {
			background-color: #fff !important;
		}

		/deep/ .u-cell__body {
			padding: 25rpx 30rpx;
		}
		.swiper{
			width: 100%;
			height: 350rpx;
			margin-bottom: 15rpx;
			image{
				width: 100%;
				height: 350rpx;
			}
		}
		.btns{
			padding: 20rpx 20rpx 20rpx 30rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			width: 100%;
			font-size: 25rpx;
			background-color: #fff;
			.left{
				display: flex;
				align-items: center;
				image{
					margin-right: 10rpx;
					width: 50rpx;
					height: 50rpx;
				}
			}
		}
        .cell{
        	width: 100%;
        	.item{
        		padding: 20rpx 20rpx 20rpx 30rpx;
        		display: flex;
        		justify-content: space-between;
        		align-items: center;
        		width: 100%;
        		box-sizing: border-box;
        		font-size: 25rpx;
        		background-color: #fff;
        		border-top: 1rpx solid #f8f8f8;
        		.right{
        			display: flex;
        			align-items: center;
        			font-size: 24rpx;
        			text{
        				margin-right: 10rpx;
        			}
        		}
        	}
        }
		.btn {
			display: flex;
			justify-content: space-between;
			align-items: center;
			width: 100%;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;
		
			.item {
				padding: 20rpx 0rpx;
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;
				width: 100%;
				font-size: 26rpx;
				box-sizing: border-box;
		
				.img {
					margin-bottom: 10rpx;
					display: flex;
					justify-content: center;
					align-items: center;
					width: 100rpx;
					height: 100rpx;
					background-color: #2ccfa4;
					border-radius: 50%;
				}
			}
		}

		.goods {
			margin-top: 20rpx;
			padding: 20rpx;
			width: 100%;
			background-color: #fff;
			box-sizing: border-box;

			.details {
				padding: 20rpx;
				padding-bottom: 100rpx;
				box-sizing: border-box;

				.cell {
					padding: 30rpx 0rpx 0rpx 0rpx;
					box-sizing: border-box;

					.title {
						margin-bottom: 20rpx;
						font-size: 26rpx !important;
					}
				}

				.form{
					width: 100%;
					.item{
						padding: 20rpx 0rpx;
						display: flex;
						align-items: center;
						width: 100%;
						font-size: 25rpx;
						border-bottom: 1rpx solid #eaebec;
						.left{
							width: 245rpx;
						}
						.right{
							flex: 1;
							display: flex;
							input{
								width: 100%;
							}
							textarea{
								width: 100%;
								font-size: 24rpx;
							}
						}
					}
				}
			}
		}

		.commit {
			position: fixed;
			left: 50%;
			bottom: 40rpx;
			transform: translate(-50%, 0);
			width: 90%;
			height: 80rpx;
			background-color: #f9b009;
			color: #fff;
			font-size: 26rpx;
			text-align: center;
			line-height: 80rpx;
			border-radius: 10rpx;
			z-index: 999;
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
		/deep/ .u-cell__title-text{
			font-size: 26rpx;
		}
		/deep/ .u-form-item__body__left__content__label{
			font-size: 25rpx;
		}
		/deep/ .uni-input-input{
			font-size: 24rpx;
		}
		/deep/ .u-cell__value{
			font-size: 24rpx;
		}
		/deep/ .uni.scroll-view {
			overscroll-behavior-y: contain !important;
		}
	}
</style>