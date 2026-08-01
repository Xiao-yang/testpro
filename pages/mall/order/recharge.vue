<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="充值" :showBack="true"></bc-title>
		<view class="content">
			<view class="cardInfo">
				<view class="info">
					<view class="name bc-line-1">
						<view class="text">
							{{cardData.value_card_name ? cardData.value_card_name : cardData.name}}
						</view>
						<view class="bc-line-1" v-if="cardData.available_amount">
							<text style="font-size: 20rpx;">￥</text>{{cardData.available_amount}}
						</view>
						<view class="bc-line-1" style="font-size: 28rpx;" v-else>
							暂无余额
						</view>
					</view>
					<view class="price" v-if="cardData.available_amount">
						<view class="">
							未使用本金
						</view>
						<view class="">
							<text style="font-size: 20rpx;">￥</text>{{cardData.unused_principal}}
						</view>
					</view>
					<view class="price" v-if="cardData.available_amount">
						<view class="">
							未使用优惠
						</view>
						<view class="">
							<text style="font-size: 20rpx;">￥</text>{{cardData.unused_bonus}}
						</view>
					</view>
					<view class="phone">
						有效期：长期有效
					</view>
				</view>
			</view>
			<view class="cell">
				<view class="title">
					请选择充值金额
				</view>
				<view class="item">
					<view :class="[selectId === item.id ? 'actice' : '']" v-for="(item, index) in itemList" :key="item.id" @click="handleSelect(item, index)">
						{{item.text}}
					</view>
				</view>
				<view class="tip">
					注意：最低充值{{minRechargeAmount}}元
				</view>
			</view>
			<view class="cell" v-if="selectId === 6">
				<view class="title">
					自定义金额
				</view>
				<view class="input">
					<text>¥</text>
					<input placeholder="请输入充值金额" type="number" v-model="params.price" @blur="handleBlur" />
				</view>
				<view class="tip">
					注意：最低充值{{minRechargeAmount}}元
				</view>
			</view>
			<view class="cell">
				<view class="title">
					收货地址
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
						点击添加收货地址
					</view>
					<view class="text">
					</view>
				</view>
			</view>
		</view>
	    <view class="btns">
			<checkbox-group style="display: flex;align-items: center;padding: 0rpx 30rpx;" @change="handleChange">
				<checkbox value="cb" :checked="isChecked.length > 0" color="#fc6e18" style="transform:scale(0.7);" />
				<text @click="toAgreement(6)">同意宝乡通商城储值协议</text>
			</checkbox-group>
			<view :style="{backgroundColor: (isChecked.length > 0 && params.price) ? '#fc6e18' : '#ccc'}" @click="handleCommit">
				确认充值
			</view>
	    </view>
		
		<bc-pay :showPayType.sync="showPayType" :orderPrice="params.price" :orderNo="orderNo" :orderId="orderId" @paySuccess="paySuccess" @payCancel="payCancel"></bc-pay>
	</view>
</template>

