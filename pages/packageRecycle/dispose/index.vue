<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title bgColor="#eead1a" color1="#fff" color2="#fff" title="废弃包装去向登记" color="red" :showBack="true" :showBtn="itemData.length > 0" rightBtn="清空" @rightClick="handleClear"></bc-title>
		<view class="cell">
			<view class="item" @click="handleClick2">
				<view class="left">
					选择处置单位
				</view>
				<view class="right">
					<text>{{value2}}</text>
					<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
				</view>
			</view>
			<view class="item" @click="handleClick3">
				<view class="left">
					开单日期
				</view>
				<view class="right">
					<text>{{value3}}</text>
					<u-icon @click.native.stop="handleDelVal" v-if="value3" name="close-circle-fill" color="red"
						size="38rpx"></u-icon>
					<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
				</view>
			</view>
		</view>
		<view class="scan">
			<view class="item" @click="handleAdd">
				<view class="img" style="background-color: #eead1a;">
					<u-icon name="plus" color="#fff" size="80rpx"></u-icon>
				</view>
				<view class="text">
					选择废弃物
				</view>
			</view>
		</view>
		<!-- 商品列表 -->
		<view class="goods">
			<view class="goods_item">
				<view class="item" v-for="(item, index) in itemData" :key="item.id">
					<view class="title">
						<text class="bc-line-2">{{item.waste_name}}</text>
						<view @click="handleDel(index)">
							<image style="width: 50rpx;height: 50rpx;" src="/static/images/fail.png" mode=""></image>
						</view>
					</view>
					<view class="info">
						<view style="display: flex;">
							<view class="info_item">
								<view>形状：</view>
								<view>{{item.waste_shape}}</view>
							</view>
							<view class="info_item">
								<view>类型：</view>
								<view>{{item.waste_type}}</view>
							</view>
							<view class="info_item">
								<view>尺寸：</view>
								<view>{{item.waste_size}}</view>
							</view>
						</view>
						
						<view class="info_item">
							<view>回收数量：</view>
							<view>{{item.waste_count}} {{item.waste_count_unit}}</view>
						</view>
						<view class="info_item">
							<view>回收单价：</view>
							<view>{{item.waste_price}} 元</view>
						</view>
						<view class="info_item">
							<view>回收总价：</view>
							<view style="display: flex;align-items: center;">
							    <input style="border: 1rpx solid #ededee;padding: 0rpx 10rpx;" type="number" v-model="item.waste_total_price" /> 元
							</view>
						</view>
						<view class="info_item">
							<view>创建时间：</view>
							<view>{{item.c_time}}</view>
						</view>
					</view>
				</view>
			</view>
			<view class="details">
				<view class="form">
					<view class="item">
						<view class="left">
							废&ensp;品&emsp;数&ensp;量:
						</view>
						<view class="right">
							<input disabled placeholder="请输入" type="number" v-model="Num" border="none" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							废&ensp;品&emsp;总&ensp;价:
						</view>
						<view class="right">
							<input disabled placeholder="请输入" type="number" v-model="ActualPrice" border="none" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							备&emsp;&emsp;&emsp;&emsp;注:
						</view>
						<view class="right">
							<textarea confirmType="done" v-model="params.note" placeholder="请输入备注" border="none"
								:autoHeight="true"></textarea>
						</view>
					</view>
					<view class="cell">
						<view class="title" style="font-size: 26rpx;">
							相关照片:
						</view>
						<bc-uploadImage :multiple="true" :maxCount="3" :imgList="fileList3"
							@uploadSuccess="uploadSuccess" @uploadDelete="uploadDelete"></bc-uploadImage>
					</view>
				</view>
			</view>
		</view>
		<u-datetime-picker :show="showTime1" v-model="valueTime" mode="datetime" @confirm="handleConfirm3"
			@close="showTime1 = false" @cancel="showTime1 = false">
		</u-datetime-picker>
		
		<view class="btn">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>
	</view>
</template>

