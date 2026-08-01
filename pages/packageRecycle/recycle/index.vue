<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" @click.prevent="closeCheck">
		<bc-title bgColor="#37dca5" color1="#fff" color2="#fff" title="废弃包装回收登记" :showBack="true"></bc-title>
		<view class="cell">
			<view class="item" @click="handleClick2">
				<view class="left">
					包装交回者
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
			<view class="item" @click="handleQr">
				<view class="img" style="background-color: #37dca5;">
					<u-icon name="scan" color="#fff" size="80rpx"></u-icon>
				</view>
				<view class="text">
					扫描二维码
				</view>
			</view>
		</view>
		<!-- 商品列表 -->
		<view class="goods">
			<view class="goods_item">
				<checkbox-group @change="handleChange">
					<view class="item" v-for="(item, index) in itemData" :key="index" :id="`item${index}`">
						<view class="top">
							<view class="check">
								<checkbox :value="`${index}`" :checked="item.isChecked" />
							</view>
							<view class="img">
								<image v-if="item.image" :src="item.image" mode=""></image>
								<image v-else src="../../../static/a.png" mode=""></image>
							</view>
							<view class="name">{{item.typeName ? item.typeName : ''}}{{item.waste_name}}</view>
							<view class="fold" @click="item.isFold = !item.isFold">
								<text>{{item.isFold ? '展开' : '收起'}}</text>
								<u-icon :class="[item.isFold ? '' : 'active']" name="arrow-right" color="#92959b" size="36rpx"></u-icon>
							</view>
						</view>
						<view class="bottom" v-show="!item.isFold">
							<view class="info">
								<view class="select">
									<view class="select_item" v-if="item.type === 1 || item.type === 3">
										<text>类&emsp;&emsp;型：</text>
										<view class="select_item_input">
											<view class="input">
												<input type="text" v-model="item.waste_shape">
												<view class="select_down"
													v-if="selectIndex === index && selectName === 'container'">
													<view
														v-for="(it,i) in item.type === 1 ? pesticideContainer : fertilizerContainer"
														:key="i" @click.stop="handleClick(it,'waste_shape',index)">
														{{it}}
													</view>
												</view>
											</view>
											<view class="icon" @click.stop="handlePop('container', index)">
												<u-icon name="arrow-down" color="#92959b" size="26rpx"></u-icon>
											</view>
										</view>
									</view>
									<view class="select_item" v-if="item.type !== 4">
										<text>材&emsp;&emsp;质：</text>
										<view class="select_item_input">
											<view class="input">
												<input type="text" v-model="item.waste_type">
												<view class="select_down"
													v-if="selectIndex === index && selectName === 'material'">
													<view
														v-for="(it,i) in item.type === 1 ? pesticideMaterial : fertilizerMaterial"
														:key="i" @click.stop="handleClick(it,'waste_type',index)">{{it}}
													</view>
												</view>
											</view>
											<view class="icon" @click.stop="handlePop('material', index)">
												<u-icon name="arrow-down" color="#92959b" size="26rpx"></u-icon>
											</view>
										</view>
									</view>
									<view class="select_item" v-if="item.type === 4">
										<text>类&emsp;&emsp;型：</text>
										<view class="select_item_input" @click.stop="handlePop('color', index)">
											<view class="input">
												<input type="text" v-model="item.waste_shape">
											</view>
											<view class="icon" style="opacity: 0;">
											</view>
										</view>
									</view>
								</view>
								<view class="cell">
									<view class="title bc-musts">
										回收数量：
									</view>
									<view class="input">
										<input class="input_item" v-model="item.waste_count" placeholder="请输入"
											type="number" />
										<view class="select_item">
											<input type="text" v-model="item.waste_count_unit">
											<view class="icon" style="justify-content: center;"
												@click.stop="handlePop('num', index)">
												<u-icon name="arrow-down" color="#92959b" size="26rpx"></u-icon>
											</view>
											<view class="select_down"
												v-if="selectIndex === index && selectName === 'num'">
												<view v-for="(it,i) in num" :key="i"
													@click.stop="handleClick(it,'waste_count_unit',index)">{{it}}</view>
											</view>
										</view>
									</view>
								</view>
								<view class="cell">
									<view class="title">
										回收单价：
									</view>
									<view class="input">
										<input class="input_item" v-model="item.waste_price" placeholder="请输入"
											type="number" />
										<text>元</text>
									</view>
								</view>
								<view class="cell">
									<view class="title">
										回收总价：
									</view>
									<view class="input">
										<input class="input_item" type="text" disabled
											:value="item.waste_count * item.waste_price" />
										<text>元</text>
									</view>
								</view>
							</view>
						</view>
					</view>
				</checkbox-group>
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
		<bc-popup :show="showPop" mode="bottom" :round="10" @close="showPop = false">
			<view class="lately_title">选择回收包装类型</view>
			<view class="pop_btn">
				<view class="pop_btn_item" @click="handleSelect('农膜',2)">
					<view class="img">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/c654810cd02647ba955886ce3652ac3b.png" mode=""></image>
					</view>
					农膜
				</view>
				<view class="pop_btn_item" @click="handleSelect('肥料',3)">
					<view class="img">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/14acad9f4aa14c09968a56191732772f.png" mode=""></image>
					</view>
					肥料
				</view>
				<view class="pop_btn_item" @click="handleSelect('其他',4)">
					<view class="img">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/9616b789e05c4db4902a04815cef06ad.png" mode=""></image>
					</view>
					其他
				</view>
			</view>
		</bc-popup>

		<view class="btn">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>
	</view>
