<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<!-- 自定义导航栏 -->
		<view class="navBarBox">
			<!-- 状态栏占位 -->
			<view class="statusBar" :style="{ paddingTop: statusBarHeight + 'px' }"></view>
			<!-- 真正的导航栏内容 -->
			<view class="navBar">
				<view class="icon" @click="goBack">
					<u-icon name="arrow-left" color="#fff" size="40rpx"></u-icon>
				</view>
				<view style="font-size: 30rpx;">确认订单</view>
			</view>
			<view class="address" @click="handleSelectAddress">
				<view class="address_info" v-if="addData.address">
					<view class="name_phone">
						<text style="margin-right: 20rpx;">{{addData.name}}</text> {{addData.phone}}
					</view>
					<view class="address_detail bc-line-2">
						{{addData.address}}
					</view>
				</view>
				<view v-else class="address_no">
					<u-icon name="map-fill" color="#54C418"></u-icon>
					<text>请添加收货地址</text>
				</view>
				<view class="icon">
					<u-icon name="arrow-right" color="#000"></u-icon>
				</view>
			</view>
		</view>
		<!-- 页面内容 -->
		<view class="content" :style="{'margin-bottom': `${148+safeAreaBottom}rpx`}">
			<view class="goods">
				<view class="merchants" v-if="dataList && dataList.length > 0">
					<text style="margin-left: 14rpx;">{{dataList[0].shop_name}}</text>
				</view>
				<view class="goods_info" v-for="(prod, index) in dataList" :key='prod.cart_id'>
					<bc-image width="70" height="70" :src="prod.goods_image" />
					<view class="goods_detail_info" style="margin-left: 22rpx;">
						<view class="name">
							<text class="self" v-if="prod.goods_owner && prod.goods_owner == 18">自营</text>
							<text class="self1" v-if="prod.label_info && prod.label_info.b == 1">次日达</text>
							{{prod.goods_brand ?( prod.goods_brand + ' - ') : ''}}{{prod.goods_name}}
						</view>
						<view class="unit" style="align-self: baseline">
							<!-- {{prod.spec}} -->
						</view>
						<view class="price bc-p-r-16 bc-box-border">
							<text>¥ {{prod.price}}</text>
							<view>
								x {{prod.qty}}
							</view>
						</view>
						<view class="select" v-if="prod.goods_owner == 18 && prod.needSalesperson" @click="handleSelectSalesperson(index)">
							<input disabled type="text" placeholder-style="color: #fe8512"  placeholder="请选择销售经理" :style="{'pointer-events': 'none', 'border-bottom': prod.sales_manager_tip ? '1rpx solid #fe8512' : 'none'}" v-model="prod.sales_manager_name" />
						</view>
					</view>
				</view>
				<view class="total">
					<text>共{{allNum}}件</text>
					合计:
					<text>¥ {{originalPrice}}</text>
				</view>
				<view class="note" style="align-items: flex-start;" v-if="reductionAmount > 0">
					<view class="left">
						满减优惠
					</view>
					<view class="right">
						<view class="select">
							<view class="tip" style="margin-right: 15rpx;">
								- ¥{{reductionAmount}}
							</view>
						</view>
					</view>
				</view>
				<view class="note" style="align-items: flex-start;" v-if="isCoupon == '1'">
					<view class="left">
						优&ensp;惠&ensp;券:
					</view>
					<view class="right">
						<view class="select" @click="handleSelectCoupon">
							<view class="tip" v-if="couponPrice">
								{{couponPrice}}<u-icon name="arrow-right" color="#fa5b07" size="30rpx"></u-icon>
							</view>
							<view class="tip" v-else>
								{{couponTip}}<u-icon name="arrow-right" color="#fa5b07" size="30rpx"></u-icon>
							</view>
						</view>
						<view class="superposition" v-if="params.user_coupon_id && activityDict.discount_amount <= 0">
							<view class="tip" v-if="params.user_coupon_id2 && superpositionCouponPrice" @click="handleSuperposition">
								<view class="icon">
									<image src="/static/icons/junior2.png" mode=""></image>
								</view>
								叠加使用 {{superpositionCouponPrice}}<u-icon name="arrow-right" color="#fa5b07" size="30rpx"></u-icon>
							</view>
							<view class="tip" v-if="!params.user_coupon_id2 && superpositionList" @click="handleSuperposition">
								<view class="icon">
									<image src="/static/icons/junior2.png" mode=""></image>
								</view>
								有叠加优惠券待使用<u-icon name="arrow-right" color="#fa5b07" size="30rpx"></u-icon>
							</view>
						</view>
					</view>
				</view>
				<view class="note" style="align-items: flex-start;" v-if="isCradAmount == '1' && activityDict.discount_amount > 0">
					<view class="left">
						冬储抵扣:
					</view>
					<view class="right">
						<view class="select">
							<view class="card">
								<view class="card_other" v-show="show1">
									<view class="card_other_title">
										冬储抵扣券余额：
									</view>
									<view class="card_other_text">
										{{activityDict.coupon_amount}}元
									</view>
								</view>
								<view class="card_other">
									<view class="card_other_title">
										本次消费抵用：
									</view>
									<view class="card_other_text">
										-{{activityDict.discount_amount}}元
									</view>
								</view>
							</view>
							<view style="padding: 5rpx 0rpx 0rpx 10rpx;" @click="show1 = !show1">
								<u-icon name="error-circle" color="#888" size="40rpx"></u-icon>
							</view>
						</view>
					</view>
				</view>
				<view class="note" style="align-items: flex-start;" v-if="isCrad == '1'">
					<view class="left">
						储&ensp;值&ensp;卡:
					</view>
					<view class="right">
						<view class="select" v-if="cardData.id" @click="handleSelectCard">
							<view class="card">
								<view class="" v-show="show2">
									<view class="card_other bc-line-1" style="border: 1rpx solid #f0f0f0;">
										{{cardData.value_card_name}}
									</view>
									<view class="card_other">
										<view class="card_other_title">
											余额：
										</view>
										<view class="card_other_text" style="white-space: nowrap;margin-left: 20rpx;">
											{{perCardData.value_card_available_amount}}元
										</view>
									</view>
									<view class="card_other" style="padding: 0rpx 30rpx;font-size: 26rpx;color: #333;">
										<view class="card_other_title">
											- 本金抵用：
										</view>
										<view class="card_other_text" style="white-space: nowrap;margin-left: 20rpx;">
											{{perCardData.value_card_used_principal}}元
										</view>
									</view>
									<view class="card_other" style="padding: 0rpx 30rpx;font-size: 26rpx;color: #333;">
										<view class="card_other_title">
											- 优惠抵用：
										</view>
										<view class="card_other_text" style="white-space: nowrap;margin-left: 20rpx;">
											{{perCardData.value_card_used_bonus}}元
										</view>
									</view>
								</view>
								<view class="card_other">
									<view class="card_other_title">
										本次消费抵用：
									</view>
									<view class="card_other_text">
										-{{perCardData.value_card_order_discount_amount}}元
									</view>
								</view>
							</view>
							<view style="padding: 10rpx 0rpx 0rpx 10rpx;" @click.stop="show2 = !show2">
								<u-icon name="error-circle" color="#888" size="40rpx"></u-icon>
							</view>
						</view>
						<view class="select" v-else @click="handleSelectCard">
							<view class="tip">
								{{cardList.length > 0 ? `${cardList.length}张储值卡可用` : '暂无储值卡可用'}}<u-icon name="arrow-right" color="#fa5b07" size="30rpx"></u-icon>
							</view>
						</view>
					</view>
				</view>
				<view class="note">
					<view class="left">
						配送方式:
					</view>
					<view class="right">
						<view class="check" v-for="(item,index) in delivery_info" :key="item.delivery_type">
							<view class="left" @click="handleCheck(index)">
								<u-icon v-if="Index === index" name="checkmark-circle-fill" color="#6cd12d" size="43rpx"></u-icon>
								<u-icon v-else name="checkmark-circle-fill" color="#c9cacd" size="43rpx"></u-icon>
								{{ item.delivery_type_info }}
							</view>
						</view>
					</view>
				</view>
				<view class="note">
					<view class="left">
						支付方式:
					</view>
					<view class="right">
						<view class="check" v-for="(item,index) in payType" :key="index">
							<view class="left" @click="handleCheck1(item, index)">
								<u-icon v-if="Index1 === index" name="checkmark-circle-fill" color="#6cd12d" size="43rpx"></u-icon>
								<u-icon v-else name="checkmark-circle-fill" color="#c9cacd" size="43rpx"></u-icon>
								{{ item.name }}
							</view>
						</view>
					</view>
				</view>
				<view class="note">
					订单备注：<textarea style="font-size: 28rpx;" confirmType="done" :autoHeight="true" border="none" v-model="params.note" placeholder="请输入订单备注"></textarea>
				</view>
			</view>
		</view>
		<!-- 结算 -->
		<view class="settlement" :style="{'padding-bottom':safeAreaBottom + 'rpx'}">
			<view class="goods_info">
				<view class="number">
					共 {{allNum}} 件
				</view>
				<view class="price">
					<text>应付：</text>￥ {{price}}
				</view>
			</view>
			<view class="btn" @click="confirmOrder" :style="{backgroundColor: (isActive && isActive1) ? '#fe8512' : '#a3a3a3'}">
				确认下单
			</view>
		</view>
		
		<bc-pay :showPayType.sync="showPayType" :orderPrice="price" :orderNo="orderNo" :orderId="orderId" @paySuccess="paySuccess" @payCancel="payCancel"></bc-pay>
		<bc-picker  cancelText="取消" keyName="name"
			@cancel="showSalesperson = false" @confirm="handleConfirm" :show="showSalesperson" :columns="salespersonList"
			@close="showSalesperson = false"></bc-picker>
	</view>
