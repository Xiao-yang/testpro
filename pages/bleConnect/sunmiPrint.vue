<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="content">
		<bc-title title="票据打印" :showBack="true"></bc-title>
		<view class="ticket" v-if="isShow">
			<view class="check">
				<u-checkbox-group v-model="checkboxValue1" placement="row" @change="checkboxChange">
					<u-checkbox :customStyle="{marginBottom: '8px'}" v-for="(item, index) in checkboxList1" :key="index"
						:label="item.label" :name="item.name">
					</u-checkbox>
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
						施用作物或场地: {{item.pesticide_cert_info.indication_weights && item.pesticide_cert_info.indication_weights.length > 0 ? item.pesticide_cert_info.indication_weights.map(item => item.crop).join(',') : ''}}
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
				<view class="upload" v-show="!imageSrc">
					<view style="font-size: 24rpx;margin-bottom: 10rpx;">
						点击上传公司公章
					</view>
					<u-upload :multiple='false' :action="uploadImageUrl" :size-type="['original']"
						 @afterRead="beforeUpload" :show-upload-list="false" :show-tips="false" custom-btn
						:max-count="1">
					</u-upload>
				</view>
				<view class="body" v-show="imageSrc">
					<view class="close" @click="handleCloseImg">
						删除公章
					</view>
					<view>
						<image style="width: 100%;" :src="imageSrc" mode="widthFix"></image>
					</view>
				</view>
			</view>
			<view class="tip">
				提示: 正在使用(ESC指令)请确保您的打印机切换到了ESC指令模式! 
			</view>
		</view>
		<view class="btn" @tap="receiptTest" v-if="isShow">
			打印票据
		</view>
		<view class="btn" style="background-color: #ff968c;" @tap="handleReconnect" v-else>
			连接打印
		</view>
	</view>
</template>

