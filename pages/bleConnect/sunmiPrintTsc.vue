<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="content">
		<bc-title title="标签打印" :showBtn="true" :showBack="true" rightBtn="批量打印" @rightClick="handleGo"></bc-title>
		<view class="cell">
			<view v-for="(item,index) in cell1" :key="index"
				:class="[index == Index ? 'active' : '','item']" @click="handleClick(index)">
				{{item}}
			</view>
		</view>
		<view class="label" v-if="isShow">
			<view class="check" v-show="Index !== 0">
				<view class="check_item">
					<view class="name">
						选择要打印的字段
					</view>
					<view class="check_box">
						<u-checkbox-group v-model="checkboxValue2" placement="column" @change="checkboxChange1">
							<u-checkbox :customStyle="{marginBottom: '8px'}" v-for="(item, index) in checkboxList2" :key="index"
								:label="item.label" :name="item.name">
							</u-checkbox>
						</u-checkbox-group>
					</view>
				</view>
				<view class="check_item">
					<view class="name">
						选择要打印的条码类型
					</view>
					<view class="check_box">
						<u-radio-group placement="column" v-model="codeType" @change="handleChangeRadio">
							<u-radio :disabled="goodsData.length === 1 && !goodsData[0].goods_code" style="margin-bottom: 20rpx;" shape="square" label="商品条码" :name="1"></u-radio>
							<u-radio :disabled="goodsData.length === 1 && !goodsData[0].goods_self_code" style="margin-bottom: 20rpx;" shape="square" label="商品自编码" :name="2"></u-radio>
							<u-radio :disabled="!goodsData[0].goods_qrcode && !goodsData[0].goods_code && !goodsData[0].goods_self_code" style="margin-bottom: 20rpx;" shape="square" label="商品二维码" :name="3"></u-radio>
						</u-radio-group>
					</view>
				</view>
			</view>
			<view class="check" v-show="Index === 0">
				<view class="check_item">
					<view class="name">
						选择要打印的字段
					</view>
					<view class="check_box">
						<u-checkbox-group v-model="checkboxValue3" placement="column" @change="checkboxChange2">
							<u-checkbox :customStyle="{marginBottom: '8px'}" label="零售价" name="1">
							</u-checkbox>
						</u-checkbox-group>
					</view>
				</view>
				<view class="check_item">
					<view class="name">
						选择要打印的条码类型
					</view>
					<view class="check_box">
						<u-radio-group placement="column" v-model="codeType" @change="handleChangeRadio">
							<u-radio :disabled="goodsData.length === 1 && !goodsData[0].goods_code" style="margin-bottom: 20rpx;" shape="square" label="商品条码" :name="1"></u-radio>
							<u-radio :disabled="goodsData.length === 1 && !goodsData[0].goods_self_code" style="margin-bottom: 20rpx;" shape="square" label="商品自编码" :name="2"></u-radio>
							<!-- <u-radio :disabled="!goodsData[0].goods_qrcode && !goodsData[0].goods_code && !goodsData[0].goods_self_code" style="margin-bottom: 20rpx;" shape="square" label="商品二维码" :name="3"></u-radio> -->
						</u-radio-group>
					</view>
				</view>
			</view>
			<view class="print_sum">
				<view class="sum">
					打印模板: 已选择 
				    <text>{{goodsData.length}}</text> 
				    件商品
			    </view>
				<view class="sum">
					每个商品打印: <input type="number" v-model="printSum" @input="handleInput" /> 张
				</view>
			</view>
			<view class="item" v-if="Index === 0">
				<view class="name bc-line-2">
					{{goodsData[0].goods_name}}
				</view>
				<view class="price" v-show="isPrice1">
					零售价(元): {{goodsData[0].goods_sale_price}}
				</view>
				<view class="code">
					<view class="">
						<BarCode1 ref="qrcode" onval :val="brCode" :load-make="true"></BarCode1>
					</view>
				</view>
			</view>
			<view class="item1" v-if="Index === 1">
				<view class="name bc-line-2" v-show="isName">
					{{goodsData[0].goods_name}}
				</view>
				<view class="price" v-show="isBrand">
					品牌: {{goodsData[0].goods_brand ? goodsData[0].goods_brand : ''}}
				</view>
				<view class="name" v-show="isPrice">
					零售价(元): {{goodsData[0].goods_sale_price}}
				</view>
				<view class="name" v-show="isCost">
					进货价(元): {{goodsData[0].goods_cost_price}}
				</view>
				<view class="name bc-line-1" v-show="isType">
					类别: {{goodsData[0].goods_category}}
				</view>
				<view class="code">
					<view class="" v-if="isQr">
						<QrCode1 ref="qrcode" onval
							:val="goodsData[0].goods_qrcode ? goodsData[0].goods_qrcode : goodsData[0].goods_code ? goodsData[0].goods_code : goodsData[0].goods_self_code" :size="100"
							:load-make="true"></QrCode1>
					</view>
					<view class="" v-else>
						<BarCode2 ref="qrcode" :onval="true" :val="brCode" :load-make="true"></BarCode2>
					</view>
				</view>
			</view>
			<view class="item2" v-if="Index === 2">
				<view class="name bc-line-2" v-show="isName">
					{{goodsData[0].goods_name}}
				</view>
				<view class="price" v-show="isBrand">
					品牌: {{goodsData[0].goods_brand ? goodsData[0].goods_brand : ''}}
				</view>
				<view class="name" v-show="isPrice">
					零售价(元): {{goodsData[0].goods_sale_price}}
				</view>
				<view class="name" v-show="isCost">
					进货价(元): {{goodsData[0].goods_cost_price}}
				</view>
				<view class="name bc-line-1" v-show="isType">
					类别: {{goodsData[0].goods_category}}
				</view>
				<view class="code">
					<view class="" v-if="isQr">
						<QrCode2 ref="qrcode" onval
							:val="goodsData[0].goods_qrcode ? goodsData[0].goods_qrcode : goodsData[0].goods_code ? goodsData[0].goods_code : goodsData[0].goods_self_code" :size="170"
							:load-make="true"></QrCode2>
					</view>
					<view class="" v-else>
						<BarCode ref="qrcode" onval :val="brCode" :load-make="true"></BarCode>
					</view>
				</view>
			</view>
			<view class="tip" v-if="tip">
				<text style="color: red;">提示: {{tip}}</text>
			</view>
		</view>
		<view class="btn" @tap="labelTest" v-if="isShow">
			打印标签
		</view>
		<view class="btn" style="background-color: #ff968c;" @tap="handleReconnect" v-else>
			连接打印
		</view>
	</view>
