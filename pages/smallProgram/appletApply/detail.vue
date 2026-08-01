<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<!-- 订单详情页 -->
	<view class="order-detail" :style="{'height': `calc(100vh)`}">
		<bc-title title="申请详情" :showBack="true"></bc-title>
		<view class="order_tip" v-if="feedbackList.length > 0">
			<view class="title">
				<text>申请反馈</text>
				<view class="" v-if="feedbackList.length > 1" @click="isMore = !isMore">
					展开
					<image src="/static/next1.png" mode="" style="height: 25rpx;width: 25rpx;"></image>
				</view>
			</view>
			<view class="content" v-if="!isMore">
				<view class="item">
					<view class="num">
						1.
					</view>
					<view class="info">
						<view class="text">
							{{feedbackList[0].title}}
						</view>
						<view class="text">
							{{feedbackList[0].describe}}
						</view>
					</view>
					<view class="img" @click="handlePreview(feedbackList[0].screenshot)">
						<image :src="handleImgUrl(feedbackList[0].screenshot)" mode=""></image>
					</view>
				</view>
			</view>
			<view class="content" v-else>
				<view class="item" v-for="(item, index) in feedbackList" :key="item.id">
					<view class="num">
						{{index + 1}}.
					</view>
					<view class="info">
						<view class="text">
							{{item.title}}
						</view>
						<view class="text">
							{{item.describe}}
						</view>
					</view>
					<view class="img" @click="handlePreview(item.screenshot)">
						<image :src="handleImgUrl(item.screenshot)" mode=""></image>
					</view>
				</view>
			</view>
		</view>
		<!-- 订单状态 -->
		<view class="order-detail-status" style="margin-bottom: 0rpx;">
			<text class="list_status">申请状态</text>
			<text class="list_type">{{orderMsg.open_status_info}}</text>
		</view>
		<view class="order-detail-status">
			<text class="list_status">支付状态</text>
			<text class="list_type" v-if="orderMsg.order">{{orderMsg.order.pay_status_info ? orderMsg.order.pay_status_info : '未支付'}}</text>
		</view>
		<!-- 订单信息 -->
		<view class="u-collapse-content">
			<!-- 标题 -->
			<view class="u-collapse-content-title">
				<view class="bc-fz-26 left">
					申请信息
				</view>
			</view>
			<view class="u-collapse-content-goods_info">
				<view class="goods_info_item" v-if="orderMsg.order && orderMsg.order.order_no">
					<text class="goods_key">支付单号</text>
					<text class="goods_value">{{orderMsg.order.order_no ? orderMsg.order.order_no : ''}}</text>
				</view>
				<view class="goods_info_item" v-if="orderMsg.order && orderMsg.order.order_price">
					<text class="goods_key">支付金额</text>
					<text class="goods_value">{{orderMsg.order.order_price ? orderMsg.order.order_price : ''}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">申请邮箱</text>
					<text class="goods_value">{{orderMsg.mail}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">申请时间</text>
					<text class="goods_value">{{orderMsg.c_time}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">小程序头像</text>
					<image :src="handleImgUrl(orderMsg.avatar)" mode="" @click="handlePreview(orderMsg.avatar)"></image>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">小程序名称</text>
					<text class="goods_value">{{orderMsg.name}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">管理员密码</text>
					<text class="goods_value">{{orderMsg.password}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">管理员微信</text>
					<text class="goods_value">{{orderMsg.wechat}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">管理员手机</text>
					<text class="goods_value">{{orderMsg.phone}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">身份证正面</text>
					<image :src="handleImgUrl(orderMsg.id_card_positive)" mode="" @click="handlePreview(orderMsg.id_card_positive)"></image>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">身份证反面</text>
					<image :src="handleImgUrl(orderMsg.id_card_other)" mode="" @click="handlePreview(orderMsg.id_card_other)"></image>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">营业执照</text>
					<image :src="handleImgUrl(orderMsg.license)" mode="" @click="handlePreview(orderMsg.license)"></image>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">认证方式</text>
					<text class="goods_value">{{orderMsg.open_method_info}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">对公账户</text>
					<text class="goods_value">{{orderMsg.account}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">开户名称</text>
					<text class="goods_value">{{orderMsg.account_name}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">开户银行</text>
					<text class="goods_value">{{orderMsg.bank}}</text>
				</view>
			</view>
		</view>

		<!-- 拨打电话 -->
		<view class="order-detail-phone">
			<view class="order-detail-phone-button">
				<span class="phone_icon iconfont bc-dianhua"></span>
				<text @click.stop="handleCall" style="font-size: 28rpx;">联系客服</text>
			</view>
		</view>
		
		<!-- 退款信息 -->
		<view class="order-detail-logistics_info" v-if="orderMsg.order && orderMsg.order.refund_apply_list && orderMsg.order.refund_apply_list.length > 0">
			<!-- 物流信息收货地址、物流方式 -->
			<view class="order-detail-logistics_info-address">
				<view class="logistics_info-address-item">
					<view class="address_key">退款状态：</view>
					<view class="address_value">
						<view>{{orderMsg.order.refund_apply_list[0].refund_status_info}}</view>
					</view>
				</view>
				<view class="logistics_info-address-item">
					<view class="address_key">退款金额：</view>
					<view class="address_value">
						<view>{{orderMsg.order.refund_apply_list[0].refund_amount}}元</view>
					</view>
				</view>
				<view class="logistics_info-address-item">
					<view class="address_key">退款类型：</view>
					<view class="address_value">
						<view>{{orderMsg.order.refund_apply_list[0].refund_type_info}}</view>
					</view>
				</view>
				<view class="logistics_info-address-item">
					<view class="address_key">退款原因：</view>
					<view class="address_value">
						<view>{{orderMsg.order.refund_apply_list[0].refund_note}}</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 总计-待支付 -->
		<view class="order-detail-list_pay" :style="{'padding-bottom':safeAreaBottom + 'rpx'}" v-if="orderMsg.open_status !== 10">
			<view class="order-detail-list_pay-content">
				<view class=""></view>
				<view class="order-detail-list_pay-button" v-if="orderMsg.order">
					<text class="cancel" @click="handleChange" v-if="!orderMsg.order.pay_status || orderMsg.order.pay_status === 0">撤销申请</text>
					<text class="cancel" v-if="orderMsg.order.pay_status === 1" @click="handleApplyRefund(orderMsg)">申请退款</text>
					<text class="cancel" style="background-color: #2e97de;" v-if="orderMsg.open_status !== 10 && orderMsg.open_status !== 35 && orderMsg.open_status !== 40 && orderMsg.open_status !== 60" @click="handleGo(orderMsg.id)">修改</text>
					<text class="confirm" @click="toPay" v-if="orderMsg.order.pay_status !== 1">支付</text>
				</view>
			</view>
		</view>
		<bc-pay :showPayType.sync="showPayType" :orderPrice="orderPrice" :orderNo="orderNo" :orderId="orderId" @paySuccess="paySuccess" @payCancel="payCancel"></bc-pay>
		
		<view class="pops" v-show="showRefund">
			<view class="refund_pop">
				<view class="title">
					申请退款
				</view>
				<view style="max-height: 70vh;overflow-y: scroll;">
					<view class="price">
						<view class="text">
							退款金额：
						</view>
						<input disabled type="number" v-model="refundData.refundPrice" />
					</view>
					<view class="price">
						<view class="text">
							退款原因：
						</view>
						<textarea type="text" placeholder="退款原因(最多输入50个字)" :auto-height="true" maxlength="50" v-model="refundData.refundNote"/>
					</view>
				</view>
				<view class="btns">
					<view class="" @click="showRefund = false">
						暂不申请
					</view>
					<view class="" style="border: none;background-color: #fa675c;color: #fff;" @click="handleCommitRefund">
						确认申请
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mallOrderRefundApply,
		mallPayByMgCreate
	} from "@/api/mall.js"
	import {
		mallMiniOrderCreate,
		miniProgramActivationApplicationDetail,
		miniProgramActivationApplicationToggleState,
		miniProgramActivationApplicationFeedbackList
	} from '@/api/smallProgram.js'
	import {
 		systemConfigVal,
 		mallOrderPayByWs
 	} from "@/api/pay.js"

	export default {
		data() {
			return {
				orderId: "",
				orderPrice: "",
				orderNo: "",
				orderMsg: {},
				showPayType: false,
				showQr: false,
				qrType: 1,
				Timer3: null,
				payTip: '请扫码',
				showRefund: false,
				refundData: {
					orderId: '',
					refundNote: '',
					refundPrice: 0,
					refundType: 1
				},
				feedbackList: [],
				isMore: false,
			}
		},
		onLoad(options) {
			this.getDetail(options.id)
		},
		onUnload() {
			clearInterval(this.Timer3)
		},
		methods: {
			paySuccess(){
				this.getDetail(this.orderMsg.id)
			},
			payCancel(){
				console.log('已取消支付');
			},
			handlePreview(item){
				uni.previewImage({
			        urls: [item]
			    })
			},
			sendApplyUpdate(){
				this.getDetail(this.orderMsg.id)
			},
			handleApplyRefund(item){
				if(item.order.refund_apply_list.length > 0){
					uni.$u.toast('已有提交退款申请，请耐心等待或联系客服')
					return
				}
				this.refundData.orderId = item.order.order_id
				this.refundData.refundPrice = item.order.order_price
				this.showRefund = true
			},
			handleCommitRefund(){
				if(this.refundData.refundPrice <= 0){
					uni.$u.toast('退款金额需大于0')
					return
				}
				uni.showLoading({
					title: '申请中'
				});
				mallOrderRefundApply({
					order_id: this.refundData.orderId,
					refund_type: 1,
					refund_amount: this.refundData.refundPrice,
					refund_reason: this.refundData.refundNote,
					refund_goods_list: []
				}).then(res => {
					this.showRefund = false
					uni.$u.toast('已提交申请')
					
					miniProgramActivationApplicationToggleState({
					    application_id: this.orderMsg.id,
					    open_status: "10"
					}).finally(() =>{
						this.getDetail(this.orderMsg.id)
					})
				}).catch(err => {
					uni.$u.toast(err.msg)
				}).finally(() =>{
					uni.hideLoading()
				})
			},
			handleGo(id){
				uni.navigateTo({
					url: "/pages/smallProgram/appletApply/edit?id=" + id
				})
			},
			handleCall() {
				this.$call(this.orderMsg.order.seller);
			},
			toPay() {
				if(this.orderId){
					systemConfigVal({
 						key: 'payment_channel'
 					}).then((res) =>{
 						this.showPayType = true
 					}).catch(err =>{
 						uni.$u.toast(err.msg);
 					})
				}else{
					mallMiniOrderCreate({
						application_id: this.orderMsg.id,
						address_id: "",
						pay_type: 1,
						note: ""
					}).then(async (res) =>{
						this.showPayType = true
						this.orderId = res.order_id
					}).catch(err =>{
						uni.$u.toast(err.msg);
					})
				}
			},
			handleChange(){
				uni.showModal({
					title: '提示',
					content: '是否要撤销申请？',
					success: (res) => {
						if (res.confirm) {
							miniProgramActivationApplicationToggleState({
							    application_id: this.orderMsg.id,
							    open_status: "10"
							}).then(res =>{
								uni.$u.toast("撤销成功");
								this.getDetail(this.orderMsg.id)
							}).catch(err =>{
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			getDetail(id) {
				miniProgramActivationApplicationDetail({
					application_id: id
				}).then(res => {
					this.orderMsg = res
					this.orderId = this.orderMsg.order.order_id
					this.orderPrice = this.orderMsg.order.order_price
					this.orderNo = this.orderMsg.order.order_no
					
					this.getFeedbackList()
				}).catch(err => {
					uni.$u.toast(err.msg)
				})
			},
			getFeedbackList(){
				miniProgramActivationApplicationFeedbackList({
					desc: 'yes',
					order_by: 'id',
					page: 1,
					size: 10000,
					application_id: this.orderMsg.id
				}).then(res => {
					this.feedbackList = res.list
					console.log(this.feedbackList);
				}).catch(err => {
					uni.$u.toast(err.msg)
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.order_tip{
		margin-bottom: 20rpx;
		padding: 20rpx 30rpx;
		font-size: 26rpx;
		background-color: #fff;
		.title{
			display: flex;
			align-items: center;
			justify-content: space-between;
			view{
				display: flex;
				align-items: center;
				font-size: 22rpx;
				color: #666;
			}
		}
		.content{
			margin-top: 20rpx;
			background-color: rgba(203, 75, 92, .6);
			color: #fff;
			.item{
				padding: 10rpx 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				font-size: 24rpx;
				border-radius: 10rpx;
				.info{
					margin: 10rpx 20rpx;
					flex: 1;
					view:nth-child(2){
						font-size: 22rpx;
					}
				}
				.img{
					image{
						width: 100rpx;
						height: 100rpx;
					}
				}
			}
		}
	}
	.pop{
		padding: 40rpx 20rpx 20rpx;
		display: flex;
		font-size: 26rpx;
		.top{
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: space-around;
			width: 50%;
			font-size: 24rpx;
			image{
				padding: 10rpx;
				width: 80rpx;
				height: 80rpx;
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
		z-index: 10076;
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
				font-size: 26rpx;
			}
			.title{
				margin-bottom: 5rpx;
				font-size: 26rpx;
				font-weight: 700;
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
		.refund_pop{
			padding: 30rpx;
			position: absolute;
			left: 50%;
			top: 50%;
			transform: translate(-50%, -50%);
			width: 85%;
			background-color: #fff;
			font-size: 25rpx;
			border-radius: 10rpx;
			.title{
				margin-bottom: 20rpx;
				width: 100%;
				font-size: 30rpx;
				text-align: center;
			}
			.price{
				padding: 10rpx 0rpx;
				display: flex;
				text{
					flex: 1;
					color: #FA5B07;
					font-size: 28rpx;
				}
				textarea{
					padding: 2rpx 0rpx 10rpx;
					flex: 1;
					font-size: 24rpx;
					border-bottom: 1rpx solid #e8e8e8;
				}
				input{
					border-bottom: 1rpx solid #e8e8e8;
				}
			}
			.tip{
				display: flex;
				align-items: center;
				color: red;
				font-size: 22rpx;
				text{
					margin-left: 10rpx;
				}
			}
			.btns{
				display: flex;
				align-items: center;
				view{
					margin: 0rpx 10rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					margin-top: 50rpx;
					width: 50%;
					height: 70rpx;
					border: 1rpx solid #e8e8e8;
				}
			}
		}
	}
	.order-detail {
		width: 100%;
		height: 100%;
		background-color: #f3f4f6;
		padding-bottom: 180rpx;
		overflow-y: scroll;

		.order-detail-status {
			border-top: 2rpx solid #f3f4f6;
			height: 88rpx;
			line-height: 88rpx;
			padding: 0 34rpx;
			display: flex;
			justify-content: space-between;
			background-color: #fff;
			margin-bottom: 22rpx;

			.list_status {
				font-size: 26rpx;
				font-weight: 500;
				font-family: PingFang SC, PingFang SC-Medium;
			}

			.list_type {
				font-size: 26rpx;
				color: #56BD48;
			}
		}
	}


	.u-collapse-content {
		font-size: 26rpx;
	}

	.u-collapse-content-title {
		display: flex;
		justify-content: space-between;
		background-color: #fff;
		padding: 0 32rpx;
		border-bottom: 1px solid #f3f4f6;
		height: 80rpx;
		align-items: center;

		.left {
			color: #202122;
			font-weight: 500;
		}

		.right {
			color: #505255;
			font-weight: 400;
			display: flex;
			align-items: center;
		}
	}

	.u-collapse-content-merchant {
		padding-left: 32rpx;
		padding-top: 16rpx;
		background-color: #fff;
        border-radius: 8rpx;
		image {
			width: 32rpx;
			height: 32rpx;
			margin-right: 12rpx;
			margin-top: 4rpx;
			vertical-align: text-top;
			border-radius: 8rpx;
		}

		text {
			color: #202122;
			font-size: 26rpx;
		}
	}

	.u-collapse-content-goods_list {
		padding: 10rpx 32rpx;
		border-bottom: 2rpx solid #f3f4f6;
		padding-left: 32rpx;
		background-color: #fff;

		.u-collapse-content-product {
			width: 100%;
			display: flex;

			.u-collapse-content-product-image {
				width: 130rpx;
				padding-top: 24rpx;

				image {
					width: 120rpx;
					height: 120rpx;
				}
			}

			.u-collapse-content-product-info {
				width: calc(100% - 130rpx);
				padding-top: 24rpx;
				padding-right: 32rpx;
				color: #202122;
				font-size: 26rpx;
				border-bottom: 2rpx solid #f3f4f6;

				.product-specification {
					display: flex;
					margin-top: 4rpx;
					margin-bottom: 16rpx;

					text {
						border-radius: 4rpx;
						padding: 4rpx 12rpx;
						font-size: 24rpx;
						background-color: #f3f4f6;
						margin-right: 8rpx;
					}

				}

				.info-money-num {
					display: flex;
					justify-content: space-between;

					.red {
						color: #FA5B07;
						font-weight: 400;
					}
				}
			}
		}

		.u-collapse-content-product:last-child {

			.u-collapse-content-product-info {
				border-bottom: none;
			}
		}
	}

	.u-collapse-content-goods_total {
		width: 100%;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		color: #333;
		font-size: 25rpx;
		background-color: #fff;

		.num {
			padding: 10rpx 30rpx 5rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			box-sizing: border-box;
			text-align: right;

			text:nth-child(2) {
				color: #FA5B07;
				font-weight: bold;
			}
		}
	}

	.u-collapse-content-goods_freight {
		display: flex;
		justify-content: flex-end;
		padding-right: 56rpx;
		padding-bottom: 16rpx;
		background-color: #fff;
		color: #808388;
		font-size: 26rpx;

		text {
			color: #FA5B07;
			font-weight: bold;
		}
	}

	.u-collapse-content-goods_info,
	.u-collapse-content-goods_info_pay {
		padding: 20rpx 30rpx 24rpx 32rpx;
		font-size: 24rpx;
		background-color: #fff;

		.goods_info_item {
			display: flex;
			margin-bottom: 16rpx;

			.goods_key {
				width: 30%;
				color: #808388;
			}

			.goods_value {
				color: #202122;
			}
			
			image{
				width: 120rpx;
				height: 120rpx;
			}

			.copy {
				margin-left: 14rpx;
				color: #6FCB28;
			}
		}
		.refund{
			display: flex;
			justify-content: flex-end;
			view{
				display: flex;
				align-items: center;
				justify-content: center;
				padding: 6rpx 25rpx;
				color: #757575;
				font-size: 24rpx;
				border: 1rpx solid #d5d5d5;
				box-shadow: 11rpx 11rpx 5rpx #e8e8e8;
				border-radius: 10rpx;
			}
		}
	}

	.order-detail-phone {
		display: flex;
		justify-content: flex-end;
		background-color: #fff;
		padding: 12rpx 30rpx 24rpx 0;

		.order-detail-phone-button {
			display: flex;
			justify-content: center;
			align-items: center;
			width: 216rpx;
			height: 60rpx;
			font-size: 26rpx;
			border: 2rpx solid #6fcb28;
			border-radius: 12rpx;
			
			.phone_icon {
				color: #6FCB28;
				margin-top: 2rpx;
			}
		}
	}
	.order-detail-list_pay {
		width: 100%;
		position: fixed;
		bottom: 0;
		background-color: #fff;
		border-top: 1rpx solid #f3f4f6;

		.order-detail-list_pay-content {
			padding: 20rpx 30rpx;
			box-sizing: border-box;
			display: flex;
			justify-content: space-between;
			align-items: center;

			.order-detail-list_pay-num {
				// width: 25%;
				flex: 1;
				margin-right: 10rpx;
				display: flex;
				align-items: center;
				font-size: 26rpx;
				color: #202122;
                text:nth-child(1){
					
				}
				text.money {
					flex: 1;
					font-size: 32rpx;
					color: #FA5B07;
					font-weight: bold;
				}
			}

			.order-detail-list_pay-button {
				display: flex;

				text {
					margin-left: 15rpx;
					width: 70px;
					height: 64rpx;
					color: white;
					border-radius: 8rpx;
					line-height: 64rpx;
					text-align: center;
					font-size: 24rpx;
				}

				text.cancel {
					background-color: #ccc;
				}

				text.confirm {
					background-color: #FE8512;
				}
			}
		}

	}

	.order-detail-logistics_info {
		width: 100%;
		background-color: #fff;
		margin-top: 21rpx;
		font-size: 26rpx;

		&-title {
			display: flex;
			justify-content: space-between;
			height: 80rpx;
			padding: 0 32rpx;
			align-items: center;

			text {
				font-size: 28rpx;
				font-family: PingFang SC, PingFang SC-Medium;
				font-weight: 500;
				color: #202122;
			}

			text.logistics_status {
				width: 86rpx;
				height: 42rpx;
				line-height: 42rpx;
				text-align: center;
				background: #f2dfd1;
				border-radius: 4rpx;
				font-size: 26rpx;
				font-family: PingFang SC, PingFang SC-Medium;
				font-weight: 500;
				color: #D76411;
			}
		}

		&-address {
			padding: 20rpx 32rpx 10rpx 32rpx;
			border-top: 2rpx solid #f3f4f6;
			font-size: 24rpx;
		}

		.logistics_info-address-item {
			margin-bottom: 20rpx;
			display: flex;

			.address_key {
				margin-right: 20rpx;
			}

			.address_value {
				flex: 1;
				view{
					margin-bottom: 10rpx;
				}
			}
		}
	}
</style>