</template>

<script>
	import {
		mallOrderCreate,
		userCompanyDeliverAddressList,
		mallPreOrder,
		mallUserValueCardList,
		mallCouponListByCompany,
		mallCouponListBestByCompany,
		dotLogListCreate,
		companySettleList,
		userCompanyDeliverAddressJudge,
		salesGoodsManagerList
	} from '@/api/mall.js'
	import {
		employeeListV2
	} from '@/api/company.js'

	export default {
		data() {
			return {
				// 状态栏高度
				statusBarHeight: 0,
				// 导航栏高度
				navBarHeight: 82 + 11,
				dataList: [],
				sellerInfo: {},
				typeNum: 0,
				allNum: 0,
				price: 0,
				originalPrice: 0,
				params: {
					cart_list: [],
					goods_list: [],
					activity_id: '',
					user_coupon_id: '',
					user_coupon_id2: '',
					user_value_card_id: '',
					delivery_type: 4,
					address_id: '',
					pay_type: 1,
					note: "",
					discount_goods: 0,
					coupon_amount_id: 0,
					payment_method: 1
				},
				addData: {
					address: '',
					name: '',
					phone: ''
				},
				characterristic: {},
				order_code: '',
				delivery_info: [
					// {delivery_type_info: '快递', delivery_type: 1},
					// {delivery_type_info: '自提', delivery_type: 2},
					// {delivery_type_info: '无需配送', delivery_type: 3},
					{delivery_type_info: '经销配送', delivery_type: 4},
				],
				Index: 0,
				Index1: 0,
				type: '',
				payType:[],
				couponPrice: '',
				showPayType: false,
				orderData: {},
				couponTip: '暂无优惠券可用',
				usableCoupon: [], // 可用优惠券
				usableParams: {},
				isActive: false,
				isActive1: false,
				cardList: [],
				cardData: {},
				perCardData: {},
				superpositionList: '',
				superpositionCouponPrice: '',
				activityDict: {
					coupon_amount: 0,
					discount_amount: 0
				},
				reductionAmount: 0,
				show1: false,
				show2: true,
				enterTime: '',
 				outTime: '',
 				stayTime: '',
 				dotId: '',
				isCoupon: '1',
				isCradAmount: '1',
				isCrad: '1',
				isDiscount: 0 ,// 0为非折扣商品，1为折扣商品，折扣商品不能使用优惠券及冬储金
 				newPayType: '0', // 0通联 1网商
				isCouponBack: false,
				orderNo: '',
				orderId: '',
				addressData: {},
				showSalesperson: false,
				salespersonList: [],
				salespersonIndex: ''
			};
		},
		//第一次加载时调用
		created() {
			//获取手机状态栏高度
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
		},
		onLoad(e) {
			if(e.type === 'cart'){
				this.type = 'cart'
			}else{
				this.type = 'detail'
			}
			this.isDiscount = e.isDiscount ? Number(e.isDiscount) : 0
			this.isCoupon = e.isCoupon ? Number(e.isCoupon) : '1'
			this.isCradAmount = e.isCradAmount ? Number(e.isCradAmount) : '1'
			this.isCrad = e.isCrad ? Number(e.isCrad) : '1'
			
			// 用于判断是否不是pda机子用户或者没认证通过的用户，不能使用优惠券储值卡等
			if(!this.isPDA && uni.getStorageSync('reviewStatus') !== 2){ 
				this.isCoupon = '-1'
				this.isCradAmount = '-1'
				this.isCrad = '-1'
			}
			this.params.discount_goods = this.isDiscount
			this.getPayType()
			this.getAddressList()
			this.handleGetSalesperson()
			this.getDataList()
			this.handleCreatedLog(1)
		},
		onShow(){
 			this.enterTime = new Date();
			if(this.isCouponBack){
				this.handleCoupon()
				this.isCouponBack = false
			}
 		},
 		onHide(){
 			this.outTime = new Date();
 			this.stayTime = this.outTime.getTime() - this.enterTime.getTime();
 			this.handleCreatedLog((this.stayTime/1000).toFixed(2))
 		},
 		onUnload() {
 			this.outTime = new Date();
 			this.stayTime = this.outTime.getTime() - this.enterTime.getTime();
 			this.handleCreatedLog((this.stayTime/1000).toFixed(2))
 		},
		methods: {
			handleSelectSalesperson(i){
				if(this.salespersonList.length <= 0){
					this.handleGetSalesperson()
				}
				this.salespersonIndex = i
				this.showSalesperson = true
			},
			handleConfirm(e){
				this.dataList[this.salespersonIndex].sales_manager_id = e.user_id
				this.dataList[this.salespersonIndex].sales_manager_name = e.name
				this.dataList[this.salespersonIndex].sales_manager_tip = false
				this.showSalesperson = false
			},
			paySuccess(){
				setTimeout(() =>{
					uni.redirectTo({
						url: '/pages/mall/order/orderDetail?order_id=' + this.orderId
					})
				},300)
  			},
  			payCancel(){
				uni.redirectTo({
					url: '/pages/mall/order/orderDetail?order_id=' + this.orderId
				})
  			},
			sendRechargeSuccess(){ // 充值成功刷新
			    uni.showLoading({
			    	title: '充值成功请等待',
					mask: true
			    });
			    setTimeout(() =>{
					uni.hideLoading()
					this.handleCoupon()
				},2000)
			},
			selectCard(data){
				this.cardData = data
				this.handlePre()
			},
			selectCoupon(res){
				if(res.close){
					this.params.user_coupon_id = ''
					this.params.user_coupon_id2 = ''
					this.couponPrice = ''
					this.superpositionCouponPrice = ''
				}else{
					if(this.params.user_coupon_id != res.id){
						this.params.user_coupon_id = res.id
						this.params.user_coupon_id2 = ''
						this.superpositionCouponPrice = ''
						this.getSuperpositionCouponList()
					}
				}
				this.handlePre()
			},
			selectSuperpositionCoupon(res){
				if(res.close){
					this.params.user_coupon_id2 = ''
					this.superpositionCouponPrice = ''
				}else{
					this.params.user_coupon_id2 = res.id
				}
				this.handlePre()
			},
			selectAddress(res){
				this.addressData = res
				this.addData.address = res.province + res.city + res.district + res.town + res.address
				this.addData.name = res.name
				this.addData.phone = res.phone
				this.params.address_id = res.id
			},
			handleSelectAddress() {
				uni.navigateTo({
					url: "/pages/mall/my/address/index?select=" + (this.params.address_id ? this.params.address_id : '-')
				})
			},
			handleSelectCoupon(){
				if(this.couponTip === '暂无优惠券可用') {
					uni.navigateTo({
						url: "/pages/mall/home/coupon/index"
					})
					this.isCouponBack = true
					return
				}
				let newArr = this.dataList.map(item => item.goods_id)
				uni.navigateTo({
					url: `/pages/mall/my/coupon/index?price=${this.originalPrice}&select=` + (this.params.user_coupon_id ? this.params.user_coupon_id : '-') + '&goodsId=' + encodeURIComponent(JSON.stringify(newArr))
				})
			},
			handleSelectCard(){
				if(this.cardList.length <= 0 && this.dataList[0].card_id){
					// 后端要求前端写死不让充值,活动没过期但是不能充值可以购买商品
					uni.showModal({
						title: '温馨提示',
						content: '对不起, 您不符合条件!',
						confirmText: '确定',
						showCancel: false,
						success: res => {}
					})
					// uni.showModal({
					// 	title: '温馨提示',
					// 	content: '充值拿返利，下单更优惠！',
					// 	cancelText: '再想想',
					// 	confirmText: '去充值',
					// 	success: res => {
					// 		if (res.confirm) {
					// 			uni.navigateTo({
					// 				url: "/pages/mall/order/recharge?type=commitOrder&card_id=" + this.dataList[0].card_id
					// 			})
					// 		}
					// 	}
					// })
					return
				}
				uni.navigateTo({
					url: `/pages/mall/my/money/index?card_id=${this.dataList[0].card_id}&id=` + (this.cardData.id ? this.cardData.id : '-')
				})
			},
			getDataList() {
				let data = JSON.parse(uni.getStorageSync('pro_list'))
				salesGoodsManagerList({
                    goods_list: data,
                    seller_company: data[0].goods_owner
                }).then(res => {
					this.dataList = res
					if(this.dataList[0].goods_owner != 18){
						this.isCoupon = '-1'
						this.isCradAmount = '-1'
						this.isCrad = '-1'
					}
					console.log('优惠',this.isCoupon, '冬储金',this.isCradAmount, '储值卡', this.isCrad);
					this.dataList.forEach(item => {
						this.allNum = this.allNum + item.qty
						if(item.price === "询价"){
							this.price = "询价"
							this.originalPrice = "询价"
						}else{
							this.price = Number((Number(this.price) || 0) + (Number(item.totalPrice) || 0)).toFixed(2)
							this.originalPrice = Number((Number(this.originalPrice) || 0) + (Number(item.totalPrice) || 0)).toFixed(2)
						}
					})
					this.handleCoupon()
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			handleCheck(index){
				this.Index = index
			},
			handleCheck1(item, index){
				this.Index1 = index
				this.params.payment_method = item.id
			},
			async confirmOrder() {
				if (!this.params.address_id) {
					return this.$toast('请选择收货地址')
				}
				// 判断是否需要重新填写地址
				try {
					let res = await userCompanyDeliverAddressJudge({address_id: this.params.address_id})
					if(res === -1){
						uni.showModal({
							title: '温馨提示',
							content: '请补充收货地址‘镇/街道’信息，否则无法下单',
							confirmText: '去补充',
							showCancel: false,
							success: res => {
								if (res.confirm) {
									uni.navigateTo({
										url: "/pages/mall/my/address/addAddress?type=commitAdd&data=" + encodeURIComponent(JSON.stringify(this.addressData))
									})
								}
							}
						})
						return
					}
				} catch (err) {
					this.$toast(err.msg)
					return
				}
				// 判断商品是否有需要选择销售经理的，并且是公司id为18的才需要选择
				// let obj = this.validateGoodsData(this.dataList)
				// if(!obj.valid){
				// 	this.dataList[obj.index].sales_manager_tip = true
				// 	uni.$u.toast(obj.error);
				// 	return
				// }
				// 不是pda并且没有认证限制下单
				let reviewStatus = uni.getStorageSync('reviewStatus')
				if(!this.isPDA && reviewStatus != 2){
					uni.showModal({
						title: reviewStatus == 0 ? '认证提示' : reviewStatus == 1 ? '认证中' : '认证失败',
						content: '平台活动仅对认证用户展示，认证后即可查看全部商品并参与活动',
						cancelText: '取消',
						confirmText: reviewStatus == 0 ? '前往认证' : reviewStatus == 1 ? '查看认证' : '重新认证',
						success: data => {
							if (data.confirm) {
								uni.navigateTo({
									url: `/pages/my/merchantCertification`
								})
							}else{
								uni.$u.toast("可前往 '我的' 页面找到 '商户认证' 进行认证");
							}
						}
					})
					return
				}
				// 冬储没有充卡不能下单
				if(this.cardList.length <= 0 && this.dataList[0].card_id){
					uni.showModal({
						title: '温馨提示',
						content: '对不起, 您不符合条件!',
						confirmText: '确定',
						showCancel: false,
						success: res => {}
					})
					// uni.showModal({
					// 	title: '温馨提示',
					// 	content: '充值拿返利，下单更优惠！',
					// 	cancelText: '再想想',
					// 	confirmText: '去充值',
					// 	success: res => {
					// 		if (res.confirm) {
					// 			uni.navigateTo({
					// 				url: "/pages/mall/order/recharge?type=commitOrder&card_id=" + this.dataList[0].card_id
					// 			})
					// 		}
					// 	}
					// })
					return
				}
				if(!this.isActive || !this.isActive1){
					return
				}
				if(this.couponTip !== '暂无优惠券可用' && this.params.user_coupon_id === ''){
					uni.showModal({
						title: '提示',
						content: '有优惠券未使用，是否使用？',
						confirmText: '去使用',
						cancelText: '不使用',
						success: res => {
							if (res.confirm) {
								this.handleSelectCoupon()
							}else{
								this.params.user_coupon_id = ''
								// 如果是货到付款提示客户
								if(this.params.payment_method == 2){
									this.handlePayTip()
								}else{
									this.placeAnOrder()
								}
							}
						}
					})
					return
				}
				if(this.params.user_coupon_id && this.activityDict.discount_amount <= 0 && this.superpositionList && this.params.user_coupon_id2 === ''){
					uni.showModal({
						title: '提示',
						content: '有叠加优惠券未使用，是否使用？',
						confirmText: '去使用',
						cancelText: '不使用',
						success: res => {
							if (res.confirm) {
								this.handleSuperposition()
							}else{
								this.params.user_coupon_id2 = ''
								// 如果是货到付款提示客户
								if(this.params.payment_method == 2){
									this.handlePayTip()
								}else{
									this.placeAnOrder()
								}
							}
						}
					})
					return
				}
				if(this.cardList.length > 0 && !this.cardData.id){
					uni.showModal({
						title: '提示',
						content: '有储值卡未使用，是否使用？',
						confirmText: '去使用',
						cancelText: '不使用',
						success: res => {
							if (res.confirm) {
								this.handleSelectCard()
							}else{
								this.params.user_value_card_id = ''
								// 如果是货到付款提示客户
								if(this.params.payment_method == 2){
									this.handlePayTip()
								}else{
									this.placeAnOrder()
								}
							}
						}
					})
					return
				}
				
				// 如果是货到付款提示客户
				if(this.params.payment_method == 2){
					this.handlePayTip()
				}else{
					uni.showModal({
						title: '提示',
						content: '您确认要下单吗',
						success: res => {
							if (res.confirm) {
								this.placeAnOrder()
							}
						}
					})
				}
			},
			validateGoodsData(goodsList) {
			    for (let i = 0; i < goodsList.length; i++) {
			        const item = goodsList[i];
			        if (item.goods_owner == 18 && item.needSalesperson && (!item.sales_manager_id || item.sales_manager_id == 0)) {
			            return { valid: false, error: `请选择商品销售经理`, index: i };
			        }
			    }
			    return { valid: true };
			},
			handlePayTip(){
				uni.showModal({
					title: '请注意!',
					content: '选择货到付款的用户, 在收到货物后请及时付款, 如出现退货退款等情况, 烦请支付完成后再进行退款操作',
					success: res => {
						if (res.confirm) {
							this.placeAnOrder()
						}
					}
				})
			},
			placeAnOrder(){
				this.params.delivery_type = this.delivery_info[this.Index].delivery_type
				this.params.user_value_card_id = this.cardData.id ? this.cardData.id : ''
				
				uni.showLoading({
					title: '下单中',
					mask: true
				})
				if(this.type === 'cart'){
					this.params.cart_list = this.dataList.map(item =>{
						return{
							id: item.cart_id,
							source: item.source,
							sales_manager_id: item.sales_manager_id
						}
					})
					delete this.params.goods_list
					mallOrderCreate(this.params).then(res => {
						this.$toast('下单成功')
						var pages = getCurrentPages();
						var prevPage = pages[pages.length - 2];
						if(prevPage && prevPage.$vm && prevPage.$vm.sendCartUpdate){
							prevPage.$vm.sendCartUpdate();
						}
						this.orderData = res
						this.orderNo = this.orderData.order_list[0].order_no
						this.orderId = this.orderData.order_list[0].order_id
						// 判断是否为货到付款,直接跳转订单详情页
						if(this.params.payment_method == 2){
							this.handleNoPay()
							return
						}
						
						this.showPayType = true
					}).catch(err => {
						this.$toast(err.msg)
					}).finally(() =>{
						uni.hideLoading()
					})
				}else{
					let newArr = this.dataList.map(item => {
						return {
							goods_count: item.qty,
							goods_id: item.goods_id,
						    source: item.source,
							day_id: item.day_id,
							sales_manager_id: item.sales_manager_id
						}
					})
					this.params.goods_list = newArr
					delete this.params.cart_list
					mallOrderCreate(this.params).then(res => {
						this.$toast('下单成功')
						this.orderData = res
						this.orderNo = this.orderData.order_list[0].order_no
						this.orderId = this.orderData.order_list[0].order_id
						// 判断是否为货到付款,直接跳转订单详情页
						if(this.params.payment_method == 2){
							this.handleNoPay()
							return
						}
						
						this.showPayType = true
					}).catch(err => {
						this.$toast(err.msg)
					}).finally(() =>{
						uni.hideLoading()
					})
				}
			},
			handleNoPay(){
				uni.redirectTo({
					url: '/pages/mall/order/orderDetail?order_id=' + this.orderData.order_list[0].order_id
				})
			},
			copyText(text) {
				this.$copyText(text).then(res => {
					uni.$u.toast("复制成功")
				})
			},
			goBack() {
				this.$toBack()
			},
			getAddressList() {
				userCompanyDeliverAddressList({
					desc: "123",
					order_by: "priority",
					page: 1,
					size: 1000,
					status: 1,
					keyword: ""
				}).then(res => {
					if(res.list && res.list.length > 0){
						let data = res.list[0]
						this.addressData = data
						this.addData.address = data.province + data.city + data.district + data.town + data.address
						this.addData.name = data.name
						this.addData.phone = data.phone
						this.params.address_id = data.id
					}
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			getPayType(){
				companySettleList({
					company_id: JSON.parse(uni.getStorageSync('pro_list'))[0].goods_owner
				}).then(res => {
					if(res && res.length > 0){
						this.payType = res
						this.params.payment_method = this.payType[0].id
					}
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
		    // 预下单
			handlePre(str){
				let newArr1
				let newArr2
				if(this.type === 'cart'){
					newArr1 = this.dataList.map(item => {
						return{
							id: item.cart_id,
							source: item.source
						}
					})
				}else{
					newArr2 = this.dataList.map(item => {
						return {
							goods_count: item.qty,
							goods_id: item.goods_id,
						    source: item.source,
							day_id: item.day_id
						}
					})
				}
				
				let obj ={
					cart_list: newArr1,
					goods_list: newArr2,
					activity_id: this.params.activity_id,
					user_coupon_id: this.params.user_coupon_id,
					user_coupon_id2: this.params.user_coupon_id2,
					delivery_type: this.params.delivery_type,
					address_id: this.params.address_id,
					user_value_card_id: this.cardData.id ? this.cardData.id : '',
					discount_goods: this.isDiscount
				}
				this.usableParams = obj
				mallPreOrder(obj).then(res => {
					this.price = res.total_price
					this.params.coupon_amount_id = res.coupon_amount_id
					if(this.params.user_coupon_id){
						this.couponPrice = '- ¥' + res.coupon_shop_discount_price1
					}else{
						this.couponPrice = ''
					}
					if(this.params.user_coupon_id2){
						this.superpositionCouponPrice = '- ¥' + res.coupon_shop_discount_price2
					}else{
						this.superpositionCouponPrice = ''
					}
					
					// 用于展示储值卡抵扣
					this.perCardData = res.value_card
					// 用于展示冬储金抵扣
					if(this.isCradAmount == '1'){
						this.activityDict.coupon_amount = Number(res.coupon_amount_obj_coupon_amount)
						this.activityDict.discount_amount = Number(res.coupon_amount_obj_discount)
					}
					// 用于展示满减优惠
					this.reductionAmount = Number(res.full_reduction_amount)
				}).catch(err => {
					this.$toast(err.msg)
					// 用券失败后，将价格恢复原价，并且去掉选中的优惠券
					this.params.user_coupon_id = ''
					this.params.user_coupon_id2 = ''
					this.couponPrice = ''
					this.superpositionCouponPrice = ''
					this.price = this.originalPrice
				}).finally(() =>{
					if(str){ // 初始化时调用
						uni.hideLoading()
						this.isActive = true
						this.isActive1 = true
						this.$toast('已为你选择最优优惠')
					}
				})
			},
			handleCoupon(){
				uni.showLoading({
					title: '加载中'
				});
				let newArr = this.dataList.map(item => {
					return {
						goods_id: item.goods_id,
						goods_count: item.qty,
						original_price: Number(item.price),
						source: item.source,
						day_id: item.day_id ? item.day_id : ''
					}
				})
				
				let p1 = new Promise((resolve, reject) => {
					if(this.isCoupon != '1'){
						resolve('请求成功')
					}else{
						mallCouponListBestByCompany({
							goods_list: newArr,
 					        platform: 1
					    }).then(res => {
							resolve('请求成功')
							if(res.first_coupon && res.first_coupon.id){
								this.params.user_coupon_id = res.first_coupon.id
								this.couponTip = '有优惠券待使用'
							}
							if(res.second_coupon && res.second_coupon.id){
								this.params.user_coupon_id2 = res.second_coupon.id
							}
						}).catch(err => {
							reject(err.msg)
						})
					}
				})
				let p2 = new Promise((resolve, reject) => {
					if(this.isCrad != '1'){
						resolve('请求成功')
					}else{
						mallUserValueCardList({
							desc: "yes",
							order_by: "id",
							page: 1,
							size: 10000,
							keyword: "",
							status: 1,
							card_id: this.dataList[0].card_id,
							card_type: this.dataList[0].card_id ? 2 : 1,
 					        platform: 1
						}).then(res => {
							resolve('请求成功')
							if(res.list.length > 0){
								this.cardList = res.list
								this.cardData = this.cardList[0]
							}else{
								// 如果没有储值卡，判断this.dataList[0].card_id指定使用储值卡是否存在，有就得提示客户充值，跳转充值页面
								if(this.dataList[0].card_id){
									uni.showModal({
										title: '温馨提示',
										content: '对不起, 您不符合条件!',
										confirmText: '确定',
										showCancel: false,
										success: res => {}
									})
									// uni.showModal({
									// 	title: '温馨提示',
									// 	content: '充值拿返利，下单更优惠！',
									// 	cancelText: '再想想',
									// 	confirmText: '去充值',
									// 	success: res => {
									// 		if (res.confirm) {
									// 			uni.navigateTo({
									// 				url: "/pages/mall/order/recharge?type=commitOrder&card_id=" + this.dataList[0].card_id
									// 			})
									// 		}
									// 	}
									// })
								}
							}
						}).catch(err => {
							reject(err.msg)
						})
					}
				})
				Promise.allSettled([p1, p2]).then((result) => {
					result.forEach((result, index) => {
						if (result.status === 'fulfilled') {
							console.log(`请求 ${index + 1} 成功:`, result.value);
						} else if (result.status === 'rejected') {
							console.log(`请求 ${index + 1} 失败:`, result.reason);
							// 如果需要，可以在这里对失败进行特定处理，比如弹出 toast
							uni.$u.toast(result.reason);
						}
					});
					this.handlePre('once')
					this.getSuperpositionCouponList()
				})
			},
			getSuperpositionCouponList(){
				if(!this.params.user_coupon_id) return // 第一张券不存在时，ruturn
				let newArr = this.dataList.map(item => {
					return {
						goods_id: item.goods_id,
						goods_count: item.qty,
						original_price: Number(item.price)
					}
				})
				mallCouponListByCompany({
		    		desc: "yes",
		    		order_by: "id",
		    		page: 1,
		    		size: 10,
		    		goods_id_list: this.dataList.map(item => item.goods_id),
					goods_list: newArr,
		    		coupon_id: this.params.user_coupon_id,
					is_all: 1,
 					platform: 1
		    	}).then(res => {
					if(res > 0){
						this.superpositionList = res
					}else{
						this.superpositionList = ''
					}
		    	}).catch(err => {
		    		uni.$u.toast(err.msg);
		    	})
			},
			handleSuperposition(){
				uni.navigateTo({
					url: `/pages/mall/my/coupon/superpositionCoupon?couponId=${this.params.user_coupon_id2}&id=` + this.params.user_coupon_id
				})
			},
			handleCreatedLog(time){
				let goodsIdList = this.dataList.map(item => item.goods_id)
				let goodsNameList = this.dataList.map(item => item.goods_name).join('、') + '商品下单'
 				dotLogListCreate({
 					dot_id: this.dotId,
 					order_id: this.orderData.order_list ? this.orderData.order_list[0].order_id : '',
 					goods_id: goodsIdList,
 					dot_type: 1,
 					path: this.$mp.page.route,
 					context: goodsNameList,
 					hold_time: Number(time)
 				}).then(res => {
 					this.dotId = res.dot_id
 				})
 			},
			handleGetSalesperson(){
				employeeListV2({
					company_id: 18,
					status: 1,
					desc: "123",
					order_by: "id",
					role_template: 5,
					page: 1,
					size: 1000,
					keyword: "",
				}).then(res => {
					this.salespersonList = res.list
					this.salespersonList.pop()
				}).catch(err => {
					this.$toast(err.msg)
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100vh;
		background-color: #f3f4f6;
		overflow-y: scroll;
		font-size: 24rpx;

		.navBarBox {
			position: fixed;
			top: 0rpx;
			left: 0rpx;
			width: 750rpx;
			height: 268rpx;
			background: linear-gradient(to right, #6cd12d, #66ce27, #4dc00f);
			z-index: 9;

			.navBar {
				padding: 20rpx 30rpx;
				padding-bottom: 8rpx;
				display: flex;
				flex-direction: row;
				justify-content: flex-start;
				align-items: center;
				color: #fff;

				.icon {
					margin-right: 16rpx;
				}
			}

			.address {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 26rpx 15rpx 16rpx 30rpx;
				position: absolute;
				left: 50%;
				top: 105%;
				transform: translate(-50%, -50%);
				width: 718rpx;
				height: 180rpx;
				background: #fff;
				border-radius: 16rpx;
				box-sizing: border-box;
				z-index: 9;

				.address_info {
					display: flex;
					flex-direction: column;
					justify-content: center;

					.name_phone {
						margin-bottom: 10rpx;
						font-size: 24rpx;
						font-family: PingFang SC, PingFang SC-Medium;
						font-weight: 500;
						text-align: LEFT;
						color: #202122;
					}

					.address_detail {
						font-size: 24rpx;
						font-family: PingFang SC, PingFang SC-Medium;
						font-weight: 500;
						text-align: LEFT;
						color: #808388;
					}
				}

				.icon {}

				.address_no {
					display: flex;

					text {
						margin-left: 14rpx;
						font-size: 24rpx;
						font-family: PingFang SC, PingFang SC-Medium;
						font-weight: 500;
						text-align: LEFT;
						color: #202122;
					}
				}
			}
		}

		.content {
			margin-top: 385rpx;
			width: 750rpx;

			.goods {
				display: flex;
				flex-direction: column;
				justify-content: space-between;
				padding: 20rpx 31rpx 40rpx 33rpx;
				width: 750rpx;
				// height: 320rpx;
				background: #ffffff;
				box-sizing: border-box;

				.merchants {
					display: flex;
					align-items: center;
					height: 40rpx;
					font-size: 24rpx;
					font-family: PingFang SC, PingFang SC-Medium;
					font-weight: 500;
					text-align: CENTER;
					color: #202122;

					image {
						width: 33rpx;
						height: 33rpx;
					}
				}

				.goods_info {
					margin-top: 16rpx;
					padding: 20rpx 16rpx 27rpx 18rpx;
					width: 100%;
					display: flex;
					box-sizing: border-box;
					background: #f7f8fa;
					border-radius: 8rpx;

					.goods_detail_info {
						display: flex;
						flex-direction: column;
						justify-content: space-between;

						.name {
							width: 494rpx;
							font-size: 24rpx;
							font-family: PingFang SC, PingFang SC-Medium;
							font-weight: 500;
							text-align: LEFT;
							color: #202122;
							display: -webkit-box;
							-webkit-box-orient: vertical;
							-webkit-line-clamp: 2; // 此行用于控制从多少行开始，溢出时用省略号替换
							overflow: hidden;
							word-break: break-all;
							
							.self{
								padding: 0rpx 10rpx;
								color: #fff;
								font-size: 18rpx;
								margin-right: 10rpx;
								background-color: #ff5301;
								border-radius: 10rpx;
							}
							.self1{
								padding: 0rpx 10rpx;
								color: #fff;
								font-size: 18rpx;
								margin-right: 10rpx;
								background-color: #4ebf78;
								border-radius: 10rpx;
							}
						}

						.unit {
							display: inline-block;
							padding: 0rpx 8rpx;
							background: #f1f1f1;
							border-radius: 4rpx;
							font-size: 24rpx;
							font-family: PingFang SC, PingFang SC-Medium;
							font-weight: 500;
							text-align: center;
							line-height: 40rpx;
							color: #808388;
							box-sizing: border-box;
						}

						.price {
							display: flex;
							justify-content: space-between;
							font-size: 24rpx;
							font-weight: 400;
							text-align: LEFT;

							text {
								color: #fa5b07;
							}

						}
						
						.select{
							margin-top: 5rpx;
							width: 80%;
							input{
								padding: 8rpx 20rpx;
								background-color: #fff;
								font-size: 24rpx;
								text-align: center;
							}
						}
					}
				}

				.total {
					margin-top: 30rpx;
					text-align: right;
					font-size: 24rpx;
					font-family: PingFang SC, PingFang SC-Medium;
					font-weight: 500;
					color: #202122;

					text:nth-child(1) {
						margin-right: 30rpx;
						font-size: 24rpx;
						font-weight: 500;
						text-align: LEFT;
						color: #808388;
					}

					text:nth-child(2) {
						margin-left: 5rpx;
						font-size: 24rpx;
						font-weight: normal;
						text-align: LEFT;
						color: #fa5b07;
					}
				}
				.note{
					margin-top: 20rpx;
					padding: 20rpx 0rpx 0rpx;
					box-sizing: border-box;
					display: flex;
					align-items: center;
					font-size: 24rpx;
					textarea{
						flex: 1;
						font-size: 24rpx;
					}
					.right {
						flex: 1;
						display: flex;
						flex-wrap: wrap;
						.check{
							margin-left: 20rpx;
							.left{
								display: flex;
							}
						}
						.select{
							display: flex;
							justify-content: flex-end;
							width: 100%;
							font-size: 24rpx;
							color: #fa5b07;
							.tip{
								display: flex;
								align-items: center;
							}
							.card{
								padding-left: 20rpx;
								width: 100%;
								.card_name{
									display: flex;
									align-items: center;
									justify-content: flex-end;
								}
								.card_other{
									padding: 5rpx 20rpx;
									display: flex;
									align-items: center;
									justify-content: space-between;
									background-color: #f7f8fa;
									.card_other_title{
										color: #333;
									}
									.card_other_text{
										margin-left: 10rpx;
										text-align: right;
										flex: 1;
									}
								}
							}
						}
						.superposition{
							display: flex;
							align-items: center;
							justify-content: flex-end;
							width: 100%;
							
							.tip{
								padding: 10rpx 0rpx;
								display: flex;
								align-items: center;
								font-size: 24rpx;
								color: #fa5b07;
								.icon{
									width: 40rpx;
									height: 40rpx;
									image{
										width: 40rpx;
										height: 40rpx;
									}
								}
							}
						}
					}
				}
			}
		}

		.settlement {
			padding: 0rpx 32rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			position: fixed;
			left: 0;
			bottom: 0;
			height: 124rpx;
			width: 750rpx;
			background: #ffffff;
			box-sizing: border-box;
			border-top: 1rpx solid #f3f4f6;

			.goods_info {
				.number {
					font-size: 24rpx;
					font-family: PingFang SC, PingFang SC-Medium;
					font-weight: 500;
					text-align: LEFT;
					color: #808388;
				}

				.price {
					text {
						font-size: 24rpx;
						font-family: PingFang SC, PingFang SC-Medium;
						font-weight: 500;
						text-align: LEFT;
						color: #202122;
					}

					font-size: 26rpx;
					font-weight: normal;
					text-align: LEFT;
					color: #fa5b07;
				}

			}

			.btn {
				width: 180rpx;
				height: 60rpx;
				background: #fe8512;
				border-radius: 30rpx;
				text-align: center;
				line-height: 60rpx;
				font-size: 24rpx;
				font-family: PingFang SC, PingFang SC-Medium;
				font-weight: 500;
				color: #ffffff;
			}
		}
	
	    .pop{
			padding: 40rpx 20rpx 20rpx;
			display: flex;
			.top{
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: space-around;
				width: 33%;
				font-size: 24rpx;
				image{
					padding: 10rpx;
					width: 80rpx;
					height: 80rpx;
				}
			}
		}
	    
		.pop_btn{
			margin: 20rpx 0rpx 30rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 24rpx;
			view{
				margin: 0rpx 10rpx;
				padding: 6rpx 30rpx;
				border-radius: 30rpx;
				background-color: #cdcdcd;
				color: #fff;
			}
			view:nth-child(2){
				background-color: #07c160;
				color: #fff;
			}
		}
		
		.pops {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background-color: rgba(0, 0, 0, 0.6);
			z-index: 10;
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
				background-color: #fff;
				border-radius: 50rpx;
				.tip{
					font-size: 24rpx;
				}
				.title{
					margin-bottom: 5rpx;
					font-size: 26rpx;
					font-weight: 700;
					text-align: center;
				}
				.pay_url{
					margin: 30rpx 0rpx;
					padding: 20rpx 15rpx;
					width: 100%;
					font-size: 26rpx;
					border-radius: 10rpx;
					background-color: #edf2fa;
					word-wrap: break-word;
					text:nth-child(2){
						margin-left: 10rpx;
						display: inline-block;
						color: #6fcb28;
					}
 			    }
				.main_box_close{
					padding: 10rpx;
					position: absolute;
					left: 50%;
					bottom: -100rpx;
					transform: translate(-50%,0);
					border-radius: 50%;
					border: 1rpx solid #fff;
				}
			}
			
		}
	}
</style>