</template>

<script defer>
	import {
		codeSearch
	} from '@/api/goods.js'
	import {
		wasteBuyOrderCreate
	} from '@/api/packageRecycle.js'
	export default {
		data() {
			return {
				showPop: false,
				scanData: {},
				selectIndex: 0,
				selectName: '',
				value2: '',
				value3: '',
				showTime1: false,
				valueTime: Date.now(),
				fileList3: [],
				pesticideContainer: ['瓶', '袋', '桶', '其他', '无'],
				pesticideMaterial: ['玻璃', '塑料', '金属', '铝箔', '其他', '无'],
				fertilizerContainer: ['瓶', '袋', '桶', '其他', '无'],
				fertilizerMaterial: ['PP', 'PE', '纸塑复合', '其他', '无'],
				size: ['大号', '中号', '小号', '无'],
				num: ['个', '只', '袋', '瓶', '桶', '罐','斤', '千克'],
				unitPrice: ['斤', '千克', '个', '只', '袋', '瓶', '桶', '罐'],
				weight: ['斤', '千克'],
				itemData: [{
						type: 1,
						goods_id: '',
						waste_name: '农药',
						waste_shape: '无',
						waste_type: '无',
						waste_size: '无',
						waste_price: '',
						waste_total_price: '',
						waste_count: '',
						waste_count_unit: '个',
						waste_weight: '',
						waste_weight_unit: '',
						isFold: false,
						isChecked: false,
						image: 'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/7a8fb69b640842d29cf5f65801568209.png'
					},
					{
						type: 2,
						goods_id: '',
						waste_name: '农膜',
						waste_shape: '无',
						waste_type: '无',
						waste_size: '无',
						waste_price: '',
						waste_total_price: '',
						waste_count: '',
						waste_count_unit: '个',
						waste_weight: '',
						waste_weight_unit: '',
						isFold: false,
						isChecked: false,
						image: 'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/c654810cd02647ba955886ce3652ac3b.png'
					},
					{
						type: 3,
						goods_id: '',
						waste_name: '肥料',
						waste_shape: '无',
						waste_type: '无',
						waste_size: '无',
						waste_price: '',
						waste_total_price: '',
						waste_count: '',
						waste_count_unit: '个',
						waste_weight: '',
						waste_weight_unit: '',
						isFold: false,
						isChecked: false,
						image: 'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/14acad9f4aa14c09968a56191732772f.png'
					},
					{
						type: 4,
						goods_id: '',
						waste_name: '其他',
						waste_shape: '无',
						waste_type: '无',
						waste_size: '无',
						waste_price: '',
						waste_total_price: '',
						waste_count: '',
						waste_count_unit: '个',
						waste_weight: '',
						waste_weight_unit: '',
						isFold: false,
						isChecked: false,
						image: 'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/9616b789e05c4db4902a04815cef06ad.png'
					}
				],
				params: {
					customer_id: "",
					order_status: 1,
					sale_name: "",
					sale_phone: "",
					sale_cert: "",
					sale_company: "",
					sale_address: "",
					image_list: [],
					note: "",
					waste_count: "",
					waste_count_unit: "",
					waste_total_price: "",
					waste_weight: "",
					waste_weight_unit: "",
					order_create_time: "",
					waste_goods_list: []
				}
			};
		},
		computed: {
			Num() {
				let num = 0
				this.itemData.forEach(item => {
					if (item.isChecked) {
						num += Number(item.waste_count)
					}
				})
				return num
			},
			Price() {
				let price = 0
				this.itemData.forEach(item => {
					price += Number(item.waste_price) * Number(item.waste_count)
				})
				return parseFloat(Number(price.toFixed(2)))
			},
			ActualPrice() {
				let price = 0
				this.itemData.forEach(item => {
					if (item.isChecked) {
						price += Number(item.waste_count) * Number(item.waste_price)
					}
				})
				return parseFloat(Number(price.toFixed(2)))
			},
		},
		onLoad(options) {
		},
		onShow(options) {
			uni.$on('scancodedate', (data) => {
				if (data.code) {
					this.getGoodsData(data.code)
				} else {
					uni.$u.toast('扫码失败,请重新扫描');
				}
			})
		},
		onHide() {
			uni.$off('scancodedate')
		},
		onUnload() {
			uni.$off('scancodedate')
		},
		methods: {
			closeCheck(){
				this.selectName = ''
				this.selectIndex = 0
			},
			sendCustomerValue(DATA) {
				this.value2 = DATA.name
				this.params.customer_id = DATA.customer_id
				this.params.sale_name = DATA.name
				this.params.sale_phone = DATA.phone
				this.params.sale_cert = DATA.id_card_no
				this.params.sale_address = DATA.address
			},
			handlePop(name, index) {
				if (this.selectName === name) {
					this.selectName = ''
					this.selectIndex = 0
				} else {
					this.selectName = name
					this.selectIndex = index
				}
			},
			handleClick(value, tag, index) {
				this.itemData[index][tag] = value
				this.selectName = ''
				this.selectIndex = 0
			},
			handleClick2() {
				uni.navigateTo({
					url: "/pages/personnel/customerSelectList?type=waste"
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
			handleChange(val) {
				this.itemData.forEach(item => item.isChecked = false)
				if (val.detail.value.length > 0) {
					val.detail.value.forEach(item => this.itemData[item].isChecked = true)
				}
			},
			handleQr() {
				uni.scanCode({
					success: (res) => {
						this.getGoodsData(res.result)
					},
					catch (e) {
						uni.$u.toast('扫码失败,请重新扫描');
					}
				});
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
				let selectArr = this.itemData.filter(item => item.isChecked)
				if (selectArr.length <= 0) {
					uni.$u.toast('请选择回收包装');
					return
				}
				for(let i = 0; i <= this.itemData.length - 1; i++){
					if(this.itemData[i].isChecked ? !this.itemData[i].waste_count : false){
						uni.$u.toast('第' + (i + 1) + '个包装数量未填写');
						return
					}
				}
				this.params.waste_goods_list = selectArr
				this.params.waste_count = this.Num
				this.params.waste_total_price = this.ActualPrice
				this.params.order_create_time = this.value3
				if (this.fileList3.length > 0) {
					this.fileList3.forEach(item => this.params.image_list.push(item.url))
				}

				wasteBuyOrderCreate(this.params).then(res => {
					uni.$u.toast('开单成功');
					setTimeout(() =>{
						uni.redirectTo({
							url: "/pages/packageRecycle/orderDetail?type=buy&id=" + res.id
						})
					},300)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getGoodsData(code) {
				codeSearch({
					goods_keyword: code
				}).then(res => {
					if (res.length > 0) {
						// 判断是否已存在该包装
						let Index = this.itemData.findIndex(item => item.waste_name === res[0].goods_name)
						if(Index !== -1){
							this.itemData[Index].waste_count  = Number(this.itemData[Index].waste_count) + 1
							return
						}
						// 判断是否为农药
						if (res[0].goods_pd_no) {
							let obj = {
								typeName: '(农药)-',
								type: 1,
								goods_id: '',
								waste_name: res[0].goods_name,
								waste_shape: '无',
								waste_type: '无',
								waste_size: '无',
								waste_price: '',
								waste_total_price: '',
								waste_count: '1',
								waste_count_unit: '个',
								waste_weight: '',
								waste_weight_unit: '',
								isFold: false,
								isChecked: true,
								image: res[0].goods_suggest.length > 0 && res[0].goods_suggest[0].goods_image ? res[0].goods_suggest[0].goods_image : ''
							}
							this.itemData.splice(0, 0, obj);
							this.$nextTick(() =>{
								uni.pageScrollTo({
									selector: `#item0`,
									duration: 100
								});
							})
						} else {
							this.showPop = true
							this.scanData = res[0]
						}
					} else {
						uni.$u.toast('暂无信息');
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleSelect(name, type){
				this.showPop = false
				let Index = this.itemData.findIndex(item => item.waste_name === name)
				let obj = {
					typeName: type === 2 ? '(农膜)-' : type === 3 ? '(肥料)-' : '(其他)-',
					type: type,
					goods_id: '',
					waste_name: this.scanData.goods_name,
					waste_shape: '无',
					waste_type: '无',
					waste_size: '无',
					waste_price: '',
					waste_total_price: '',
					waste_count: '1',
					waste_count_unit: '个',
					waste_weight: '',
					waste_weight_unit: '',
					isFold: false,
					isChecked: true,
					image: this.scanData.goods_image ? this.scanData.goods_image : ''
				}
				this.itemData.splice(0, 0, obj);
				this.$nextTick(() =>{
					uni.pageScrollTo({
						selector: `#item0`,
						duration: 100
					});
				})
			}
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
				background-color: #37dca5;
				color: #fff;
				font-size: 26rpx;
			}
		}
		.lately_title {
			padding: 20rpx 0rpx;
			box-sizing: border-box;
			width: 100%;
			text-align: center;
			font-size: 28rpx;
			font-weight: bold;
			background-color: #fff;
			border-radius: 40rpx 40rpx 0rpx 0rpx;
		}
		
		.pop_btn {
			display: flex;
			align-items: center;
			justify-content: space-around;
			padding: 10rpx 30rpx 30rpx;
			box-sizing: border-box;
			width: 100%;
		
			// height: 200rpx;
			.pop_btn_item {
				padding: 20rpx;
				box-sizing: border-box;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				font-size: 26rpx;
		
				.img {
					width: 100rpx;
					height: 100rpx;
		
					image {
						width: 100rpx;
						height: 100rpx;
					}
				}
			}
		}

		.goods {
			margin-top: 20rpx;
			width: 100%;
			font-size: 26rpx;

			.goods_item {
				padding: 20rpx;

				.item {
					margin-bottom: 20rpx;
					height: 100%;
					// border: 1rpx solid #ccc;
					background-color: #fff;

					input {
						text-align: center;
					}

					.top {
						padding: 10rpx;
						display: flex;
						align-items: center;
						background-color: #ededee;

						.check {
							padding-left: 10rpx;
							height: 100%;
						}

						.img {
							margin-right: 10rpx;
							width: 80rpx;
							height: 80rpx;
							image {
								width: 80rpx;
								height: 80rpx;
							}
						}

						.name {
							font-size: 25rpx;
							flex: 1;
						}
						.fold{
							display: flex;
							align-items: center;
							font-size: 23rpx;
						}
						.active{
							transform: rotate(90deg);
							transition: .5;
						}
					}

					.bottom {
						.info {
							padding: 10rpx;

							.select {
								.select_item {
									margin-bottom: 10rpx;
									display: flex;
									align-items: center;
									width: 100%;

									text {
										font-size: 24rpx;
									}

									.select_item_input {
										display: flex;
										flex: 1;

										.input {
											position: relative;
											margin-right: 20rpx;
											width: 60%;
											border-bottom: 1rpx solid #ededee;
											flex: 1;

											input {
												height: 56rpx !important;
												border: none;
												font-size: 24rpx !important;
											}

											.select_down {
												position: absolute;
												left: 0;
												top: 56rpx;
												width: 100%;
												font-size: 22rpx;
												border: 1rpx solid #ededee;
												background-color: #fff;
												z-index: 9;

												view {
													padding: 10rpx 5rpx;
													text-align: center;
												}
											}
										}



										.icon {
											display: flex;
											justify-content: center;
											width: 35%;
											height: 56rpx;
											background-color: #ededee;
										}


									}
								}
							}

							.cell {
								margin-bottom: 10rpx;
								display: flex;
								align-items: center;
								font-size: 24rpx;

								.title {}

								.input {
									display: flex;
									align-items: center;
									justify-content: space-between;
									flex: 1;

									.input_item {
										margin-right: 20rpx;
										width: 60%;
										height: 56rpx !important;
										border-bottom: 1rpx solid #ededee;
										font-size: 24rpx !important;
									}

									text {
										width: 35%;
									}

									.select_item {
										position: relative;
										display: flex;
										align-items: center;
										width: 35%;
										border: 1rpx solid #ededee;

										input {
											width: 70%;
											height: 56rpx !important;
											border: none;
											font-size: 24rpx !important;
											flex: 1;
										}

										.icon {
											display: flex;
											justify-content: center;
											width: 30%;
											height: 56rpx;
											background-color: #ededee;
										}

										.select_down {
											position: absolute;
											left: 0;
											top: 56rpx;
											width: 100%;
											font-size: 22rpx;
											border: 1rpx solid #ededee;
											background-color: #fff;
											z-index: 9;

											view {
												padding: 10rpx 5rpx;
												text-align: center;
											}
										}
									}
								}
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