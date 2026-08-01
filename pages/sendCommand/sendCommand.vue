<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="content">
		<bc-title title="打印" :showBtn="true" :showBack="true" rightBtn="批量打印" @rightClick="handleGo"></bc-title>
		<view class="cell">
			<view v-for="(item,index) in isShow ? cell : cell1" :key="index"
				:class="[index == Index ? 'active' : '','item']" @click="handleClick(index)">
				{{item}}
			</view>
		</view>
		<view class="ticket" v-if="isShow">
			<view class="check">
				<u-checkbox-group v-model="checkboxValue1" placement="row" @change="checkboxChange">
					<u-checkbox :customStyle="{marginBottom: '8px'}" v-for="(item, index) in checkboxList1" :key="index"
						:label="item.label" :name="item.name">
					</u-checkbox>
				</u-checkbox-group>
			</view>
			<view class="check" v-if="type === 'sales'">
				<u-checkbox-group v-model="usePrompt" placement="row">
					<u-checkbox label="打印农药使用提示" :name="1"></u-checkbox>
				</u-checkbox-group>
			</view>
			<view class="item" :style="{'width': Index === 0 ? '500rpx' : '100%'}">
				<view class="title">
					{{company_name}}{{this.type === 'sales' ? '销售单' : '进货单'}}
				</view>
				<view class="text">
					单号: {{orderData.order_code}}
				</view>
				<view class="text">
					开单日期: {{orderData.c_time}}
				</view>
				<view class="text">
					{{this.type === 'sales' ? `客户名称: ${this.orderData.customer_name}` : `供应商名称: ${ this.orderData.supplier_name}`}}
				</view>
				<view class="text">
					{{this.type === 'sales' ? `客户电话: ${this.orderData
				    .customer_phone}` : `供应商电话: ${ this.orderData.supplier_phone}`}}
				</view>
				<view class="text">
					<view class="">
						公司名称: {{company_name}}
					</view>
				</view>
				<view class="text">
					公司地址: {{user_mobile}}
				</view>
				<!-- 商品 -->
				<view class="goods" v-for="(item,index) in orderData.goods_list" :key="index"
					:style="{'border-bottom': orderData.goods_list.length == (index +1) ? '1rpx dashed #333' : ''}">
					<view class="text">
						商品{{index + 1}}
					</view>
					<view class="text">
						商品名称: {{item.goods_name}}
					</view>
					<view class="text">
						施用作物或场地: {{item.goods_crop ? item.goods_crop : ''}}
					</view>
					<view class="text">
						商品规格: {{item.goods_unit}}{{item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : ''}} x {{item.goods_unit_scale + item.goods_spec}}
					</view>
					<view class="text">
						商品数量: {{item.goods_count}}
					</view>
					<view class="text">
						商品单价: {{item.goods_price}}
					</view>
					<view class="text">
						商品总价: {{item.goods_total_price}}
					</view>
				</view>
				<view class="text">
					总数量: {{orderData.order_goods_count}}
				</view>
				<view class="text">
					总金额(元): {{orderData.order_origin_price}}
				</view>
				<view class="text">
					折扣(%): {{orderData.discount_percent}}
				</view>
				<view class="text">
					实际总金额(元): {{orderData.order_sale_price}}
				</view>
				<view class="text">
					已付金额(元): {{orderData.order_pay_price}}
				</view>
				<view class="text">
					备注: {{orderData.order_info}}
				</view>
				<view class="text">
					经办人: 
				</view>
				<view class="text">
					收货人: 
				</view>
				<view class="upload" v-show="blName && !imageSrc">
					<view style="font-size: 24rpx;margin-bottom: 10rpx;">
						点击上传公司公章
					</view>
					<u-upload :multiple='false' :size-type="['original']"
						 @afterRead="beforeUpload" :show-upload-list="false" :show-tips="false" custom-btn
						:max-count="1">
					</u-upload>
				</view>
				<view class="body" v-show="blName && imageSrc">
					<view class="close" @click="handleCloseImg">
						删除公章
					</view>
					<view>
						<canvas canvas-id='edit_area_canvas'
							:style="{width:canvasWidth+'px',height:canvasHeight+'px'}"></canvas>
					</view>
				</view>
				<view class="text" v-if="type === 'sales' && usePrompt.length > 0">
					请严格按照农药标签使用
				</view>
				<view class="text" v-if="type === 'sales' && usePrompt.length > 0">
					范围使用农药
				</view>
			</view>
			<view class="tip">
				提示: 正在使用(ESC指令)请确保您的打印机切换到了ESC指令模式! 
			</view>
		</view>
		<view class="label" v-else>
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
					<!-- <view class="" v-if="isQr">
						<QrCode1 ref="qrcode" onval
							:val="goodsData[0].goods_qrcode ? goodsData[0].goods_qrcode : goodsData[0].goods_code ? goodsData[0].goods_code : goodsData[0].goods_self_code" :size="100"
							:load-make="true"></QrCode1>
					</view> -->
					<view class="">
						<BarCode2 ref="qrcode" :onval="true" :val="brCode" :load-make="true"></BarCode2>
					</view>
				</view>
			</view>
			<view class="item2" v-if="Index === 2">
				<view class="item2_text">
					<view class="item2_text_1" :style="{'width': isPrice ? '60%' : '100%'}">
						<view class="name bc-line-2" v-show="isName">
							{{goodsData[0].goods_name}}
						</view>
						<view class="price" v-show="isBrand">
							品牌: {{goodsData[0].goods_brand ? goodsData[0].goods_brand : ''}}
						</view>
						<view class="name" v-show="isCost">
							进货价(元): {{goodsData[0].goods_cost_price}}
						</view>
						<view class="name bc-line-1" v-show="isType">
							类别: {{goodsData[0].goods_category}}
						</view>
					</view>
					<view class="item2_text_2" v-show="isPrice">
						<view>
							零售价(元): 
						</view>
						<view style="font-size: 50rpx;">
							{{goodsData[0].goods_sale_price}}
						</view>
					</view>
				</view>
				<view class="code">
					<!-- <view class="" v-if="isQr">
						<QrCode2 ref="qrcode" onval
							:val="goodsData[0].goods_qrcode ? goodsData[0].goods_qrcode : goodsData[0].goods_code ? goodsData[0].goods_code : goodsData[0].goods_self_code" :size="170"
							:load-make="true"></QrCode2>
					</view> -->
					<view class="">
						<BarCode ref="qrcode" onval :val="brCode" :load-make="true"></BarCode>
					</view>
				</view>
			</view>
			<view class="tip" v-if="tip">
				<text style="color: red;">提示: {{tip}}</text>
			</view>
		</view>
		<view class="btn" @tap="receiptTest" v-if="isShow">
			打印票据
		</view>
		<view class="btn" @tap="labelTest" v-else>
			打印标签
		</view>
	</view>
