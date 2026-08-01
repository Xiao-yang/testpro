<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="title" :showBack="true"></bc-title>
		<view class="content" :style="{ 'paddingTop': `calc(20rpx)`}">
			<view class="activity_img">
				<image :src="banner" mode="widthFix"></image>
			</view>
			<view class="activity_content" v-if="relationContent">
				<view class="">
					<uni-collapse>
						<uni-collapse-item title-border="none" title="活动说明" :open="true">
							<rich-text :nodes="relationContent"></rich-text>
						</uni-collapse-item>
					</uni-collapse>
				</view>
			</view>
			<view class="activity_list" v-if="relationRecharge.length > 0">
				<view class="content">
					<view class="item2" v-for="(item, index) in relationRecharge" :key="item.id">
						<view class="top">
							<view class="name">
								<view class="bc-line-2">
									{{item.recharge_config.name}}
								</view>
							</view>
							<view class="price">
								<text>￥</text>
								<text>{{item.recharge_config.sale_price}}</text>
							</view>
						</view>
						<view class="bottom">
							<view class="bottom_top">
								<view class="tip" @click="handleClickCard(index)">
									<text class="bc-line-2">储值卡详情</text>
									<u-icon :class="[Index === index ? 'rotate' : 'no_rotate']" name="arrow-right" color="#888" size="28rpx"></u-icon>
								</view>
								<view class="btn" @click="handleRecharge(item, index)">
									充值
								</view>
							</view>
							<view class="bottom_content" :style="{height: Index === index ? 'auto' : '0'}">
								
								<view class="card" @click="handleCard(it.id)" v-for="it in item.recharge_config.value_card" :key="it.id">
									<view class="info">
										<view class="name">
											<view class="text bc-line-1">
												{{it.name}}
											</view>
											<view class="price">
												<text style="font-size: 20rpx;">￥</text>{{it.value_price}}
											</view>
										</view>
										<view class="phone">
											有效期：长期有效<!-- {{it.expire_at}}到期 -->
										</view>
									</view>
								</view>
								<view class="card" style="background-color: #ef2a44;" v-if="Number(item.recharge_config.coupon_amount) > 0">
									<view class="info">
										<view class="name bc-line-1">
											<view class="text">
												冬储抵扣券
											</view>
											<view class="price bc-line-1">
												<text style="font-size: 20rpx;">￥</text>{{item.recharge_config.coupon_amount}}
											</view>
										</view>
										<view class="phone">
											有效期：{{item.recharge_config.coupon_amount_e_time}}到期
										</view>
									</view>
								</view>
								<view class="coupon" @click="handleCoupon(it.id)" v-for="it in item.recharge_config.coupon" :key="it.id">
									<view class="name">
										<view class="price" v-if="it.coupon_type === 1">
											<text style="font-size: 30rpx;">￥</text>{{it.coupon_amount}}
										</view>
										<view class="price" v-else-if="it.coupon_type === 2">
											<text style="font-size: 30rpx;"></text>{{it.coupon_discount}}%
										</view>
										<view class="price" v-else-if="it.coupon_type === 3">
											<text style="font-size: 30rpx;">￥</text>{{it.coupon_amount}}
										</view>
										<view class="price" v-else-if="it.coupon_type === 4">
											<text style="font-size: 30rpx;">￥</text>{{it.coupon_amount}}
										</view>
										<view class="tip" v-if="it.coupon_type === 4">
											每满{{it.coupon_limit_amount}}元可用
										</view>
										<view class="tip" v-if="it.coupon_limit_amount > 0 && it.coupon_type !== 4">
											满{{it.coupon_limit_amount}}元可用
										</view>
										<view class="tip" v-if="it.coupon_max_amount > 0">
											最高可优惠{{it.coupon_max_amount}}元
										</view>
									</view>
									<view class="phone">
										<view class="text">
											<view class="bc-line-1">
												{{it.name}}
											</view>
											<view class="">
												{{it.coupon_end_time}}过期
											</view>
										</view>
									</view>
								</view>
								<view class="desc" v-if="item.note">
									<text style="color: red;">活动说明：</text>{{item.note}}
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="activity_list" v-if="relationShop.length > 0 && relationRecharge.length <= 0">
				<view class="content">
					<view class="item1" v-for="item in relationShop" :key="item.id" @click="handleShop(item.id)">
						<view class="image">
							<image v-if="item.logo" :src="handleImgUrl(item.logo)" :lazy-load="true" mode="aspectFill"></image>
							<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
						</view>
						<view class="name">
							{{item.name}}
						</view>
						<view class="btn" @click="handleShop(item.id)">
							进入店铺
						</view>
					</view>
				</view>
			</view>
		    <view class="activity_list" v-if="relationGoods.length > 0 && relationRecharge.length <= 0">
		    	<view class="content">
		    		<view class="item" v-for="item in relationGoods" :key="item.goods_id" @click="handleGoods(item.goods_id)">
		    			<view class="image">
		    				<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" :lazy-load="true" mode="aspectFill"></image>
		    				<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
		    			</view>
		    			<view class="info">
		    				<view class="name bc-line-2">
								<text class="self" v-if="item.goods_owner && item.goods_owner == 18">自营</text>
								<text class="self1" v-if="item.label_info && item.label_info.b == 1">次日达</text>
		    					{{item.goods_name}}
		    				</view>
		    				<view class="price" style="color: red;">
		    					￥{{item.goods_sale_price}}
		    				</view>
		    				<view class="unit">
		    					<view class="">
		    						{{item.goods_unit ? (item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + '*' + (item.goods_unit_scale + item.goods_spec)) : ''}}
		    					</view>
		    				</view>
		    			</view>
		    		</view>
		    	</view>
		    </view>
		    <bc-loadmore :status="loadStatus"></bc-loadmore>
		</view>
		<view class="btns" v-if="relationRecharge.length > 0">
			<checkbox-group style="display: flex;align-items: center;" @change="handleChange">
				<checkbox value="cb" :checked="isChecked.length > 0" color="#fc6e18" style="transform:scale(0.7);" />
				<text @click="toAgreement(6)">同意宝乡通商城储值协议</text>
			</checkbox-group>
		</view>
		<bc-popup mode="bottom" :show="showRecharge" @close="showRecharge = false" :round="20" v-if="relationRecharge.length > 0" :zIndex="8">
			<view class="pop">
				<view class="title">
					<view class="">
						充值金额
					</view>
					<u-icon name="close" color="#ddd" size="45rpx" @click="showRecharge = false"></u-icon>
				</view>
				<view class="radio">
					<view class="radio_item" v-for="(item, index) in relationRecharge" :key="index" @click="handleChangePay(item, index)" :style="{backgroundColor: current === index ? '#fff7f2' : '#f8f8f8'}">
						<view>{{item.recharge_config.name}}</view>
						<view>
							<text>￥{{item.recharge_config.sale_price}}</text>
						</view>
						<view>
							<u-icon v-if="current === index" name="checkmark-circle-fill" color="#fc6e18" size="45rpx"></u-icon>
						</view>
					</view>
				</view>
			</view>
			
			<view class="pop_check">
				<view class="pay_type">
					<view class="title">
						收货地址:
					</view>
					<view class="address" @click="handleSelectAddress" v-if="addData.name">
						<view class="title">
							{{addData.name + addData.phone}}
						</view>
						<view class="text">
							{{addData.address}}
						</view>
					</view>
					<view class="address" @click="handleSelectAddress" v-else>
						<view class="title">
							点击填写收货地址
						</view>
						<view class="text">
						</view>
					</view>
				</view>
			</view>
			<view class="pop_btn" :style="{backgroundColor: isChecked.length > 0 ? '#fc6e18' : '#a4adb3'}" @click="handleCommit">
				<view>立即充值</view>
			</view>
		</bc-popup>
		
		<bc-pay :showPayType.sync="showPayType" :orderPrice="payPrice" :orderNo="orderNo" :orderId="orderId" @paySuccess="paySuccess" @payCancel="payCancel"></bc-pay>
	</view>
