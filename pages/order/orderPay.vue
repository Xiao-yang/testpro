<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="付款" :showBack="true"></bc-title>
		<view class="cell">
			<u--form labelPosition="left" :model="payData" ref="uForm" labelAlign="left">
				<u-form-item labelWidth="250rpx" label="开单总金额:" prop="payData.pay_price" borderBottom ref="item1">
					<u--input disabled v-model="salePrice" border="none"></u--input>
				</u-form-item>
				<u-form-item labelWidth="250rpx" label="已支付金额:" prop="payData.pay_type" borderBottom ref="item1">
					<u--input disabled v-model="payPrice" border="none"></u--input>
				</u-form-item>
				<u-form-item :required="true" labelWidth="250rpx" label="待付款金额:" prop="payData.pay_price"
					borderBottom ref="item1">
					<u--input type="number" v-model="payData.pay_price" border="none" placeholder="请输入付款金额"></u--input>
				</u-form-item>
				<u-form-item labelWidth="250rpx" label="备注:" prop="payData.pay_note" borderBottom ref="item1">
					<u--textarea confirmType="done" v-model="payData.pay_note" placeholder="请输入备注" border="none"
						:autoHeight="true"></u--textarea>
				</u-form-item>
			</u--form>
			<u-cell @click="handleClick1" title="选择支付类型" :isLink="true" arrow-direction="right"
				:value="payType"></u-cell>
			<view class="btn" @click="handleAdd">
				保存
			</view>
		</view>
		<view class="list" v-if="payList.length > 0">
			<view class="title">
				付款记录
			</view>
			<view class="item" v-for="item in payList" :key="item.order_pay_id">
				<view class="">
					<text>付款金额:</text>{{item.pay_amount}}
				</view>
				<view class="">
					<text>付款方式:</text> {{item.pay_type_info}}支付
				</view>
				<view class="">
					<text>付款日期:</text>
					{{item.c_time}}
				</view>
				<view class="">
					<text>备注:</text> {{item.pay_note}}
				</view>
			</view>
		</view>
		<u-picker keyName="warehouse_name" @cancel="showpicker = false" @confirm="handleConfirm1" :show="showpicker"
			:columns="columns" :closeOnClickOverlay="true" @close="showpicker = false"></u-picker>
	</view>
</template>

<script defer>
	import {
		payOrderCreate,
		payOrderList
	} from "@/api/user.js"
	export default {
		data() {
			return {
				showpicker: false,
				payData: {
					order_id: "",
					pay_type: "", //  1 微信支付 2 支付宝支付 3 银行卡支付 4现金支付 5 其他方式
					pay_price: 0,
					pay_note: ""
				},
				params: {
					order_id: "",
					pay_type: 0,
					desc: "",
					order_by: "",
					page: 1,
					size: 20
				},
				payList: [],
				salePrice: '',
				payPrice: '',
				nonPayPrice: '',
				columns: [
					['现金支付', '微信支付', '支付宝支付', '银行卡支付', '其他方式']
				],
				payType: '现金支付'
			}
		},
		onLoad(options) {
			this.payData.order_id = options.orderId
			this.params.order_id = options.orderId
			this.salePrice = options.salePrice
			this.payPrice = options.payPrice
			this.nonPayPrice = Number((Number(this.salePrice) - Number(this.payPrice)).toFixed(2))
			this.payData.pay_price = Number((Number(this.salePrice) - Number(this.payPrice)).toFixed(2))
			this.getPayList()
		},
		methods: {
			handleAdd() {
				if (this.payType === '微信支付') {
					this.payData.pay_type = 1
				}
				if (this.payType === '支付宝支付') {
					this.payData.pay_type = 2
				}
				if (this.payType === '银行卡支付') {
					this.payData.pay_type = 3
				}
				if (this.payType === '现金支付') {
					this.payData.pay_type = 4
				}
				if (this.payType === '其他方式') {
					this.payData.pay_type = 5
				}
				if(Number(this.payData.pay_price) < 0){
					uni.$u.toast('待付款金额不能小于0');
					return
				}
				if(Number(this.payData.pay_price) > Number(this.nonPayPrice)){
					uni.$u.toast('待付款金额不能大于' + this.nonPayPrice);
					return
				}
				payOrderCreate(this.payData).then(res => {
					uni.$u.toast('保存成功!');
					setTimeout(() => {
						var pages = getCurrentPages();
						var prevPage = pages[pages.length - 2]; //上一个页面
						prevPage.$vm.sendPay('123'); // sendValue是A页面自定义的方法
						uni.navigateBack()
					}, 500)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleClick1() {
				this.showpicker = true
			},
			handleConfirm1(e) {
				this.showpicker = false
				this.payType = e.value[0]
			},
			getPayList() {
				payOrderList(this.params).then(res => {
					this.payList = res.list
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		padding-top: 1rpx;
		background-color: #f8f8f8;
		height: 100%;
		box-sizing: border-box;

		.cell {
			margin-top: 1rpx;
			padding: 0rpx 20rpx 20rpx 40rpx;
			background-color: #fff;
			box-sizing: border-box;

			/deep/ .u-cell__body {
				padding: 20rpx 0rpx !important;
			}

			.btn {
				margin: 0 auto;
				margin-top: 30rpx;
				width: 600rpx;
				height: 80rpx;
				background-color: #6cd12d;
				font-size: 25rpx;
				color: #fff;
				text-align: center;
				line-height: 80rpx;
			}
		}

		.list {
			padding: 10rpx 20rpx;
			margin-top: 20rpx;
			width: 100%;
			background-color: #fff;
			font-size: 26rpx;
			color: #333;
			box-sizing: border-box;

			.title {
				padding-bottom: 10rpx;
				border-bottom: 1rpx solid #f8f8f8;
				box-sizing: border-box;
			}

			.item {
				padding: 10rpx 0rpx;
				box-sizing: border-box;
				border-bottom: 1rpx solid #f8f8f8;

				view {
					margin: 5rpx 0rpx;

					text {
						display: inline-block;
						width: 200rpx;
					}
				}
			}
		}
	}
	/deep/ .u-form-item__body__left__content__label{
		font-size: 26rpx;
	}
	/deep/ .uni-input-input{
		font-size: 24rpx;
	}
	/deep/ .input-placeholder{
		font-size: 24rpx;
	}
	/deep/ .u-cell__title-text{
		font-size: 26rpx;
	}
	/deep/ .uni-textarea-textarea{
		font-size: 22rpx;
	}
	/deep/ .u-cell__value{
		font-size: 24rpx;
	}
</style>