</template>

<script>
	const Sunmi = uni.requireNativePlugin('Sunmi-Print-Inner')
	var tsc = require("../../util/ble/tsc.js");
	var esc = require("../../util/ble/esc.js");
	var encode = require("../../util/ble/encoding.js");

	import BarCode from '@/components/tki-barcode/tki-barcode.vue'
	import BarCode1 from '@/components/tki-barcode/tki-barcode1.vue'
	import BarCode2 from '@/components/tki-barcode/tki-barcode2.vue'
	import QrCode from '@/components/tki-qrcode/tki-qrcode.vue'
	import QrCode1 from '@/components/tki-qrcode/tki-qrcode1.vue'
	import QrCode2 from '@/components/tki-qrcode/tki-qrcode2.vue'

	import {
		mapState
	} from 'vuex';
	export default {
		components: {
			BarCode,
			BarCode1,
			BarCode2,
			QrCode,
			QrCode1,
			QrCode2,
		},
		data() {
			return {
				checkboxValue1: ['one'],
				checkboxValue2: ['one'],
				checkboxValue3: [],
				checkboxList2: [{
						label: '商品名称',
						name: 'one',
					},
					{
						label: '商品品牌',
						name: 'five',
					},
					{
						label: '零售价',
						name: 'two',
					},
					{
						label: '进货价',
						name: 'six',
					},
					{
						label: '商品类型',
						name: 'three',
					},
					// {
					// 	label: '二维码',
					// 	name: 'four',
					// }
				],
				codeType: 1,
				qrcode: '1234567899874563',
				cell1: [
					'30*20标签打印机',
					'40*30标签打印机',
					'60*40标签打印机'
				],
				Index: 0,
				looptime: 0,
				currentTime: 1,
				lastData: 0,
				oneTimeData: 0,
				canvasWidth: 300,
				canvasHeight: 300,
				imageSrc: '',
				// imageSrc: 'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20234409/16968302461579543238',// 可以打印
				buffSize: [],
				buffIndex: 0,
				printNum: [],
				printNumIndex: 0,
				printerNum: 1,
				currentPrint: 1,
				isReceiptSend: false,
				isLabelSend: false,
				orderData: {},
				type: '',
				goodsData: [],
				isShow: true,
				company_name: uni.getStorageSync('userInfo').user_company_name,
				user_mobile: uni.getStorageSync('userInfo').user_mobile,
			    // 控制打印标签
				isName: true,
				isType: false,
				isPrice: false,
				isQr: false,
				isBrand: false,
				isCost: false,
				isPrice1: false,
				blName: true,
				tip: '',
				brCode: '',
				printSum: 1
			};
		},
		onLoad(options) {
			// 打印标签
			if(options.batchPrint){
				this.goodsData = JSON.parse(decodeURIComponent(options.batchPrint.replace(/%/g, '%25')))
				this.goodsData[0].goods_code ? this.codeType = 1 : this.codeType = 2
				this.Index = 1
				this.brCode = this.goodsData[0].goods_code ? this.goodsData[0].goods_code : this.goodsData[0].goods_self_code
				return
			}
			if (options.goodsObj) {
				this.goodsData = [JSON.parse(decodeURIComponent(options.goodsObj.replace(/%/g, '%25')))]
				this.goodsData[0].goods_code ? this.codeType = 1 : this.codeType = 2
				this.Index = 1
				this.brCode = this.goodsData[0].goods_code ? this.goodsData[0].goods_code : this.goodsData[0].goods_self_code
			}
		},
		onReady() {
			// 1.连接打印机
			this.handleReconnect()
		},
		methods: {
			sendPrintData(DATA, SUM){
				this.goodsData = DATA
			},
			handleGo(){
				uni.navigateTo({
					url: `/pages/sendCommand/batchPrint?type=send&goodsData=` + encodeURIComponent(JSON.stringify(this.goodsData))
				})
			},
			handleInput(e){
				console.log(e, 12);
				if(e.detail.value < 1){
					uni.$u.toast('打印张数不能小于1')
				}
				if(e.detail.value > 20){
					uni.$u.toast('打印张数不能大于20')
				}
				// this.printSum = parseInt(this.printSum)
			},
			handleReconnect(){
				Sunmi.connect(res => {
					if(res.connect == "hello"){
						this.isShow = true
						uni.$u.toast('打印机连接成功')
						Sunmi.getPrinterType(result => {
						    if(result.type !== 'label'){
							    uni.$u.toast('打印机类型不是标签打印机，请检查！')
						    }else{
							    console.log('类型正确');
						    }
						})
					}else{
						uni.$u.toast('打印机连接失败，请重试')
					}
				})
			},
			checkboxChange(n) {
				this.checkboxValue1 = n
			},
			handleChangeRadio(n){
				if(n === 1){
					this.brCode = this.goodsData[0].goods_code
					this.isQr = false
				}else if(n === 2){
					this.brCode = this.goodsData[0].goods_self_code
					this.isQr = false
				}else{
					this.isQr = true
				}
				this.test()
			},
			checkboxChange1(n) {
				this.checkboxValue2 = n
				this.checkboxValue2.find(item => item === 'one') ? this.isName = true : this.isName = false
				this.checkboxValue2.find(item => item === 'two') ? this.isPrice = true : this.isPrice = false
				this.checkboxValue2.find(item => item === 'three') ? this.isType = true : this.isType = false
				// this.checkboxValue2.find(item => item === 'four') ? this.isQr = true : this.isQr = false
				this.checkboxValue2.find(item => item === 'five') ? this.isBrand = true : this.isBrand = false
				this.checkboxValue2.find(item => item === 'six') ? this.isCost = true : this.isCost = false
				
				// 提示
				if(this.Index === 1){
					let Index = this.checkboxValue2.findIndex(item => item === 'one')
					if(Index !== -1){
						let newArr = this.checkboxValue2.filter(item => item !== 'four')
						if(this.goodsData[0].goods_name.length > 10){
							if(newArr.length > 3){
								uni.$u.toast('打印字段过多，可能无法正常打印');
							}
						}else{
							if(newArr.length > 4){
								uni.$u.toast('打印字段过多，可能无法正常打印');
							}
						}
					}
				}
				if(this.Index === 2){
					let Index = this.checkboxValue2.findIndex(item => item === 'one')
					if(Index !== -1){
						let newArr = this.checkboxValue2.filter(item => item !== 'four')
						if(this.goodsData[0].goods_name.length > 14){
							if(newArr.length > 3){
								uni.$u.toast('打印字段过多，可能无法正常打印');
							}
						}else{
							if(newArr.length > 4){
								uni.$u.toast('打印字段过多，可能无法正常打印');
							}
						}
					}
				}
				this.test()
			},
			test(){
				if(this.Index === 0){
					this.tip = ''
					return
				}
				let I = this.checkboxValue2.findIndex(item => item === 'four')
				if(I === -1) {
					if(this.Index === 1){
						if(this.codeType === 1){
							if(this.goodsData[0].goods_code.length > 17){
								this.tip = '商品条码长度超出19位，将导致条码无法完整打印'
							}else{
								this.tip = ''
							}
						}else if(this.codeType === 2){
							if(this.goodsData[0].goods_self_code.length > 17){
								this.tip = '商品自编码长度超出19位，将导致条码无法完整打印'
							}else{
								this.tip = ''
							}
						}else{
							this.tip = ''
						}
					}
					if(this.Index === 2){
						if(this.codeType === 1){
							if(this.goodsData[0].goods_code.length > 30){
								this.tip = '商品条码长度超出30位，将导致条码无法完整打印'
							}else{
								this.tip = ''
							}
						}else if(this.codeType === 2){
							if(this.goodsData[0].goods_self_code.length > 30){
								this.tip = '商品自编码长度超出30位，将导致条码无法完整打印'
							}else{
								this.tip = ''
							}
						}else{
							this.tip = ''
						}
					}
					return
				}
			},
			checkboxChange2(n){
				this.checkboxValue3 = n
				this.checkboxValue3.find(item => item === '1') ? this.isPrice1 = true : this.isPrice1 = false
			},
			handleClick(index) {
				this.Index = index
				this.test()
			},
			//标签测试
			labelTest() {
				if(this.printSum < 1){
					uni.$u.toast('打印张数不能小于1')
					return
				}
				if(this.printSum > 20){
					uni.$u.toast('打印张数不能大于20')
					return
				}
				// uni.showLoading({
				// 	title: '正在打印...',
				// })
				let that = this;
				let command = tsc.jpPrinter.createNew()
				let code = ''
				
				if (this.Index === 0) {
					this.goodsData.forEach(item =>{
						for(let i = 0; i < parseInt(this.printSum); i++){
							Sunmi.labelLocate()
							Sunmi.printText({
							    text: item.goods_name.slice(0, 9),
							    align:0,
							    size:26,
							    compact:true,
							})
							let code = ''
							if(this.codeType === 1){
								code = item.goods_code ? item.goods_code : item.goods_self_code ? item.goods_self_code : item.goods_qrcode
							}else{
								code = item.goods_self_code ? item.goods_self_code : item.goods_code ? item.goods_code : item.goods_qrcode
							}
							if(this.isPrice1){
								Sunmi.printText({
								    text: '零售价(元):' + item.goods_sale_price,
								    align:0,
								    size:26,
								    compact:true,
								})
								Sunmi.printBarCode({
								    text: code,
								    symbolgy:8,
								    height:65,
								    width:1.6,
								    hri:2,
								    align:0
								})
							}else{
								Sunmi.printBarCode({
								    text: code,
								    symbolgy:8,
								    height:65,
								    width:1.6,
								    hri:2,
								    align:0
								})
							}
							Sunmi.labelOutput()
						}
					})
				} else if (this.Index === 1) {
					this.goodsData.forEach(item =>{
						for(let i = 0; i < parseInt(this.printSum); i++){
							Sunmi.labelLocate()
							// 名称存在
							if(this.isName){
								if (item.goods_name.length > 10) {
									Sunmi.printText({
									    text: item.goods_name.slice(0, 10),
									    align:0,
									    size:26,
									    compact:true,
									})
									Sunmi.printText({
									    text: item.goods_name.slice(10, 24),
									    align:0,
									    size:26,
									    compact:true,
									})
								}else{
									Sunmi.printText({
									    text: item.goods_name.slice(0, 10),
									    align:0,
									    size:26,
									    compact:true,
									})
								}
							}
							this.checkboxValue2.forEach(check_item =>{
								if(check_item === 'two'){
									Sunmi.printText({
									    text: '零售价(元):' + item.goods_sale_price,
									    align:0,
									    size:26,
									    compact:true,
									})
								}else if(check_item === 'five'){
									Sunmi.printText({
									    text: item.goods_brand ? ('品牌:' + item.goods_brand.slice(0, 12)) : '品牌:',
									    align:0,
									    size:26,
									    compact:true,
									})
								}else if(check_item === 'six'){
									Sunmi.printText({
									    text: '进货价(元):' + item.goods_cost_price,
									    align:0,
									    size:26,
									    compact:true,
									})
								}else if(check_item === 'three'){
									Sunmi.printText({
									    text: item.goods_category ? ('类别:' + item.goods_category.slice(0, 10)) : '类别:',
									    align:0,
									    size:26,
									    compact:true,
									})
								}
							})
							let code = ''
							if(this.codeType === 1){
								code = item.goods_code ? item.goods_code : item.goods_self_code ? item.goods_self_code : item.goods_qrcode
							}else{
								code = item.goods_self_code ? item.goods_self_code : item.goods_code ? item.goods_code : item.goods_qrcode
							}
							if(this.isQr){
								Sunmi.printQrCode({
								    text: item.goods_qrcode ? item.goods_qrcode : item.goods_code ? item.goods_code : this.goodsData[0].goods_self_code,
								    size: 5,
								    errorlevel:0,
								    align:0
								})
							}else{
								Sunmi.printBarCode({
								    text: code,
								    symbolgy:8,
								    height:70,
								    width:1.5,
								    hri:2,
								    align:0
								})
							}
							Sunmi.labelOutput()
						}
					})
				} else {
					this.goodsData.forEach(item =>{
						for(let i = 0; i < parseInt(this.printSum); i++){
							Sunmi.labelLocate()
							// 名称存在
							if(this.isName){
								if (item.goods_name.length > 14) {
									Sunmi.printText({
									    text: item.goods_name.slice(0, 14),
									    align:0,
									    size:26,
									    compact:true,
									})
									Sunmi.printText({
									    text: item.goods_name.slice(14, 28),
									    align:0,
									    size:26,
									    compact:true,
									})
								}else{
									Sunmi.printText({
									    text: item.goods_name.slice(0, 14),
									    align:0,
									    size:26,
									    compact:true,
									})
								}
							}
							this.checkboxValue2.forEach(check_item =>{
								if(check_item === 'two'){
									Sunmi.printText({
									    text: '零售价(元):' + item.goods_sale_price,
									    align:0,
									    size:26,
									    compact:true,
									})
								}else if(check_item === 'five'){
									Sunmi.printText({
									    text: item.goods_brand ? ('品牌:' + item.goods_brand.slice(0, 12)) : '品牌:',
									    align:0,
									    size:26,
									    compact:true,
									})
								}else if(check_item === 'six'){
									Sunmi.printText({
									    text: '进货价(元):' + item.goods_cost_price,
									    align:0,
									    size:26,
									    compact:true,
									})
								}else if(check_item === 'three'){
									Sunmi.printText({
									    text: item.goods_category ? ('类别:' + item.goods_category.slice(0, 10)) : '类别:',
									    align:0,
									    size:26,
									    compact:true,
									})
								}
							})
							let code = ''
							if(this.codeType === 1){
								code = item.goods_code ? item.goods_code : item.goods_self_code ? item.goods_self_code : item.goods_qrcode
							}else{
								code = item.goods_self_code ? item.goods_self_code : item.goods_code ? item.goods_code : item.goods_qrcode
							}
							if(this.isQr){
								Sunmi.printQrCode({
								    text: item.goods_qrcode ? item.goods_qrcode : item.goods_code ? item.goods_code : item.goods_self_code,
								    size: 5,
								    errorlevel:0,
								    align:0
								})
							}else{
								Sunmi.printBarCode({
								    text: code,
								    symbolgy:8,
								    height:60,
								    width:2,
								    hri:2,
								    align:0
								})
							}
							Sunmi.labelOutput()
						}
					})
				}
			    
			}
		}
	}