<script defer>
	import {
		wasteSaleOrderCreate
	} from '@/api/packageRecycle.js'
	export default {
		data() {
			return {
				value2: '',
				value3: '',
				showTime1: false,
				valueTime: Date.now(),
				fileList3: [],
				itemData: [],
				params: {
					supplier_id: 0,
					order_status: 0,
					buyer_name: "",
					buyer_phone: "",
					buyer_cert: "",
					buyer_company: "",
					buyer_address: "",
					image_list: [],
					note: "",
					waste_count: "0",
					waste_count_unit: "",
					waste_total_price: "0",
					waste_weight: "0",
					waste_weight_unit: "",
					order_create_time: "",
					waste_goods_list: [],
					waste_goods_list_by_recycle: []
				}
			};
		},
		computed: {
			Num() {
				let num = 0
				this.itemData.forEach(item => {
					num += Number(item.waste_count)
				})
				return num
			},
			ActualPrice() {
				let price = 0
				this.itemData.forEach(item => {
					price += Number(item.waste_total_price)
				})
				return parseFloat(Number(price.toFixed(2)))
			},
		},
		onLoad(options) {
		},
		onShow() {
			// if(uni.getStorageSync('checkedData')){
			// 	this.itemData = [...this.itemData, ...uni.getStorageSync('checkedData')]
			// 	uni.removeStorageSync('checkedData')
			// }
		},
		methods: {
			handleClear(){
				uni.showModal({
					title: '提示',
					content: '是否清空所有废弃物',
					success: (res) => {
						if (res.confirm) {
							this.itemData = []
						}
					}
				});
			},
			checkedData(data){
				console.log(data);
				this.itemData = [...this.itemData, ...data]
			},
			sendValue(DATA) {
				this.value2 = DATA.name
				this.params.supplier_id = DATA.customer_id
				this.params.buyer_name = DATA.name
				this.params.buyer_phone = DATA.phone
				this.params.buyer_cert = DATA.id_card_no
				this.params.buyer_address = DATA.address
			},
			handleClick2() {
				uni.navigateTo({
					url: "/pages/personnel/supplierSelectList?type=waste"
				})
			},
			handleClick3() {
				this.showTime1 = true
			},
			handleConfirm3(e) {
				this.showTime1 = false
				this.value3 = this.getOrderTime(e.value)
			},
			handleDelVal() {
				this.showTime1 = false
				this.value3 = ''
			},
			handleAdd() {
				let arr = this.itemData.map(item => item.id)
				
				if(arr.length > 0){
					uni.navigateTo({
						url: "/pages/packageRecycle/dispose/wasteGoodsList?selectArr=" + encodeURIComponent(JSON.stringify(arr))
					})
				}else{
					uni.navigateTo({
						url: "/pages/packageRecycle/dispose/wasteGoodsList"
					})
				}
			},
			handleDel(index){
				this.itemData.splice(index,1)
			},
			uploadSuccess(item) {
				this.fileList3.push({
					url: item
				})
			},
			uploadDelete(item) {
				this.fileList3.splice(item.index, 1)
			},
			handleCommit() {
				if (this.itemData.length <= 0) {
					uni.$u.toast('请选择处置包装');
					return
				}
				this.params.waste_goods_list = this.itemData
				this.params.waste_count = this.Num
				this.params.waste_total_price = this.ActualPrice
				this.params.order_create_time = this.value3
				if (this.fileList3.length > 0) {
					this.fileList3.forEach(item => this.params.image_list.push(item.url))
				}
				wasteSaleOrderCreate(this.params).then(res => {
					uni.$u.toast('开单成功');
					uni.redirectTo({
						url: "/pages/packageRecycle/orderDetail?type=sales&id=" + res.id
					})
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
		}
	}
</script>

<style>
	page{
		background-color: #f8f8f8;
	}
</style>
<style lang="scss" scoped>
	.box {
		padding-bottom: 120rpx;
		box-sizing: border-box;

		/deep/ .u-cell {
			background-color: #fff !important;
		}

		/deep/ .u-cell__body {
			padding: 25rpx 30rpx;
		}

		.cell {
			width: 100%;

			.item {
				padding: 20rpx 30rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;
				font-size: 25rpx;
				background-color: #fff;
				border-top: 1rpx solid #f8f8f8;

				.right {
					display: flex;
					align-items: center;
					font-size: 24rpx;

					text {
						margin-right: 10rpx;
					}
				}
			}
		}

		.scan {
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

		.btn {
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 120rpx;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;

			view {
				margin: 0 auto;
				margin-top: 20rpx;
				width: 90%;
				height: 80rpx;
				line-height: 80rpx;
				text-align: center;
				background-color: #eead1a;
				color: #fff;
				font-size: 26rpx;
			}
		}
		
		.goods {
			margin-top: 20rpx;
			.goods_item{
				padding: 0rpx 20rpx;
				.item {
					margin-bottom: 20rpx;
					padding: 20rpx 25rpx;
					width: 100%;
					color: #333;
					background-color: #fff;
					border-radius: 20rpx;
					// border: 1rpx solid #a8a7a8;
					.title{
						display: flex;
						justify-content: space-between;
						align-items: center;
						margin-bottom: 15rpx;
						font-size: 28rpx;
						padding-bottom: 10rpx;
						border-bottom: 1rpx solid #f8f8f8;
						text{
							flex: 1;
						}
						view{
							margin-left: 50rpx;
							display: flex;
							align-items: center;
							font-size: 25rpx;
							color: #92959b;
							/deep/ .u-icon{
								margin-top: 8rpx;
								margin-left: 5rpx;
							}
						}
					}
				
					.info {
						padding: 0rpx 10rpx;
						width: 100%;
						font-size: 24rpx;
						color: #92959b;
						.info_item{
							margin-bottom: 5rpx;
							display: flex;
							width: 100%;
							view:nth-child(1){
							}
							view:nth-child(2){
								flex: 1;
								color: #333;
							}
						}
					}
				}
			}
			
			.details {
				padding: 20rpx;
				box-sizing: border-box;
				background-color: #fff;

				.cell {
					padding: 30rpx 0rpx 0rpx 0rpx;
					box-sizing: border-box;

					.title {
						margin-bottom: 20rpx;
						font-size: 26rpx !important;
					}
				}

				.form {
					width: 100%;

					.item {
						padding: 20rpx 0rpx;
						display: flex;
						align-items: center;
						width: 100%;
						font-size: 25rpx;
						border-bottom: 1rpx solid #eaebec;

						.left {
							width: 245rpx;
						}

						.right {
							flex: 1;
							display: flex;

							input {
								width: 100%;
								font-size: 24rpx;
							}

							textarea {
								width: 100%;
								font-size: 24rpx;
							}
						}
					}
				}
			}
		}
	}
</style>