</template>

<script>
	import {
		mallActivityDetail,
		mallServiceOrderCreate,
		userCompanyDeliverAddressList,
		dotLogListCreate,
		mallSearch,
	} from '@/api/mall.js'
	export default {
		data() {
			return {
				title: '',
				relationContent: '',
				banner: '',
				relationGoods: [],
				relationShop: [],
				relationRecharge: [],
				Index: 0,
				payType: 1,
				current: 0,
				showRecharge: false,
				isChecked: [],
				params: {
					service_type: 1,
					service_id: "",
					delivery_type: 3,
					address_id: "",
					pay_type: 1,
					note: ""
				},
				payPrice: "",
				orderId: "",
				addData: {
					address: '',
					name: '',
					phone: ''
				},
				enterTime: '',
				outTime: '',
				stayTime: '',
				dotId: '',
				activityId: '',
				loadStatus: 'loading',
				goodsParams: {
					desc: "123",
					order_by: "",
					page: 1,
					size: 20,
					keyword: "",
					search_type: 1,
					province: "",
					city: "",
					district: "",
					town: "",
					longitude: "",
					latitude: ""
				},
 				orderNo: '',
 				showPayType: false
			}
		},
		onLoad(options) {
			this.activityId = options.id
			if(uni.getStorageSync('locationParams')){
				this.goodsParams.province = uni.getStorageSync('locationParams').province
				this.goodsParams.city = uni.getStorageSync('locationParams').city
				this.goodsParams.district = uni.getStorageSync('locationParams').district
				this.goodsParams.town = uni.getStorageSync('locationParams').town
			}
			this.getActivityDetail(options.id)
			this.getAddressList()
			this.handleCreatedLog(1)
		},
		onShow(){
			this.enterTime = new Date();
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
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.goodsParams.page += 1
			setTimeout(() => {
				this.getGoods()
			}, 100);
		},
		methods: {
			paySuccess(){
				setTimeout(() =>{
					uni.redirectTo({
						url: '/pages/mall/order/orderDetail?order_id=' + this.orderId
					})
				},300)
 			},
 			payCancel(){
 				console.log('已取消支付');
 			},
			toAgreement(code){
				uni.navigateTo({
					url: '/pages/login/userAgreement?code=' + code
				})
			},
			handleChange(e){
				this.isChecked = e.detail.value
			},
			handleChangePay(item, index){
				this.current = index
				this.params.service_id = item.recharge_config.id
				this.payPrice = item.recharge_config.sale_price
			},
			handleRecharge(item, index){
				if(this.isChecked.length <= 0) {
					uni.$u.toast('请同意下方充值协议条款');
					return
				}
				this.params.service_id = item.recharge_config.id
				this.payPrice = item.recharge_config.sale_price
				this.current = index
				this.showRecharge = true
			},
			handleCommit(){
				if(!this.params.address_id){
					uni.$u.toast('请填写收货地址');
					return
				}
				mallServiceOrderCreate(this.params).then(res => {
					uni.$u.toast("下单成功");
					this.orderId = res.order_id
					this.orderNo = res.order_no
 					this.showRecharge = false
 					this.showPayType = true
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			copyText(text) {
 				this.$copyText(text).then(res => {
 					uni.$u.toast("复制成功")
 				})
 			},
			handleClickCard(index){
				if(index === this.Index){
					this.Index = ''
				}else{
					this.Index = index
				}
			},
			handleCoupon(id){
				uni.navigateTo({
					url: "/pages/mall/home/coupon/couponDetail?id=" + id + '&type=1'
				})
			},
			handleCard(id){
				uni.navigateTo({
					url: "/pages/mall/my/money/cardDetail?id=" + id + '&type=1'
				})
			},
			handleShop(id) {
				uni.navigateTo({
					url: "/pages/mall/home/shop/index?id=" + id
				})
			},
			handleGoods(id){
				uni.navigateTo({
					url: "/pages/mall/home/goods/goodsDetail?id=" + id
				})
			},
			getActivityDetail(id) {
				mallActivityDetail({
					activity_id: id,
 					platform: 1
				}).then(res => {
					this.title = res.name
					this.banner = res.banner
					this.relationContent = res.content
					this.goodsParams.keyword = res.name
					
					this.relationRecharge = res.relation_recharge
					this.relationShop = res.relation_shop
					if(this.relationRecharge.length <= 0){
						this.getGoods()
					}else{
						this.loadStatus = 'nomore';
					}
				}).catch(err => {
					this.loadStatus = 'empty';
					uni.$u.toast(err.msg);
				})
			},
			getGoods(){
				this.loadStatus = 'loading';
				mallSearch(this.goodsParams).then((res) => {
					if (this.goodsParams.page == 1) {
						this.relationGoods = res.list
					} else {
						this.relationGoods = [...this.relationGoods, ...res.list]
					}
					if (this.relationGoods.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.goodsParams.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.relationGoods.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			selectAddress(res){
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
						this.addData.address = data.province + data.city + data.district + data.town + data.address
						this.addData.name = data.name
						this.addData.phone = data.phone
						this.params.address_id = data.id
					}
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			handleCreatedLog(time){
				dotLogListCreate({
					dot_id: this.dotId,
					order_id: '',
					goods_id: '',
					activity_id: this.activityId,
					dot_type: 4,
					path: this.$mp.page.route,
					context: this.title ? (this.title + '活动') : '活动详情页',
					hold_time: Number(time)
				}).then(res => {
					this.dotId = res.dot_id
				})
			}
		}
	}
</script>

<style>
	page {
		background-color: #f0f3f8;
	}
</style>
<style lang="scss" scoped>
	.box {
		width: 100%;

		.content {
			padding: 20rpx;
			padding-bottom: 90rpx;
			font-size: 26rpx;
			.activity_img{
				margin-bottom: 20rpx;
				image{
					width: 100%;
					border-radius: 20rpx;
					vertical-align: bottom;
				}
			}
			.activity_content{
				margin-bottom: 20rpx;
				view{
					padding: 0rpx 10rpx;
					background-color: #fff;
					box-sizing: border-box;
					::v-deep .uni-collapse-item__title-box{
						padding: 0px !important;
					}
				}
			}
			.activity_list{
				.title {
					padding: 30rpx 0rpx 20rpx;
					display: flex;
					justify-content: center;
					align-items: center;
				
					.icon {
						width: 50rpx;
						height: 2rpx;
						background-color: #d9d9d9;
					}
				
					.text {
						margin: 0rpx 20rpx;
						font-size: 24rpx;
					}
				}
				
				.content:after { 
				  content: ''; 
				  width: 31.5%;
				}
				.content {
					padding: 0rpx 0rpx;
					display: flex;
					flex-wrap: wrap;
					justify-content: space-between;
				
					.item {
						width: 45.5vw;
						margin-bottom: 20rpx;
						border-radius: 10rpx;
										
						.image {
							width: 45.5vw;
							height: 45.5vw;
							image{
								width: 45.5vw;
								height: 45.5vw;
								border-radius: 10rpx 10rpx 0rpx 0rpx;
							}
						}
				
						.info {
							padding: 10rpx;
							display: flex;
							flex-direction: column;
							justify-content: space-between;
							height: 165rpx;
							background-color: #fff;
							border-radius: 0rpx 0rpx 10rpx 10rpx;
							.name {
								font-size: 24rpx;
								line-height: 35rpx;
								height: 70rpx;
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
							.price{
								padding-bottom: 5rpx;
								border-bottom: 1rpx dashed #dddddd;
								font-size: 24rpx;
								line-height: 35rpx;
							}
							.unit{
								margin-top: 5rpx;
								display: flex;
								align-items: center;
								justify-content: space-between;
								font-size: 20rpx;
								color: #626262;
								line-height: 24rpx;
								height: 24rpx;
							}
						}
					}
					.item1 {
						margin-bottom: 20rpx;
						padding: 20rpx;
						display: flex;
						align-items: center;
						justify-content: space-between;
						width: 100%;
						background-color: #fff;
						border-radius: 15rpx;
						.image {
							width: 90rpx;
							height: 90rpx;
							margin-right: 20rpx;
							border-radius: 10rpx;
							image{
								width: 90rpx;
								height: 90rpx;
							}
						}
					
						.name {
							font-size: 26rpx;
							flex: 1;
						}
					
						.btn {
							padding: 10rpx 20rpx;
							background-color: #ff6b6b;
							color: #fff;
							font-size: 22rpx;
							border-radius: 10rpx;
						}
					}
				    .item2{
						margin-bottom: 20rpx;
						padding: 20rpx;
						width: 100%;
						font-size: 26rpx;
						background-color: #fff;
						border-radius: 15rpx;
						.top{
							padding-bottom: 15rpx;
							display: flex;
							align-items: center;
							justify-content: space-between;
							border-bottom: 1rpx dashed #ececec;
							.name{
								margin-right: 10rpx;
								flex: 1;
							}
							.price{
								color: #ed5b3d;
								text:nth-child(1){
									font-size: 20rpx;
								}
								text:nth-child(2){
									font-size: 40rpx;
								}
							}
						}
						.bottom{
							padding-top: 10rpx;
							.bottom_top{
								display: flex;
								align-items: center;
								justify-content: space-between;
								.tip{
									margin-right: 10rpx;
									display: flex;
									align-items: center;
									font-size: 20rpx;
									color: #888888;
									flex: 1;
								}
								.btn{
									padding: 4rpx 20rpx;
									font-size: 24rpx;
									background-color: #fc6e18;
									color: #fff;
									border-radius: 20rpx;
								}
								.rotate {
								    transform: rotate(90deg);
								    transition: transform 0.1s;
								}
								.no_rotate {
								    transform: rotate(0deg);
								    transition: transform 0.1s;
								}
							}
							.bottom_content{
								height: 0rpx;
								overflow: hidden;
								.desc{
									margin: 10rpx 0rpx;
									border-radius: 15rpx;
									max-height: 350rpx;
									overflow-y: scroll;
									font-size: 20rpx;
									color: #888888;
								}
								.coupon{
									padding: 10rpx 0rpx;
									margin-top: 10rpx;
									display: flex;
									align-items: center;
									width: 100%;
									font-size: 20rpx;
									border: 1rpx solid #ef2a44;
									border-radius: 20rpx;
									background-color: #fffbfa;
									
									.name {
										padding: 0rpx 30rpx 0rpx 20rpx;
										color: #ef2a44;
										border-right: 1rpx dashed #ef2a44;
										text-align: center;
										width: 37%;
									
										.price {
											font-size: 26rpx;
										}
									
										.tip {
											font-size: 18rpx;
										}
									}
									
									.phone {
										padding: 0rpx 0rpx 0rpx 30rpx;
										display: flex;
										align-items: center;
										justify-content: space-between;
										flex: 1;
									
										.text {
											flex: 1;
									
											view:nth-child(1) {
												margin-bottom: 10rpx;
												color: #ef2a44;
												font-size: 22rpx;
											}
											view:nth-child(2) {
												font-size: 18rpx;
											}
										}
									}
								}
								.card{
									position: relative;
									padding: 15rpx 35rpx;
									margin-top: 10rpx;
									background-color: #fdbf52;
									background-size: 100% 100%;
									border-radius: 15rpx;
									color: #fff;
									overflow: hidden;
									.info{
										width: 100%;
										.name{
											display: flex;
											align-items: center;
											justify-content: space-between;
											text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
											.text{
												font-size: 28rpx;
											}
											.price{
												font-size: 32rpx;
											}
										}
										.phone {
											font-size: 20rpx;
											color: rgba(255, 255, 255, .7);
										}
									}
								}
								.card::before{
									content: '';
									position: absolute;
									left: -30rpx;
									top: -80rpx;
									width: 150rpx;
									height: 150rpx;
									border-radius: 50%;
									background-color: rgba(255, 255, 255, .3);
								}
								.card::after{
									content: '';
									position: absolute;
									right: -30rpx;
									bottom: -50rpx;
									width: 150rpx;
									height: 150rpx;
									border-radius: 50%;
									background-color: rgba(255, 255, 255, .3);
								}
							}
						}
					}
				}
			}
		}
	    .btns{
			padding: 0rpx 20rpx;
			position: fixed;
			left: 0;
			bottom: 0;
			display: flex;
			align-items: center;
			width: 100%;
			height: 90rpx;
			background-color: #fff;
			font-size: 26rpx;
			border-top: 1rpx solid #f0f3f8;
		}
		.pop{
			padding: 20rpx;
			
			.title{
				padding: 10rpx 0rpx 20rpx;
				border-bottom: 1rpx solid #f0f0f0;
				display: flex;
				align-items: center;
				justify-content: space-between;
				font-weight: 500;
				font-size: 29rpx;
			}
			.radio{
				max-height: 50vh;
				min-height: 10vh;
				overflow-y: scroll;
				.radio_item{
					margin: 20rpx 0rpx;
					padding: 25rpx 20rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					font-size: 24rpx;
					background-color: #f8f8f8;
					border-radius: 15rpx;
					view:nth-child(2){
						margin-right: 10rpx;
						color: #ed5b3d;
						flex: 1;
						text:nth-child(1){
							font-size: 24rpx;
							font-weight: bold;
						}
					}
				}
			}
		}
		.pop_check{
			padding: 10rpx 20rpx 20rpx;
			.pay_type{
				width: 100%;
				.title{
					font-size: 24rpx;
					color: #666;
				}
				.item{
					margin: 20rpx 0rpx;
					padding: 20rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					font-size: 24rpx;
					background-color: #f8f8f8;
					border-radius: 15rpx;
					.img{
						margin-right: 20rpx;
						image{
							width: 60rpx;
							height: 58rpx;
							vertical-align: bottom;
						}
					}
					.name{
						flex: 1;
						font-size: 25rpx;
					}
				}
				.address{
					padding: 10rpx 0rpx;
					// background-color: #f2f3f7;
					border-radius: 15rpx;
					max-height: 350rpx;
					overflow-y: scroll;
					.title{
						font-size: 22rpx;
						color: #333;
					}
					.text{
						font-size: 22rpx;
						color: #333;
					}
				}
			}
			.tip{
				margin: 20rpx 0rpx 10rpx;
				padding: 10rpx 20rpx;
				background-color: #f2f3f7;
				border-radius: 15rpx;
				max-height: 350rpx;
				overflow-y: scroll;
				.title{
					margin-bottom: 10rpx;
					font-size: 25rpx;
					font-weight: normal;
					color: #333;
				}
				.text{
					font-size: 22rpx;
					color: #666;
				}
			}
			text{
				font-size: 24rpx;
				color: #666;
			}
		}
		.pop_btn{
			margin: 0 auto;
			margin-bottom: 20rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			width: 90%;
			height: 90rpx;
			font-size: 26rpx;
			background-color: #a4adb3;
			color: #fff;
			border-radius: 20rpx;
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
	    .pops1{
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
 	    
 	    .pops1_btn{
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
	}
</style>