<script>
	import {
		userCompanyDeliverAddressList,
		mallValueCardDetail,
		mallServiceOrderCreate,
		mallUserValueCardList,
	} from "@/api/mall.js"
	
	export default {
		data() {
			return {
				statusBarHeight: 0,
				itemList: [
					{id: 1, price: 10000, text: '¥10000'},
					{id: 2, price: 20000, text: '¥20000'},
					{id: 3, price: 30000, text: '¥30000'},
					{id: 4, price: 50000, text: '¥50000'},
					{id: 5, price: 100000, text: '¥100000'},
					{id: 6, price: 0, text: '自定义'},
				],
				isChecked: [],
				addData: {
					address: '',
					name: '',
					phone: ''
				},
				params: {
					service_type: 1,
					service_id: "",
					delivery_type: 3,
					address_id: "",
					pay_type: 1,
					card_id: '',
					price: '',
					note: ""
				},
				minRechargeAmount: '',
				selectId: '',
				orderId: "",
				cardData: {},
				orderNo: '',
				type: false,
				showPayType: false
			}
		},
		onLoad(options) {
			this.params.card_id = options.card_id
			if(options.type){
				this.type = true
			}
			this.getAddressList()
			this.getCardDetail(options.card_id)
		},
		methods: {
			paySuccess(){
				var pages = getCurrentPages();
				var prevPage = pages[pages.length - 2];
				uni.navigateBack({
				    success: () => {
				        setTimeout(() => {
				            prevPage.$vm.sendRechargeSuccess();
				        }, 100);
				    }
				});
   			},
   			payCancel(){
				// 判断是否为商品确定下单页进入
				if(this.type){
					uni.navigateBack()
				}else{
					uni.redirectTo({
						url: '/pages/mall/order/orderDetail?order_id=' + this.orderId
					})
				}
   			},
			handleCommit(){
				if(this.isChecked.length <= 0) {
					uni.$u.toast('请同意下方宝乡通商城储值协议条款');
					return
				}
				if(this.selectId !== 6 && !this.params.price){
					uni.$u.toast('请选择充值金额');
					return
				}
				if(this.selectId === 6 && !this.params.price){
					uni.$u.toast('请填写充值金额');
					return
				}
				if(this.params.price < 0){
					uni.$u.toast(`充值金额需大于0元`);
					return
				}
				if(this.params.price < this.minRechargeAmount){
					uni.$u.toast(`充值金额需大于${this.minRechargeAmount}元`);
					return
				}
				if(!this.params.address_id){
					uni.$u.toast('请填写收货地址');
					return
				}
				mallServiceOrderCreate(this.params).then(res => {
					uni.$u.toast("下单成功");
					this.orderId = res.order_id
					this.orderNo = res.order_no
					
					this.showPayType = true
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleSelect(item, index){
				this.selectId = item.id
				if(item.id === 6){
					this.params.price = ''
				}else{
					this.params.price = item.price
				}
			},
			handleBlur(e){
				this.params.price = Number(e.detail.value).toFixed(0)
			},
			handleChange(e){
				this.isChecked = e.detail.value
			},
			toAgreement(code){
				uni.navigateTo({
					url: '/pages/login/userAgreement?code=' + code
				})
			},
			copyText(text) {
				this.$copyText(text).then(res => {
					uni.$u.toast("复制成功")
				})
			},
			handleSelectAddress() {
				uni.navigateTo({
					url: "/pages/mall/my/address/index?select=" + (this.params.address_id ? this.params.address_id : '-')
				})
			},
			selectAddress(res){
				this.addData.address = res.province + res.city + res.district + res.town + res.address
				this.addData.name = res.name
				this.addData.phone = res.phone
				this.params.address_id = res.id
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
			getCardDetail(id) {
				mallUserValueCardList({
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 10000,
					keyword: "",
					status: 1,
					card_id: this.params.card_id,
					card_type: 2
				}).then(res => {
					if(res.list && res.list.length > 0){
						this.cardData = res.list[0]
						this.minRechargeAmount = res.list[0].value_card.min_recharge_amount
					}else{
						mallValueCardDetail({value_card_id: this.params.card_id}).then(res => {
							this.cardData = res
							this.minRechargeAmount = res.min_recharge_amount
						}).catch(err => {
							uni.$u.toast(err.msg);
						})
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>
<style>
	page {
		background-color: #f6f7f9;
	}
</style>
<style lang="scss">
	.box {
		font-size: 26rpx;
		.content{
			padding: 20rpx 20rpx 200rpx;
			.cardInfo{
				margin-bottom: 20rpx;
				position: relative;
				padding: 15rpx 35rpx;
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
						font-size: 28rpx;
					}
					.phone {
						font-size: 20rpx;
						color: rgba(255, 255, 255, .7);
					}
					.price{
						padding: 5rpx;
						display: flex;
						align-items: center;
						justify-content: space-between;
						text-align: right;
						font-size: 24rpx;
						color: rgba(255, 255, 255, .8);
					}
				}
			}
			.cardInfo::before{
				content: '';
				position: absolute;
				left: -30rpx;
				top: -80rpx;
				width: 150rpx;
				height: 150rpx;
				border-radius: 50%;
				background-color: rgba(255, 255, 255, .3);
			}
			.cardInfo::after{
				content: '';
				position: absolute;
				right: -30rpx;
				bottom: -50rpx;
				width: 150rpx;
				height: 150rpx;
				border-radius: 50%;
				background-color: rgba(255, 255, 255, .3);
			}
			.cell{
				margin-bottom: 20rpx;
				padding: 30rpx 20rpx;
				background-color: #fff;
				border-radius: 15rpx;
				.item{
					display: flex;
					align-items: center;
					justify-content: space-between;
					flex-wrap: wrap;
					view{
						margin-top: 20rpx;
						padding: 12rpx 2rpx;
						width: 30%;
						font-size: 24rpx;
						text-align: center;
						border: 1rpx solid #e5e5e5;
						border-radius: 15rpx;
					}
				}
				.input{
					margin-top: 20rpx;
					padding: 20rpx;
					display: flex;
					align-items: center;
					border: 1rpx solid #e5e5e5;
					border-radius: 15rpx;
					text{
						margin-right: 20rpx;
					}
				}
				.tip{
					margin-top: 10rpx;
					font-size: 22rpx;
					color: #fc6e18;
				}
				.actice{
					border: 1rpx solid #fc6e18 !important;
					color: #fc6e18;
				}
				.items{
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
					padding: 10rpx;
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
		}
		.btns {
			padding: 10rpx 0rpx 20rpx;
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;
		
			view {
				margin: 0 auto;
				margin-top: 10rpx;
				width: 90%;
				height: 80rpx;
				line-height: 80rpx;
				text-align: center;
				background-color: #ccc;
				color: #fff;
				font-size: 26rpx;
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
	}
</style>