<script>
	const Sunmi = uni.requireNativePlugin('Sunmi-Print-Inner')
	export default {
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
				goodsData: {},
				isShow: false,
				company_name: uni.getStorageSync('userInfo').user_company_name,
				user_mobile: uni.getStorageSync('userInfo').user_mobile,
			    // 控制打印标签
				isName: true,
				isType: false,
				isPrice: false,
				isQr: false,
				isPrice1: false,
				uploadImageUrl: this.$config.apiUrl + 'upload',
			};
		},
		onLoad(options) {
			// 打印标签
			if (options.goodsObj) {
				this.goodsData = JSON.parse(decodeURIComponent(options.goodsObj.replace(/%/g, '%25')))
			} else {
				this.type = options.type
				this.orderData = JSON.parse(decodeURIComponent(options.order.replace(/%/g, '%25')))
			}
			this.imageSrc = uni.getStorageSync('printUrl') || ''
		},
		onReady() {
			// 1.连接打印机
			this.handleReconnect()
		},
		methods: {
			handleReconnect(){
				Sunmi.connect(res => {
					if(res.connect == "hello"){
						this.isShow = true
						uni.$u.toast('打印机连接成功')
						Sunmi.getPrinterType(result => {
						    if(result.type !== 'ticket'){
							    uni.$u.toast('打印机类型不是票据打印机，请检查！')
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
			//票据打印
			receiptTest() {
				if(this.checkboxValue1.length <= 0){
					uni.$u.toast('请选择打印票据')
					return
				}
				this.checkboxValue1.forEach(item =>{
					this.handlePrint(item)
				})
			},
			handlePrint(item){
				let title = item === 'one' ? '客户单' : item === 'two' ? '记账单' : '留存单'
				let types = this.type === 'sales' ? '销售单' : '进货单'
				Sunmi.printText({
				    text: this.company_name + types,
				    align:1,
				    size:30,
				    bold:true,
				    compact:true,
				})
				Sunmi.printText({
				    text: `(${title})`,
				    align:1,
				    size:30,
				    bold:true,
				    compact:true,
				})
				Sunmi.printRawData([0x1B, 0x4A, 0x10])
				Sunmi.printText({
				    text: "单号:" + this.orderData.order_code,
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printText({
				    text: "开单日期:" + this.orderData.c_time,
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printText({
				    text: this.type === 'sales' ? `客户名称: ${this.orderData.customer_name}` : `供应商名称: ${ this.orderData.supplier_name}`,
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printText({
				    text: this.type === 'sales' ? `客户电话: ${this.orderData.customer_phone}` : `供应商电话: ${ this.orderData.supplier_phone}`,
				    align:0,
				    size:26,
				    compact:true,
				})
				if(!this.imageSrc){
					Sunmi.printText({
					    text: "公司名称:" + this.company_name,
					    align:0,
					    size:26,
					    compact:true,
					})
					Sunmi.printText({
					    text: "公司电话:" + this.user_mobile,
					    align:0,
					    size:26,
					    compact:true,
					})
				}
				this.orderData.goods_list.forEach((item, index) => {
					Sunmi.printText({
					    text: '------------------------',
					    align:0,
					    size:26,
					    compact:true,
					})
					Sunmi.printText({
					    text: `商品:${index + 1}`,
					    align:0,
					    size:26,
					    compact:true,
					})
					Sunmi.printText({
					    text: "商品名称:" + item.goods_name,
					    align:0,
					    size:26,
					    compact:true,
					})
					Sunmi.printText({
					    text: "施用作物或场地:" + item.goods_crop ? item.goods_crop : '',
					    align:0,
					    size:26,
					    compact:true,
					})
					Sunmi.printText({
					    text: "商品规格:" + item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + 'x' + item.goods_unit_scale + item.goods_spec,
					    align:0,
					    size:26,
					    compact:true,
					})
					Sunmi.printText({
					    text: `商品数量(${item.goods_spec.length > 0 ? item.goods_spec.slice(0,1) : '瓶'}):` + item.goods_count,
					    align:0,
					    size:26,
					    compact:true,
					})
					Sunmi.printText({
					    text: "商品单价(元):" + item.goods_price,
					    align:0,
					    size:26,
					    compact:true,
					})
					Sunmi.printText({
					    text: "商品总价(元):" + item.goods_total_price,
					    align:0,
					    size:26,
					    compact:true,
					})
					if (this.orderData.goods_list.length === (index + 1)) {
						Sunmi.printText({
						    text: '------------------------',
						    align:0,
						    size:26,
						    compact:true,
						})
					}
					
				})
				Sunmi.printText({
				    text: "总数量:" + this.orderData.order_goods_count,
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printText({
				    text: "总金额(元):" + this.orderData.order_origin_price,
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printText({
				    text: "折扣(%):" + this.orderData.discount_percent,
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printText({
				    text: "实际总金额(元):" + this.orderData.order_sale_price,
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printText({
				    text: "已支付(元):" + this.orderData.order_pay_price,
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printText({
				    text: "备注:" + this.orderData.order_info,
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printText({
				    text: "经手人:",
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printRawData([0x1B, 0x4A, 0x30])
				Sunmi.printText({
				    text: "收货人:",
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printRawData([0x1B, 0x4A, 0x30])
				if(this.imageSrc){
					Sunmi.printText({
					    text: "公司名称:" + this.company_name,
					    align:0,
					    size:26,
					    compact:true,
					})
					Sunmi.printText({
					    text: "公司电话:" + this.user_mobile,
					    align:0,
					    size:26,
					    compact:true,
					})
					Sunmi.printBitmap({
					    url: this.imageSrc,
					    align:0
					})
					Sunmi.printRawData([0x1B, 0x4A, 0x30])
				}
				Sunmi.printText({
				    text: "扫码查看订单详情:",
				    align:0,
				    size:26,
				    compact:true,
				})
				Sunmi.printRawData([0x1B, 0x4A, 0x5])
				Sunmi.printQrCode({
				    text: this.orderData.order_code,
				    size: 10,
				    errorlevel:0,
				    align:0
				})
				Sunmi.printRawData([0x1B, 0x4A, 0x50]) 
			},
			sendUrl(url) {
				uni.uploadFile({
					url: this.$config.apiUrl + 'upload', // 仅为示例，非真实的接口地址
					filePath: url,
					name: "file",
					success: (res) => {
						const file = JSON.parse(res.data);
						this.imageSrc = file.data
						uni.setStorageSync('printUrl', file.data)
					},
					fail: (err) => {
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			beforeUpload(file) {
				this.$u.route({
					url: '/pages/sendCommand/avatar-cropper',
					params: {
						// 输出图片宽度，高等于宽，单位px
						destWidth: 250,
						// 裁剪框宽度，高等于宽，单位px
						rectWidth: 250,
						// 输出的图片类型，如果'png'类型发现裁剪的图片太大，改成"jpg"即可
						fileType: 'jpg',
						src: file.file.url
					}
				})
			},
			handleCloseImg(){
				this.imageSrc = ''
				uni.removeStorageSync('printUrl')
			}
		}
	}
</script>

<style lang="less">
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