</template>

<script>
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
				// 基本案列数据
				checkboxList1: [{
						label: '客户单',
						name: 'one',
					},
					{
						label: '记账单',
						name: 'two',
					},
					{
						label: '留存单',
						name: 'three',
					}
				],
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
				cell: [
					'58mm宽票据指令打印机',
					'80mm宽票据指令打印机'
				],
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
				printSum: 1,
				usePrompt: [1]
			};
		},
		computed: mapState(['sysinfo', 'Bluetooth']),
		onLoad(options) {
			if(options.isWarehouse){
				this.checkboxList2 = [{
						label: '商品名称',
						name: 'one',
					},
					{
						label: '商品品牌',
						name: 'five',
					},
					{
						label: '商品类型',
						name: 'three',
					},
					{
						label: '二维码',
						name: 'four',
					}
				]
			}
			let that = this;
			let {
				BLEInformation
			} = that.Bluetooth;
            
			if(BLEInformation.blName === 'DotPrinter_323C'){
				this.blName = false
			}
			if(options.batchPrint){
				this.isShow = false
				this.goodsData = JSON.parse(decodeURIComponent(options.batchPrint.replace(/%/g, '%25')))
				this.goodsData[0].goods_code ? this.codeType = 1 : this.codeType = 2
				this.Index = 1
				this.brCode = this.goodsData[0].goods_code ? this.goodsData[0].goods_code : this.goodsData[0].goods_self_code
				return
			}
			// 打印标签
			if (options.goodsObj) {
				this.isShow = false
				this.goodsData = [JSON.parse(decodeURIComponent(options.goodsObj.replace(/%/g, '%25')))]
				this.goodsData[0].goods_code ? this.codeType = 1 : this.codeType = 2
				this.Index = 1
				this.brCode = this.goodsData[0].goods_code ? this.goodsData[0].goods_code : this.goodsData[0].goods_self_code
			} else {
				this.isShow = true
				this.type = options.type
				this.orderData = JSON.parse(decodeURIComponent(options.order.replace(/%/g, '%25')))
			}
			console.log(54321, this.brCode);
		},
		onReady() {
			let list = []
			let numList = []
			let j = 0
			for (let i = 20; i < 200; i += 10) {
				list[j] = i;
				j++
			}
			for (let i = 1; i < 10; i++) {
				numList[i - 1] = i
			}
			this.buffSize = list;
			this.oneTimeData = list[0];
			this.printNum = numList;
			this.printerNum = numList[0];
			
			let that = this;
			let width;
			let height;
			if(uni.getStorageSync('printUrl')){
				this.imageSrc = uni.getStorageSync('printUrl')
				this.$nextTick(() =>{
					uni.getImageInfo({
						src: that.imageSrc,
						success(res) {
							width = 200
							height = 200
							that.canvasWidth = 200;
							that.canvasHeight = 200;
						}
					})
					const ctx = uni.createCanvasContext("edit_area_canvas", this);
					ctx.drawImage(this.imageSrc, 0, 0, 200, 200);
					ctx.draw();
				})
			}
		},
		onUnload() {
			let that = this;
			let {
				BLEInformation
			} = that.Bluetooth;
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
				if(e.detail.value < 1){
					uni.$u.toast('打印张数不能小于1')
				}
				if(e.detail.value > 20){
					uni.$u.toast('打印张数不能大于20')
				}
				// this.printSum = parseInt(this.printSum)
			},
			beforeUpload(file) {
				uni.uploadFile({
					url: this.$config.appUrl + 'api/upload_file/', // 仅为示例，非真实的接口地址
					filePath: file.file.url,
					header: {
						Token: uni.getStorageSync('auth_token')
					},
					name: "file",
					success: (res) => {
						const file = JSON.parse(res.data);
						uni.setStorageSync('printUrl', file.data.image_url)
						this.imageSrc = file.data.image_url
						let that = this;
						let width;
						let height;
						uni.getImageInfo({
							src: that.imageSrc,
							success(res) {
								width = 200
								height = 200
								that.canvasWidth = 200;
								that.canvasHeight = 200;
							}
						})
						const ctx = uni.createCanvasContext("edit_area_canvas", this);
						ctx.drawImage(this.imageSrc, 0, 0, 200, 200);
						ctx.draw();
					},
					fail: (err) => {
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			handleCloseImg(){
				this.imageSrc = ''
				uni.removeStorageSync('printUrl')
			},
			checkboxChange(n) {
				this.checkboxValue1 = n
			},
			handleChangeRadio(n){
				if(n === 1){
					this.brCode = this.goodsData[0].goods_code
				}else{
					this.brCode = this.goodsData[0].goods_self_code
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
						if(this.goodsData[0].goods_name.length > 12){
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
						if(this.goodsData[0].goods_name.length > 18){
							if(newArr.length > 4){
								uni.$u.toast('打印字段过多，可能无法正常打印');
							}
						}else{
							if(newArr.length > 5){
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
						}else{
							if(this.goodsData[0].goods_self_code.length > 17){
								this.tip = '商品自编码长度超出19位，将导致条码无法完整打印'
							}else{
								this.tip = ''
							}
						}
					}
					if(this.Index === 2){
						if(this.codeType === 1){
							if(this.goodsData[0].goods_code.length > 30){
								this.tip = '商品条码长度超出30位，将导致条码无法完整打印'
							}else{
								this.tip = ''
							}
						}else{
							if(this.goodsData[0].goods_self_code.length > 30){
								this.tip = '商品自编码长度超出30位，将导致条码无法完整打印'
							}else{
								this.tip = ''
							}
						}
					}
					return
				}
				
				if(this.Index === 1){
					if(this.codeType === 1){
						if(this.goodsData[0].goods_code.length > 11){
							this.tip = '同时打印二维码与商品条码，商品条码长度超出11位，将导致条码无法完整打印'
						}else{
							this.tip = ''
						}
					}else{
						if(this.goodsData[0].goods_self_code.length > 11){
							this.tip = '同时打印二维码与商品自编码，商品自编码长度超出11位，将导致条码无法完整打印'
						}else{
							this.tip = ''
						}
					}
				}
				if(this.Index === 2){
					if(this.codeType === 1){
						if(this.goodsData[0].goods_code.length > 20){
							this.tip = '同时打印二维码与商品条码，商品条码长度超出20位，将导致条码无法完整打印'
						}else{
							this.tip = ''
						}
					}else{
						if(this.goodsData[0].goods_self_code.length > 20){
							this.tip = '同时打印二维码与商品自编码，商品自编码长度超出20位，将导致条码无法完整打印'
						}else{
							this.tip = ''
						}
					}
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
				uni.showLoading({
					title: '正在打印...',
				})
				let that = this;
				let command = tsc.jpPrinter.createNew()
				if (this.Index === 0) {
					this.goodsData.forEach(item =>{
						for(let i = 0; i < parseInt(this.printSum); i++){
							command.setSize(30, 20)
							command.setCls()
							command.setText(10, 20, "TSS24.BF2", 1, 1, item.goods_name.slice(0, 9))
							// 是否打印价格
							let code = ''
							if(this.codeType === 1){
								code = item.goods_code ? item.goods_code : item.goods_self_code ? item.goods_self_code : item.goods_qrcode
							}else{
								code = item.goods_self_code ? item.goods_self_code : item.goods_code ? item.goods_code : item.goods_qrcode
							}
							if(this.isPrice1){
								command.setText(10, 50, "TSS24.BF2", 1, 1, '零售价(元):' + item.goods_sale_price)
								command.setBarCode(10, 80, "128", 50, 1, 2, 2, code)
							}else{
								command.setBarCode(10, 50, "128", 50, 1, 2, 2, code)
							}
							command.setPagePrint()
						}
					})
				} else if (this.Index === 1) {
					this.goodsData.forEach(item =>{
						for(let i = 0; i < parseInt(this.printSum); i++){
							let height = 20
							command.setSize(40, 30)
							command.setCls()
							// 名称存在
							if(this.isName){
								if (item.goods_name.length > 12) {
									command.setText(0, 20, "TSS24.BF2", 1, 1, item.goods_name.slice(0, 12))
									command.setText(0, 50, "TSS24.BF2", 1, 1, item.goods_name.slice(12, 24))
									height = 80
								}else{
									command.setText(0, 20, "TSS24.BF2", 1, 1, item.goods_name.slice(0, 12))
									height = 50
								}
							}
							this.checkboxValue2.forEach(ckitem =>{
								if(ckitem === 'two'){
									command.setText(0, height, "TSS24.BF2", 1, 1, '零售价(元):' + item.goods_sale_price)
									height += 30
								}else if(ckitem === 'five'){
									command.setText(0, height, "TSS24.BF2", 1, 1, item.goods_brand ? ('品牌:' + item.goods_brand.slice(0, 12)) : '品牌:')
									height += 30
								}else if(ckitem === 'six'){
									command.setText(0, height, "TSS24.BF2", 1, 1, '进货价(元):' + item.goods_cost_price)
									height += 30
								}else if(ckitem === 'three'){
									command.setText(0, height, "TSS24.BF2", 1, 1, item.goods_category ? ('类别:' + item.goods_category.slice(0, 10)) : '类别:')
									height += 30
								}
							})
							let code = ''
							if(this.codeType === 1){
								code = item.goods_code ? item.goods_code : item.goods_self_code ? item.goods_self_code : item.goods_qrcode
							}else{
								code = item.goods_self_code ? item.goods_self_code : item.goods_code ? item.goods_code : item.goods_qrcode
							}
							if(this.isQr){
								command.setQR(0, height, "L", 3, "A", item.goods_qrcode ? item.goods_qrcode : item.goods_code ? item.goods_code : item.goods_self_code)
								command.setBarCode(70, height, "128", 50, 1, 2, 2, code)
							}else{
								command.setBarCode(20, height, "128", 50, 1, 2, 2, code)
							}
							command.setPagePrint()
						}
					})
				} else {
					this.goodsData.forEach(item =>{
						for(let i = 0; i < parseInt(this.printSum); i++){
							let height = 20
							command.setSize(60, 40)
							command.setCls()
							if(this.isPrice){
								// 名称存在
								if(this.isName){
									if (item.goods_name.length > 11) {
										command.setText(10, 20, "TSS24.BF2", 1, 1, item.goods_name.slice(0, 11))
										command.setText(10, 50, "TSS24.BF2", 1, 1, item.goods_name.slice(11, 22))
										height = 80
									}else{
										command.setText(10, 20, "TSS24.BF2", 1, 1, item.goods_name.slice(0, 11))
										height = 50
									}
								}
								this.checkboxValue2.forEach(ckitem =>{
									if(ckitem === 'five'){
										command.setText(10, height, "TSS24.BF2", 1, 1, item.goods_brand ? ('品牌:' + item.goods_brand.slice(0, 9)) : '品牌:')
										height += 30
									}else if(ckitem === 'six'){
										command.setText(10, height, "TSS24.BF2", 1, 1, '进货价(元):' + item.goods_cost_price)
										height += 30
									}else if(ckitem === 'three'){
										command.setText(10, height, "TSS24.BF2", 1, 1, item.goods_category ? ('类别:' + item.goods_category.slice(0, 9)) : '类别:')
										height += 30
									}
								})
								command.setBox(5, 10, 280, 170, 5)
								command.setBox(280, 10, 440, 170, 5)
								command.setText(290, 30, "TSS24.BF2", 1, 1, '零售价(元):')
								command.setText(290, 70, "TSS24.BF2", 2, 2, '￥' + item.goods_sale_price)
								let code = ''
								if(this.codeType === 1){
									code = item.goods_code ? item.goods_code : item.goods_self_code ? item.goods_self_code : item.goods_qrcode
								}else{
									code = item.goods_self_code ? item.goods_self_code : item.goods_code ? item.goods_code : item.goods_qrcode
								}
								if(this.isQr){
									command.setQR(10, 180, "L", 6, "A", item.goods_qrcode ? item.goods_qrcode : item.goods_code ? item.goods_code : item.goods_self_code)
									command.setBarCode(150, 180, "128", 100, 1, 2, 2, code)
								}else{
									command.setBarCode(50, 180, "128", 100, 1, 2, 2, code)
								}
							}else{
								// 名称存在
								if(this.isName){
									if (item.goods_name.length > 18) {
										command.setText(10, 20, "TSS24.BF2", 1, 1, item.goods_name.slice(0, 18))
										command.setText(10, 50, "TSS24.BF2", 1, 1, item.goods_name.slice(18, 35))
										height = 80
									}else{
										command.setText(10, 20, "TSS24.BF2", 1, 1, item.goods_name.slice(0, 18))
										height = 50
									}
								}
								this.checkboxValue2.forEach(ckitem =>{
									if(ckitem === 'two'){
										command.setText(10, height, "TSS24.BF2", 1, 1, '零售价(元):' + item.goods_sale_price)
										height += 30
									}else if(ckitem === 'five'){
										command.setText(10, height, "TSS24.BF2", 1, 1, item.goods_brand ? ('品牌:' + item.goods_brand.slice(0, 15)) : '品牌:')
										height += 30
									}else if(ckitem === 'six'){
										command.setText(10, height, "TSS24.BF2", 1, 1, '进货价(元):' + item.goods_cost_price)
										height += 30
									}else if(ckitem === 'three'){
										command.setText(10, height, "TSS24.BF2", 1, 1, item.goods_category ? ('类别:' + item.goods_category.slice(0, 15)) : '类别:')
										height += 30
									}
								})
								let code = ''
								if(this.codeType === 1){
									code = item.goods_code ? item.goods_code : item.goods_self_code ? item.goods_self_code : item.goods_qrcode
								}else{
									code = item.goods_self_code ? item.goods_self_code : item.goods_code ? item.goods_code : item.goods_qrcode
								}
								if(this.isQr){
									command.setQR(10, height, "L", 6, "A", item.goods_qrcode ? item.goods_qrcode : item.goods_code ? item.goods_code : item.goods_self_code)
									command.setBarCode(150, height, "128", 100, 1, 2, 2, code)
								}else{
									command.setBarCode(50, height, "128", 100, 1, 2, 2, code)
								}
							}
							command.setPagePrint()
						}
					})
				}
				that.isLabelSend = true;
				that.prepareSend(command.getData())
			},

			//票据测试
			receiptTest() {
				if(this.checkboxValue1.length <= 0){
					uni.$u.toast('请选择要打印的单据!');
					return
				}
				let {
					BLEInformation
				} = this.Bluetooth;
				
				uni.showLoading({
					title: '正在打印...',
				})
				let company_name = uni.getStorageSync('userInfo').user_company_name
				let types = this.type === 'sales' ? '销售单' : '进货单'
				var that = this;
				var canvasWidth = 200
				var canvasHeight = 200
				var command = esc.jpPrinter.createNew()
				let PrintSize1 = 16
				let PrintSize2 = 16
				command.init()
				if (this.Index === 0) { // 58mm
					command.setPrintingAreaWidth(219 * 2)
					PrintSize1 = 16
					PrintSize2 = 0
				} else {
					command.setPrintingAreaWidth(302 * 2)
					PrintSize1 = 26
					PrintSize2 = 25
				}
				// 客户单
				let isTrue1 = this.checkboxValue1.find(item => item === 'one')
				let isTrue2 = this.checkboxValue1.find(item => item === 'two')
				let isTrue3 = this.checkboxValue1.find(item => item === 'three')
				if(this.blName && this.imageSrc){
					uni.canvasGetImageData({
						canvasId: 'edit_area_canvas',
						x: 0,
						y: 0,
						width: 200,
						height: 200,
						success: (res) =>{
							
						},
						complete: (err) =>{
							if(isTrue3){
								// 标题
								command.bold(1); //加粗
								command.setFontSize(PrintSize1); //字体大小
								command.setSelectJustification(1) //居中
								command.rowSpace(60);
								command.setText(company_name + types);
								command.setPrint();
								
								command.bold(1); //加粗
								command.setFontSize(PrintSize1); //字体大小
								command.setSelectJustification(1) //居中
								command.setText(`(留存单)`);
								command.setPrint();
								
								command.bold(0); //取消加粗
								command.setFontSize(PrintSize2); //正常字体
								//时间
								command.setSelectJustification(0); //居左
								command.setText("单号:" + this.orderData.order_code);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("开单日期:" + this.orderData.c_time);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText(this.type === 'sales' ? `客户名称: ${this.orderData
									.customer_name}` : `供应商名称: ${ this.orderData.supplier_name}`)
								command.setPrint();
													
								command.setSelectJustification(0); //居左
								command.setText(this.type === 'sales' ? `客户电话: ${this.orderData
									.customer_phone}` : `供应商电话: ${ this.orderData.supplier_phone}`)
								command.setPrint();
								
								this.orderData.goods_list.forEach((item, index) => {
									command.setSelectJustification(0); //居左
									command.setText('------------------------');
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText(`商品:${index + 1}`);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText("商品名称:" + item.goods_name);
									command.setPrint();
									
									command.setSelectJustification(0); //居左
									command.setText("施用作物或场地:" + (item.goods_crop ? item.goods_crop : ''));
									command.setPrint();
									
									command.setSelectJustification(0); //居左
									command.setText("商品规格:" + item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + 'x' + item.goods_unit_scale + item.goods_spec);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText(`商品数量(${item.goods_spec.length > 0 ? item.goods_spec.slice(0,1) : '瓶'}):` + item.goods_count);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText("商品单价(元):" + item.goods_price);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText("商品总价(元):" + item.goods_total_price);
									command.setPrint();
								
									if (this.orderData.goods_list.length === (index + 1)) {
										command.setSelectJustification(0); //居左
										command.setText('------------------------');
										command.setPrint();
									}
								})
								
								command.setSelectJustification(0); //居左
								command.setText("总数量:" + this.orderData.order_goods_count);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("总金额(元):" + this.orderData.order_origin_price);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("折扣(%):" + this.orderData.discount_percent);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("实际总金额(元):" + this.orderData.order_sale_price);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("已支付(元):" + this.orderData.order_pay_price);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("备注:" + this.orderData.order_info);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("经手人:");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("收货人:");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("公司名称:" + uni.getStorageSync('userInfo').user_company_name);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("公司电话:" + uni.getStorageSync('userInfo').user_mobile);
								command.setPrint();
								
								if(err.width){
								    command.setBitmap(err)
								}
								
								command.setSelectJustification(0); //居左
								command.setText("");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("扫码查看订单详情:");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setSelectSizeOfModuleForQRCode(11)
								command.setSelectErrorCorrectionLevelForQRCode(51)
								command.setStoreQRCodeData(this.orderData.order_code)
								command.setPrintQRCode()
								command.setPrint();
								
								// 判断是否需要打印农药使用备注
								if(this.type === 'sales' && this.usePrompt.length > 0){
									command.setSelectJustification(0); //居左
									command.setText("请严格按照农药标签使用");
									command.setPrint();
									command.setSelectJustification(0); //居左
									command.setText("范围使用农药");
									command.setPrint();
								}
								
								command.setPrintAndFeedRow(3);
							}
							if(isTrue2){
								// 标题
								command.bold(1); //加粗
								command.setFontSize(PrintSize1); //字体大小
								command.setSelectJustification(1) //居中
								command.rowSpace(60);
								command.setText(company_name + types);
								command.setPrint();
								
								command.bold(1); //加粗
								command.setFontSize(PrintSize1); //字体大小
								command.setSelectJustification(1) //居中
								command.setText(`(记账单)`);
								command.setPrint();
								
								command.bold(0); //取消加粗
								command.setFontSize(PrintSize2); //正常字体
								//时间
								command.setSelectJustification(0); //居左
								command.setText("单号:" + this.orderData.order_code);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("开单日期:" + this.orderData.c_time);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText(this.type === 'sales' ? `客户名称: ${this.orderData
									.customer_name}` : `供应商名称: ${ this.orderData.supplier_name}`)
								command.setPrint();
													
								command.setSelectJustification(0); //居左
								command.setText(this.type === 'sales' ? `客户电话: ${this.orderData
									.customer_phone}` : `供应商电话: ${ this.orderData.supplier_phone}`)
								command.setPrint();
								
								this.orderData.goods_list.forEach((item, index) => {
									command.setSelectJustification(0); //居左
									command.setText('------------------------');
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText(`商品:${index + 1}`);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText("商品名称:" + item.goods_name);
									command.setPrint();
									
									command.setSelectJustification(0); //居左
									command.setText("施用作物或场地:" + (item.goods_crop ? item.goods_crop : ''));
									command.setPrint();
									
									command.setSelectJustification(0); //居左
									command.setText("商品规格:" + item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + 'x' + item.goods_unit_scale + item.goods_spec);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText(`商品数量(${item.goods_spec.length > 0 ? item.goods_spec.slice(0,1) : '瓶'}):` + item.goods_count);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText("商品单价(元):" + item.goods_price);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText("商品总价(元):" + item.goods_total_price);
									command.setPrint();
								
									if (this.orderData.goods_list.length === (index + 1)) {
										command.setSelectJustification(0); //居左
										command.setText('------------------------');
										command.setPrint();
									}
								})
								
								command.setSelectJustification(0); //居左
								command.setText("总数量:" + this.orderData.order_goods_count);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("总金额(元):" + this.orderData.order_origin_price);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("折扣(%):" + this.orderData.discount_percent);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("实际总金额(元):" + this.orderData.order_sale_price);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("已支付(元):" + this.orderData.order_pay_price);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("备注:" + this.orderData.order_info);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("经手人:");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("收货人:");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("公司名称:" + uni.getStorageSync('userInfo').user_company_name);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("公司电话:" + uni.getStorageSync('userInfo').user_mobile);
								command.setPrint();
								
								if(err.width){
								    command.setBitmap(err)
								}
								
								command.setSelectJustification(0); //居左
								command.setText("");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("扫码查看订单详情:");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setSelectSizeOfModuleForQRCode(11)
								command.setSelectErrorCorrectionLevelForQRCode(51)
								command.setStoreQRCodeData(this.orderData.order_code)
								command.setPrintQRCode()
								command.setPrint();
								
								// 判断是否需要打印农药使用备注
								if(this.type === 'sales' && this.usePrompt.length > 0){
									command.setSelectJustification(0); //居左
									command.setText("请严格按照农药标签使用");
									command.setPrint();
									command.setSelectJustification(0); //居左
									command.setText("范围使用农药");
									command.setPrint();
								}
								
								if(this.checkboxValue1.length > 1){
									for (var i=0;i<5;i++){
									    command.setSelectJustification(0); //居左
									    command.setText('');
									    command.setPrint();
									}
								}
							}
							if(isTrue1){
								// 标题
								command.bold(1); //加粗
								command.setFontSize(PrintSize1); //字体大小
								command.setSelectJustification(1) //居中
								command.rowSpace(60);
								command.setText(company_name + types);
								command.setPrint();
								
								command.bold(1); //加粗
								command.setFontSize(PrintSize1); //字体大小
								command.setSelectJustification(1) //居中
								command.setText(`(客户单)`);
								command.setPrint();
								
								command.bold(0); //取消加粗
								command.setFontSize(PrintSize2); //正常字体
								//时间
								command.setSelectJustification(0); //居左
								command.setText("单号:" + this.orderData.order_code);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("开单日期:" + this.orderData.c_time);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText(this.type === 'sales' ? `客户名称: ${this.orderData
									.customer_name}` : `供应商名称: ${ this.orderData.supplier_name}`)
								command.setPrint();
													
								command.setSelectJustification(0); //居左
								command.setText(this.type === 'sales' ? `客户电话: ${this.orderData
									.customer_phone}` : `供应商电话: ${ this.orderData.supplier_phone}`)
								command.setPrint();
								
								this.orderData.goods_list.forEach((item, index) => {
									command.setSelectJustification(0); //居左
									command.setText('------------------------');
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText(`商品:${index + 1}`);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText("商品名称:" + item.goods_name);
									command.setPrint();
									
									command.setSelectJustification(0); //居左
									command.setText("施用作物或场地:" + (item.goods_crop ? item.goods_crop : ''));
									command.setPrint();
									
									command.setSelectJustification(0); //居左
									command.setText("商品规格:" + item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + 'x' + item.goods_unit_scale + item.goods_spec);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText(`商品数量(${item.goods_spec.length > 0 ? item.goods_spec.slice(0,1) : '瓶'}):` + item.goods_count);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText("商品单价(元):" + item.goods_price);
									command.setPrint();
								
									command.setSelectJustification(0); //居左
									command.setText("商品总价(元):" + item.goods_total_price);
									command.setPrint();
								
									if (this.orderData.goods_list.length === (index + 1)) {
										command.setSelectJustification(0); //居左
										command.setText('------------------------');
										command.setPrint();
									}
								})
								
								command.setSelectJustification(0); //居左
								command.setText("总数量:" + this.orderData.order_goods_count);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("总金额(元):" + this.orderData.order_origin_price);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("折扣(%):" + this.orderData.discount_percent);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("实际总金额(元):" + this.orderData.order_sale_price);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("已支付(元):" + this.orderData.order_pay_price);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("备注:" + this.orderData.order_info);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("经手人:");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("收货人:");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("公司名称:" + uni.getStorageSync('userInfo').user_company_name);
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("公司电话:" + uni.getStorageSync('userInfo').user_mobile);
								command.setPrint();
								
								if(err.width){
								    command.setBitmap(err)
								}
								
								command.setSelectJustification(0); //居左
								command.setText("");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setText("扫码查看订单详情:");
								command.setPrint();
								
								command.setSelectJustification(0); //居左
								command.setSelectSizeOfModuleForQRCode(16)
								command.setSelectErrorCorrectionLevelForQRCode(51)
								command.setStoreQRCodeData(this.orderData.order_code)
								command.setPrintQRCode()
								command.setPrint();
								
								// 判断是否需要打印农药使用备注
								if(this.type === 'sales' && this.usePrompt.length > 0){
									command.setSelectJustification(0); //居左
									command.setText("请严格按照农药标签使用");
									command.setPrint();
									command.setSelectJustification(0); //居左
									command.setText("范围使用农药");
									command.setPrint();
								}
								
								command.setPrintAndFeedRow(3);
							}
							command.setPrintAndFeedRow(3);
							that.isReceiptSend = true;
							that.prepareSend(command.getData());
						}
					})
				}else{
					if(isTrue3){
						// 标题
						command.bold(1); //加粗
						command.setFontSize(PrintSize1); //字体大小
						command.setSelectJustification(1) //居中
						command.rowSpace(BLEInformation.blName === 'DotPrinter_323C' ? 5 : 60);
						command.setText(company_name + types);
						command.setPrint();
						
						command.bold(1); //加粗
						command.setFontSize(PrintSize1); //字体大小
						command.setSelectJustification(1) //居中
						command.setText(`(留存单)`);
						command.setPrint();
						
						command.bold(0); //取消加粗
						command.setFontSize(PrintSize2); //正常字体
						//时间
						command.setSelectJustification(0); //居左
						command.setText("单号:" + this.orderData.order_code);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("开单日期:" + this.orderData.c_time);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("公司名称:" + uni.getStorageSync('userInfo').user_company_name);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("公司电话:" + uni.getStorageSync('userInfo').user_mobile);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText(this.type === 'sales' ? `客户名称: ${this.orderData
							.customer_name}` : `供应商名称: ${ this.orderData.supplier_name}`)
						command.setPrint();
											
						command.setSelectJustification(0); //居左
						command.setText(this.type === 'sales' ? `客户电话: ${this.orderData
							.customer_phone}` : `供应商电话: ${ this.orderData.supplier_phone}`)
						command.setPrint();
						
						this.orderData.goods_list.forEach((item, index) => {
							command.setSelectJustification(0); //居左
							command.setText('------------------------');
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText(`商品:${index + 1}`);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText("商品名称:" + item.goods_name);
							command.setPrint();
							
							command.setSelectJustification(0); //居左
							command.setText("施用作物或场地:" + (item.goods_crop ? item.goods_crop : ''));
							command.setPrint();
							
							command.setSelectJustification(0); //居左
							command.setText("商品规格:" + item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + 'x' + item.goods_unit_scale + item.goods_spec);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText(`商品数量(${item.goods_spec.length > 0 ? item.goods_spec.slice(0,1) : '瓶'}):` + item.goods_count);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText("商品单价(元):" + item.goods_price);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText("商品总价(元):" + item.goods_total_price);
							command.setPrint();
						
							if (this.orderData.goods_list.length === (index + 1)) {
								command.setSelectJustification(0); //居左
								command.setText('------------------------');
								command.setPrint();
							}
						})
						
						command.setSelectJustification(0); //居左
						command.setText("总数量:" + this.orderData.order_goods_count);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("总金额(元):" + this.orderData.order_origin_price);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("折扣(%):" + this.orderData.discount_percent);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("实际总金额(元):" + this.orderData.order_sale_price);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("已支付(元):" + this.orderData.order_pay_price);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("备注:" + this.orderData.order_info);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("经手人:");
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("");
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("收货人:");
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("");
						command.setPrint();
						
						if(BLEInformation.blName !== 'DotPrinter_323C'){
							command.setSelectJustification(0); //居左
							command.setText("扫码查看订单详情:");
							command.setPrint();
							
						    command.setSelectJustification(0); //居左
						    command.setSelectSizeOfModuleForQRCode(11)
						    command.setSelectErrorCorrectionLevelForQRCode(51)
						    command.setStoreQRCodeData(this.orderData.order_code)
						    command.setPrintQRCode()
						    command.setPrint();
						}
						
						// 判断是否需要打印农药使用备注
						if(this.type === 'sales' && this.usePrompt.length > 0){
							command.setSelectJustification(0); //居左
							command.setText("请严格按照农药标签使用");
							command.setPrint();
							command.setSelectJustification(0); //居左
							command.setText("范围使用农药");
							command.setPrint();
						}
						
						command.setPrintAndFeedRow(3);
					}
					if(isTrue2){
						// 标题
						command.bold(1); //加粗
						command.setFontSize(PrintSize1); //字体大小
						command.setSelectJustification(1) //居中
						command.rowSpace(BLEInformation.blName === 'DotPrinter_323C' ? 5 : 60);
						command.setText(company_name + types);
						command.setPrint();
						
						command.bold(1); //加粗
						command.setFontSize(PrintSize1); //字体大小
						command.setSelectJustification(1) //居中
						command.setText(`(记账单)`);
						command.setPrint();
						
						command.bold(0); //取消加粗
						command.setFontSize(PrintSize2); //正常字体
						//时间
						command.setSelectJustification(0); //居左
						command.setText("单号:" + this.orderData.order_code);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("开单日期:" + this.orderData.c_time);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("公司名称:" + uni.getStorageSync('userInfo').user_company_name);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("公司电话:" + uni.getStorageSync('userInfo').user_mobile);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText(this.type === 'sales' ? `客户名称: ${this.orderData
							.customer_name}` : `供应商名称: ${ this.orderData.supplier_name}`)
						command.setPrint();
											
						command.setSelectJustification(0); //居左
						command.setText(this.type === 'sales' ? `客户电话: ${this.orderData
							.customer_phone}` : `供应商电话: ${ this.orderData.supplier_phone}`)
						command.setPrint();
						
						this.orderData.goods_list.forEach((item, index) => {
							command.setSelectJustification(0); //居左
							command.setText('------------------------');
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText(`商品:${index + 1}`);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText("商品名称:" + item.goods_name);
							command.setPrint();
							
							command.setSelectJustification(0); //居左
							command.setText("施用作物或场地:" + (item.goods_crop ? item.goods_crop : ''));
							command.setPrint();
							
							command.setSelectJustification(0); //居左
							command.setText("商品规格:" + item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + 'x' + item.goods_unit_scale + item.goods_spec);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText(`商品数量(${item.goods_spec.length > 0 ? item.goods_spec.slice(0,1) : '瓶'}):` + item.goods_count);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText("商品单价(元):" + item.goods_price);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText("商品总价(元):" + item.goods_total_price);
							command.setPrint();
						
							if (this.orderData.goods_list.length === (index + 1)) {
								command.setSelectJustification(0); //居左
								command.setText('------------------------');
								command.setPrint();
							}
						})
						
						command.setSelectJustification(0); //居左
						command.setText("总数量:" + this.orderData.order_goods_count);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("总金额(元):" + this.orderData.order_origin_price);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("折扣(%):" + this.orderData.discount_percent);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("实际总金额(元):" + this.orderData.order_sale_price);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("已支付(元):" + this.orderData.order_pay_price);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("备注:" + this.orderData.order_info);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("经手人:");
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("");
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("收货人:");
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("");
						command.setPrint();
						
						if(BLEInformation.blName !== 'DotPrinter_323C'){
							command.setSelectJustification(0); //居左
							command.setText("扫码查看订单详情:");
							command.setPrint();
							
						    command.setSelectJustification(0); //居左
						    command.setSelectSizeOfModuleForQRCode(11)
						    command.setSelectErrorCorrectionLevelForQRCode(51)
						    command.setStoreQRCodeData(this.orderData.order_code)
						    command.setPrintQRCode()
						    command.setPrint();
						}
						
						// 判断是否需要打印农药使用备注
						if(this.type === 'sales' && this.usePrompt.length > 0){
							command.setSelectJustification(0); //居左
							command.setText("请严格按照农药标签使用");
							command.setPrint();
							command.setSelectJustification(0); //居左
							command.setText("范围使用农药");
							command.setPrint();
						}
						
						if(this.checkboxValue1.length > 1){
							for (var i=0;i<5;i++){
							    command.setSelectJustification(0); //居左
							    command.setText('');
							    command.setPrint();
							}
						}
					}
					if(isTrue1){
						// 标题
						command.bold(1); //加粗
						command.setFontSize(PrintSize1); //字体大小
						command.setSelectJustification(1) //居中
						command.rowSpace(BLEInformation.blName === 'DotPrinter_323C' ? 5 : 60);
						command.setText(company_name + types);
						command.setPrint();
						
						command.bold(1); //加粗
						command.setFontSize(PrintSize1); //字体大小
						command.setSelectJustification(1) //居中
						command.setText(`(客户单)`);
						command.setPrint();
						
						command.bold(0); //取消加粗
						command.setFontSize(PrintSize2); //正常字体
						//时间
						command.setSelectJustification(0); //居左
						command.setText("单号:" + this.orderData.order_code);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("开单日期:" + this.orderData.c_time);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("公司名称:" + uni.getStorageSync('userInfo').user_company_name);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("公司电话:" + uni.getStorageSync('userInfo').user_mobile);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText(this.type === 'sales' ? `客户名称: ${this.orderData
							.customer_name}` : `供应商名称: ${ this.orderData.supplier_name}`)
						command.setPrint();
											
						command.setSelectJustification(0); //居左
						command.setText(this.type === 'sales' ? `客户电话: ${this.orderData
							.customer_phone}` : `供应商电话: ${ this.orderData.supplier_phone}`)
						command.setPrint();
						
						this.orderData.goods_list.forEach((item, index) => {
							command.setSelectJustification(0); //居左
							command.setText('------------------------');
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText(`商品:${index + 1}`);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText("商品名称:" + item.goods_name);
							command.setPrint();
							
							command.setSelectJustification(0); //居左
							command.setText("施用作物或场地:" + (item.goods_crop ? item.goods_crop : ''));
							command.setPrint();
							
							command.setSelectJustification(0); //居左
							command.setText("商品规格:" + item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + 'x' + item.goods_unit_scale + item.goods_spec);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText(`商品数量(${item.goods_spec.length > 0 ? item.goods_spec.slice(0,1) : '瓶'}):` + item.goods_count);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText("商品单价(元):" + item.goods_price);
							command.setPrint();
						
							command.setSelectJustification(0); //居左
							command.setText("商品总价(元):" + item.goods_total_price);
							command.setPrint();
						
							if (this.orderData.goods_list.length === (index + 1)) {
								command.setSelectJustification(0); //居左
								command.setText('------------------------');
								command.setPrint();
							}
						})
						
						command.setSelectJustification(0); //居左
						command.setText("总数量:" + this.orderData.order_goods_count);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("总金额(元):" + this.orderData.order_origin_price);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("折扣(%):" + this.orderData.discount_percent);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("实际总金额(元):" + this.orderData.order_sale_price);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("已支付(元):" + this.orderData.order_pay_price);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("备注:" + this.orderData.order_info);
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("经手人:");
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("");
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("收货人:");
						command.setPrint();
						
						command.setSelectJustification(0); //居左
						command.setText("");
						command.setPrint();
						
						if(BLEInformation.blName !== 'DotPrinter_323C'){
							command.setSelectJustification(0); //居左
							command.setText("扫码查看订单详情:");
							command.setPrint();
							
						    command.setSelectJustification(0); //居左
						    command.setSelectSizeOfModuleForQRCode(11)
						    command.setSelectErrorCorrectionLevelForQRCode(51)
						    command.setStoreQRCodeData(this.orderData.order_code)
						    command.setPrintQRCode()
						    command.setPrint();
						}
						
						// 判断是否需要打印农药使用备注
						if(this.type === 'sales' && this.usePrompt.length > 0){
							command.setSelectJustification(0); //居左
							command.setText("请严格按照农药标签使用");
							command.setPrint();
							command.setSelectJustification(0); //居左
							command.setText("范围使用农药");
							command.setPrint();
						}
						
						command.setPrintAndFeedRow(3);
					}
					command.setPrintAndFeedRow(3);
					that.isReceiptSend = true;
					that.prepareSend(command.getData());
				}
				
				// command.setPrintAndFeedRow(3);
				// that.isReceiptSend = true;
				// that.prepareSend(command.getData());
			},
			
			//准备发送，根据每次发送字节数来处理分包数量
			prepareSend(buff) {
				let that = this
				let time = that.oneTimeData
				let looptime = parseInt(buff.length / time);
				let lastData = parseInt(buff.length % time);
				this.looptime = looptime + 1;
				this.lastData = lastData;
				this.currentTime = 1;
				that.Send(buff)
			},
			//查询打印机状态
			queryStatus() {
				let command = esc.jpPrinter.Query();
				command.getRealtimeStatusTransmission(1);
			},
			//分包发送
			Send(buff) {
				let that = this
				let {
					currentTime,
					looptime: loopTime,
					lastData,
					oneTimeData: onTimeData,
					printerNum: printNum,
					currentPrint
				} = that;
				let buf;
				let dataView;
				if (currentTime < loopTime) {
					buf = new ArrayBuffer(onTimeData)
					dataView = new DataView(buf)
					for (var i = 0; i < onTimeData; ++i) {
						dataView.setUint8(i, buff[(currentTime - 1) * onTimeData + i])
					}
				} else {
					buf = new ArrayBuffer(lastData)
					dataView = new DataView(buf)
					for (var i = 0; i < lastData; ++i) {
						dataView.setUint8(i, buff[(currentTime - 1) * onTimeData + i])
					}
				}
				let {
					BLEInformation
				} = that.Bluetooth;
				plus.bluetooth.writeBLECharacteristicValue({
					deviceId: BLEInformation.deviceId,
					serviceId: BLEInformation.writeServiceId,
					characteristicId: BLEInformation.writeCharaterId,
					value: buf,
					success: function(res) {
						uni.hideLoading()
					},
					fail: function(e) {
						uni.hideLoading()
					},
					complete: function() {
						currentTime++
						if (currentTime <= loopTime) {
							that.currentTime = currentTime;
							that.Send(buff)
						} else {
							uni.hideLoading()
							uni.showToast({
								title: '已打印第' + currentPrint + '张',
							})
							if (currentPrint == printNum) {
								that.looptime = 0;
								that.lastData = 0;
								that.currentTime = 1;
								that.isReceiptSend = false;
								that.isLabelSend = false;
								that.currentPrint = 1;
							} else {
								currentPrint++;
								that.currentPrint = currentPrint;
								that.currentTime = 1;
								that.Send(buff)
							}
						}
					}
				})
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
				border-bottom: 1rpx solid #fff;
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
			
			    .item2_text{
					display: flex;
					width: 100%;
					.item2_text_1{
						width: 60%;
					}
					.item2_text_2{
						width: 40%;
						display: flex;
						flex-direction: column;
						view:nth-child(2){
							display: flex;
							align-items: center;
							justify-content: center;
							flex: 1;
						}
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