</script>

<style lang="less" scoped>
	.input {
		text-align: top;
		width: 90%;
		height: 150px;
		margin-left: 4%;
		margin-right: 4%;
		margin-top: 10px;
		margin-bottom: 12px;
		border: 1px solid slategray;
	}

	.receiver_info_scroll_view {
		width: 90%;
		height: 200px;
		margin-left: 4%;
		margin-right: 4%;
		margin-top: 10px;
		margin-bottom: 25px;
		border: 1px solid black;
	}

	.result {
		width: 90%;
		height: 150px;
		border: 1px solid black;
		margin-left: 4%;
		margin-bottom: 4%;
		margin-top: 5%;
	}

	button {
		width: 90%;
		margin-left: 5%;
		margin-right: 5%;
	}

	.switch {
		float: right;
		margin-right: 20px;
		margin-bottom: 16px;
	}

	text {
		color: #fff;
		display: block;
	}

	input {
		color: gainsboro;
		float: left;
	}

	.v_net_ssid {
		width: 100%;
		background: #fff;
	}

	.v_net_passw {
		width: 100%;
		background: antiquewhite;
	}

	.swiper {
		width: 100%;
		height: 100%;
	}

	.content {
		padding-bottom: 300rpx;
		background-color: #f8f8f8;
		height: 100vh;
		overflow-y: scroll;

		.cell {
			display: flex;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;

			.item {
				padding: 20rpx;
				text-align: center;
				box-sizing: border-box;
				font-size: 26rpx;
				border-right: 1rpx solid #f8f8f8;
			}
		}

		.ticket {
			padding: 0rpx 20rpx;
			margin-top: 20rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			width: 100%;
			box-sizing: border-box;
            
			.check{
				padding: 20rpx 0rpx;
				box-sizing: border-box;
			}
			
			.item {
				padding: 30rpx;
				background-color: #fff;
				width: 500rpx;
				box-sizing: border-box;

				.goods {
					padding: 10rpx 0rpx;
					box-sizing: border-box;
					border-top: 1rpx dashed #333;
				}

				.title {
					text-align: center;
					font-size: 26rpx;
					font-weight: bold;
					line-height: 50rpx;
				}

				.text {
					font-size: 24rpx;
					line-height: 40rpx;
					/deep/ .u-upload__button{
						width: 400rpx !important;
						height: 50rpx !important;
						margin: 0rpx !important;
					}
				}
				.body{
					margin-top:40rpx;
					.close{
						color: red;
						font-size: 26rpx;
						text-align: right;
					}
				}
				.upload{
					margin-top: 40rpx;
				}
			}
			.tip {
				padding: 20rpx;
				color: #8b8b8b;
				font-size: 24rpx;
				box-sizing: border-box;
			}
		}

		.label {
			padding: 0rpx 20rpx;
			margin-top: 20rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			width: 100%;
			box-sizing: border-box;
			font-size: 24rpx;
			.check{
				padding: 20rpx 0rpx;
				box-sizing: border-box;
				width: 100%;
				display: flex;
				justify-content: space-around;
				.check_item{
					width: 50%;
					.name{
						text-align-last: left;
						font-size: 26rpx;
					}
					.check_box{
						padding: 20rpx 30rpx;
						box-sizing: border-box;
					}
				}
			}
            .print_sum{
            	margin: 10rpx 0rpx 0rpx;
            	width: 70%;
            	font-size: 26rpx;
            	
            	.sum{
            		margin-bottom: 10rpx;
            		display: flex;
            		text{
            			margin: 0rpx 20rpx;
            			color: red;
            		}
            		input{
            			margin: 0rpx 20rpx;
            			flex: 1;
            			text-align: center;
            			color: red;
            			border-bottom: 1rpx solid #fff;
            		}
            	}
            }
			.item {
				padding: 15rpx;
				width: 60%;
				background-color: #fff;
				border-radius: 10rpx;
				box-sizing: border-box;

				.name {
					margin-bottom: 5rpx;
				}
				.price{
					margin-bottom: 5rpx;
				}

				.code {
					width: 100%;
					display: flex;

					view:nth-child(1) {
						flex: 1;
						height: 100rpx;
					}
				}
			}

			.item1 {
				padding: 15rpx 10rpx 15rpx 20rpx;
				width: 70%;
				background-color: #fff;
				border-radius: 10rpx;
				box-sizing: border-box;

				.name {
					margin-bottom: 5rpx;
				}

				.code {
					display: flex;

					view:nth-child(1) {
						margin-right: 10rpx;
						// width: 100rpx;
						height: 130rpx;
					}

					view:nth-child(2) {
						flex: 1;
						height: 100rpx;
					}
				}
			}

			.item2 {
				padding: 15rpx 10rpx 15rpx 20rpx;
				width: 95%;
				background-color: #fff;
				border-radius: 10rpx;
				box-sizing: border-box;
				overflow: hidden;

				.name {
					margin-bottom: 5rpx;
				}

				.code {
					display: flex;

					view:nth-child(1) {
						margin-right: 10rpx;
						// width: 170rpx;
						height: 170rpx;
					}

					view:nth-child(2) {
						flex: 1;
						height: 100rpx;
					}
				}
			}

			.tip {
				padding: 20rpx;
				color: #8b8b8b;
				font-size: 26rpx;
				box-sizing: border-box;
			}
		}

		.btn {
			position: fixed;
			left: 50%;
			bottom: 80rpx;
			transform: translate(-50%, 0);
			width: 200rpx;
			height: 200rpx;
			border-radius: 50%;
			font-size: 26rpx;
			text-align: center;
			line-height: 200rpx;
			background-color: #68BAEA;
			color: #fff;
		}

		.active {
			color: #68BAEA;
		}
		
	}
</style>