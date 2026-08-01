<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="店铺设置" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="form">
				<view class="item">
					<view class="left">
						店铺名称:
					</view>
					<view class="right">
						<input type="text" v-model="shopObj.name" placeholder="请输入店铺名称" />
					</view>
				</view>

				<view class="item">
					<view class="left">
						店铺类型:
					</view>
					<view class="right" @click="handleShow(1)">
						<input style="pointer-events: none;" disabled type="text" v-model="shop_type" placeholder="请选择店铺类型" />
					</view>
				</view>
				<view class="item">
					<view class="left">
						店铺状态:
					</view>
					<view class="right" @click="handleShow(2)">
						<input style="pointer-events: none;" disabled type="text" v-model="shop_status" placeholder="请选择店铺状态" />
					</view>
				</view>
				<view class="item">
					<view class="left">
						店铺省市区:
					</view>
					<view class="right" @click="handleShow(3)">
						<input style="pointer-events: none;" disabled type="text" v-model="addressValue" placeholder="请选择省市区地址" />
					</view>
				</view>
				<view class="item">
					<view class="left">
						店铺详细地址:
					</view>
					<view class="right">
						<input type="text" v-model="shopObj.address" placeholder="请输入店铺地址" />
					</view>
				</view>
				<view class="item">
					<view class="left">
						店铺经度:
					</view>
					<view class="right" style="display: flex;flex-direction: row;padding-right: 20rpx;box-sizing: border-box;">
						<input type="text" v-model="shopObj.longitude" placeholder="请输入经度" />
						<u-icon name="map-fill" color="#6cd12d" size="45rpx" @click="handleGetLoca"></u-icon>
					</view>
				</view>
				<view class="item">
					<view class="left">
						店铺纬度:
					</view>
					<view class="right">
						<input type="text" v-model="shopObj.latitude" placeholder="请输入纬度" />
					</view>
				</view>
				<view class="item">
					<view class="left">
						店铺备注:
					</view>
					<view class="right">
						<textarea confirmType="done" :autoHeight="true" border="none" v-model="shopObj.note"
							placeholder="请输入备注"></textarea>
					</view>
				</view>
				<view class="item">
					<view class="left">
						是否显示价格:
					</view>
					<view class="right" v-if="isShowPop">
						<u-radio-group v-model="shopObj.show_price" activeColor="#00c250">
							<u-radio style="margin-right: 40rpx;" shape="circle" label="显示" :name="true"></u-radio>
							<u-radio shape="circle" label="不显示" :name="false"></u-radio>
						</u-radio-group>
					</view>
				</view>
				<view class="item">
					<view class="left">
						是否显示库存:
					</view>
					<view class="right" v-if="isShowPop">
						<u-radio-group v-model="shopObj.show_stock" activeColor="#00c250">
							<u-radio style="margin-right: 40rpx;" shape="circle" label="显示" :name="true"></u-radio>
							<u-radio shape="circle" label="不显示" :name="false"></u-radio>
						</u-radio-group>
					</view>
				</view>
				<view class="item">
					<view class="left">
						是否显示销量:
					</view>
					<view class="right" v-if="isShowPop">
						<u-radio-group v-model="shopObj.show_sales" activeColor="#00c250">
							<u-radio style="margin-right: 40rpx;" shape="circle" label="显示" :name="true"></u-radio>
							<u-radio shape="circle" label="不显示" :name="false"></u-radio>
						</u-radio-group>
					</view>
				</view>
				<view class="item">
					<view class="left">
						是否显示商品:
					</view>
					<view class="right" v-if="isShowPop">
						<u-radio-group v-model="shopObj.show_goods" activeColor="#00c250">
							<u-radio style="margin-right: 40rpx;" shape="circle" label="显示" :name="true"></u-radio>
							<u-radio shape="circle" label="不显示" :name="false"></u-radio>
						</u-radio-group>
					</view>
				</view>
				<view class="item">
					<view class="left">
						店铺物流配置:
					</view>
					<view class="right">
						<view class="check" v-for="(item,index) in delivery_info" :key="item.delivery_type">
							<view class="left" @click="handleCheck(item,index)">
								<u-icon v-if="item.status === 1" name="checkmark-circle-fill" color="#00c250" size="43rpx"></u-icon>
								<u-icon v-else name="checkmark-circle-fill" color="#c9cacd" size="43rpx"></u-icon>
								{{ item.delivery_type_info }}
							</view>
							<view class="btnss" @click="handleEdit(item,index)" v-if="item.status === 1">
								<u-icon name="edit-pen-fill" color="#00c250" size="43rpx"></u-icon>
							</view>
						</view>
					</view>
				</view>
				<view class="item">
					<view class="left">
						店铺logo:
					</view>
					<view class="right">
						<bc-uploadImage :maxCount="1" :imgList="fileList3" @uploadSuccess="afterRead" @uploadDelete="deletePic"></bc-uploadImage>
					</view>
				</view>
				<view class="item">
					<view class="left">
						店铺背景:
					</view>
					<view class="right">
						<bc-uploadImage :maxCount="1" :imgList="fileList4" @uploadSuccess="afterRead1" @uploadDelete="deletePic1"></bc-uploadImage>
					</view>
				</view>
			</view>
			<view class="btn">
				<view class="" @click="handleAdd">
					确认
				</view>
			</view>
		</view>
		<view class="pops" v-show="showPop" @click="handleClose">
			<view class="boxs">
				<view class="form" @click.stop>
					<view class="item">
						<view class="left bc-must-form">
							配送方式:
						</view>
						<view class="right">
							<input disabled v-model="delivery.delivery_type_info" border="none" :disabled="true" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							配送费用:
						</view>
						<view class="right">
							<input type="number" v-model="delivery.delivery_fee" border="none" placeholder="请输入" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							配送说明:
						</view>
						<view class="right">
							<input v-model="delivery.delivery_note" border="none" placeholder="请输入" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							配送范围:
						</view>
						<view class="right">
							<input v-model="delivery.delivery_range" border="none" placeholder="请输入" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							配送最低金额:
						</view>
						<view class="right">
							<input type="number" v-model="delivery.delivery_min_amount" border="none" placeholder="请输入" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							优先级:
						</view>
						<view class="right">
							<input type="number" v-model="delivery.priority" border="none" placeholder="请输入" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							备注:
						</view>
						<view class="right">
							<input v-model="delivery.note" border="none" placeholder="请输入" />
						</view>
					</view>
				</view>
				<view class="btns">
					<view class="" @click.stop="handleCommit">
						确认
					</view>
				</view>
			</view>
		</view>
		<bc-area v-model="show" @confirm="confirm" :default-value="defaultValue"></bc-area>
		<u-picker v-if="isShowPop" keyName="label" :show="showUnit" :columns="columnsUnit" @cancel="showUnit = false"
			@confirm="handleConfirm3" :closeOnClickOverlay="true" @close="showUnit = false"></u-picker>
		<u-picker v-if="isShowPop" keyName="label" :show="showSpec" :columns="columnsSpec" @cancel="showSpec = false"
			@confirm="handleConfirm4" :closeOnClickOverlay="true" @close="showSpec = false"></u-picker>
	</view>
</template>

<script>
	import {
		miniShopConfigInfo,
		miniShopConfigUpdate,
		miniShopDeliveryInfoUpdate
	} from '@/api/smallProgram.js'
	export default {
		data() {
			return {
				showPop: false,
				isShowPop: false,
				showUnit: false,
				showSpec: false,
				columnsUnit: [
					[{
							label: '零售店',
							id: 1
						},
						{
							label: '经销商',
							id: 2
						},
						{
							label: '工厂',
							id: 3
						},
						{
							label: '服务商',
							id: 4
						},
						{
							label: '未知',
							id: 0
						},
					]
				],
				columnsSpec: [
					[{
						label: '开业',
						id: 1
					},{
						label: '歇业',
						id: -1
					}]
				],
				show: false,
				defaultValue: [],
				addressValue: '',
				// 导航栏高度
				navBarHeight: 90,
				shop_type: "",
				shop_status: "",
				shopObj: {
					shop_type: "",
					shop_status: "",
					name: "",
					logo: "",
					background: "",
					address: "",
					longitude: "",
					latitude: "",
					province_code: "",
					city_code: "",
					area_code: "",
					province: "",
					city: "",
					area: "",
					show_price: "1",
					show_stock: "1",
					show_sales: "1",
					show_goods: "1",
					note: "",
					status: ""
				},
				delivery_info: [{
					delivery_type: 1,
					status: -1,
					delivery_type_info: "上门自提"
				},{
					delivery_type: 2,
					status: -1,
					delivery_type_info: "店铺配送"
				},{
					delivery_type: 3,
					status: -1,
					delivery_type_info: "快递"
				},{
					delivery_type: 4,
					status: -1,
					delivery_type_info: "其他"
				}],
				delivery: {
					delivery_type: 1,
					delivery_fee: "0",
					delivery_note: "0",
					delivery_range: "",
					delivery_min_amount: "0",
					status: 1,
					priority: 0,
					delivery_type_info: "上门自提",
					status_info: "有效",
					note: ""
				},
				rules: {},
				fileList3: [],
				fileList4: [],
				isEdit: false,
				type: ''
			};
		},
		onLoad(options) {
			this.getDetail()
		},
		onReady() {
			this.isShowPop = true
			this.$nextTick(() => {
				uni.hideLoading();
			})
		},
		onHide() {
			this.$nextTick(() => {
				uni.hideLoading();
			})
		},
		methods: {
			handleGetLoca(){
				uni.showModal({
					title: '提示',
					content: '是否允许获取经纬度信息',
					success: (res) => {
						if (res.confirm) {
							this.getLocation()
						}
					}
				});
			},
			getLocation(num){
				uni.showLoading({
					title: '获取中'
				});
				uni.getLocation({
					type: 'wgs84',
					highAccuracyExpireTime: 6000,
					isHighAccuracy: true,
					success: (res) => {
						console.log(res,11111111);
						uni.hideLoading();
						this.shopObj.longitude = res.longitude
						this.shopObj.latitude = res.latitude
						setTimeout(() =>{
							uni.showToast({
								title: '获取成功',
								icon: 'success',
									uration: 2000
							});
						},100)
					},
					fail(err) {
						console.log(err,123);
						uni.hideLoading();
						setTimeout(() =>{
							uni.$u.toast('获取经纬度失败，请检查是否开启位置定位')
						},100)
					}
				});
			},
			handleCheck(item, index){
				// 1选中，-1未选中
				if(item.status === 1){
					uni.showModal({
						title: '提示',
						content: '是否取消(' + item.delivery_type_info + ')',
						success: (res) => {
							if (res.confirm) {
								item.status = -1
								uni.showLoading({
									title: '取消中'
								});
								this.changeStatus(item)
							}
						}
					});
				}else{
					// item.status = 1
					this.showPop = true
					this.delivery = item
				}
			},
			handleEdit(item, index){
				this.showPop = true
				this.delivery = item
			},
			handleCommit(){
				this.delivery.status = 1
				miniShopDeliveryInfoUpdate(this.delivery).then(res => {
					this.getDetail()
					this.showPop = false
					uni.showToast({
						title: '操作成功',
						icon: 'success',
						uration: 2000
					});
				}).catch(err => {
					uni.$u.toast(err.msg);
					this.showPop = false
				})
			},
			changeStatus(item){
				miniShopDeliveryInfoUpdate(item).then(res => {
					uni.hideLoading();
					uni.showToast({
						title: '取消成功',
						icon: 'success',
						uration: 2000
					});
					this.getDetail()
				}).catch(err => {
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
			handleClose() {
				this.showPop = false
			},
			handleShow(index) {
				if (index === 1) {
					this.showUnit = !this.showUnit
				} else if (index === 2) {
					this.showSpec = !this.showSpec
				} else if (index === 3) {
					this.show = !this.show
				}
			},
			handleConfirm3(e) {
				this.showUnit = false
				this.shop_type = e.value[0].label
				this.shopObj.shop_type = e.value[0].id
			},
			handleConfirm4(e) {
				this.showSpec = false
				this.shop_status = e.value[0].label
				this.shopObj.shop_status = e.value[0].id
			},
			goBack() {
				uni.navigateBack()
			},
			afterRead(item) {
				this.fileList3.push({
					url: item
				})
			},
			deletePic(event) {
				this.fileList3.splice(event.index, 1)
			},
			afterRead1(item) {
				this.fileList4.push({
					url: item
				})
			},
			deletePic1(event) {
				this.fileList4.splice(event.index, 1)
			},
			confirm(val) {
				this.addressValue = val.map(item => {
					return item.name
				}).join('/')
				this.shopObj.province_code = val[0].code
				this.shopObj.city_code = val[1].code
				this.shopObj.area_code = val[2].code
				this.shopObj.province = val[0].name
				this.shopObj.city = val[1].name
				this.shopObj.area = val[2].name
				this.show = false
			},
			handleAdd() {
				uni.showLoading({
					title: '保存中'
				});
				if (this.fileList3.length > 0) {
					this.shopObj.logo = this.fileList3[0].url
				}else{
					this.shopObj.logo = ''
				}
				if (this.fileList4.length > 0) {
					this.shopObj.background = this.fileList4[0].url
				}else{
					this.shopObj.background = ''
				}
				miniShopConfigUpdate(this.shopObj).then(res => {
					uni.hideLoading();
					uni.showToast({
						title: '保存成功',
						icon: 'success',
						duration: 2000
					})
					this.getDetail()
				}).catch(err => {
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
			getDetail() {
				miniShopConfigInfo({
					company_id: uni.getStorageSync('userInfo').user_company_id
				}).then(res => {
					this.shopObj.shop_type = res.shop_type ? res.shop_type : ''
					this.shopObj.shop_status = res.shop_status ? res.shop_status : ''
					this.shopObj.name = res.name ? res.name : ''
					this.shopObj.logo = res.logo ? res.logo : ''
					this.shopObj.background = res.background ? res.background : ''
					this.shopObj.address = res.address ? res.address : ''
					this.shopObj.longitude = res.longitude ? res.longitude : uni.getStorageSync('location').longitude ? uni.getStorageSync('location').longitude : ''
					this.shopObj.latitude = res.latitude ? res.latitude : uni.getStorageSync('location').latitude ? uni.getStorageSync('location').latitude : ''
					this.shopObj.province_code = res.province_code ? res.province_code : ''
					this.shopObj.city_code = res.city_code ? res.city_code : ''
					this.shopObj.area_code = res.area_code ? res.area_code : ''
					this.shopObj.province = res.province ? res.province : "",
					this.shopObj.city = res.city ? res.city : "",
					this.shopObj.area = res.area ? res.area : "",
					this.shopObj.show_price = res.show_price,
					this.shopObj.show_stock = res.show_stock,
					this.shopObj.show_sales = res.show_sales,
					this.shopObj.show_goods = res.show_goods,
					this.shopObj.note = res.note ? res.note : ''
					this.shopObj.status = res.status ? res.status : ''
					this.shop_status = res.shop_status === 1 ? '开业' : '歇业'
					this.shop_type = res.shop_type_info
					if (res.logo) {
						this.fileList3 = [{
							url: res.logo
						}]
					}
					if (res.background) {
						this.fileList4 = [{
							url: res.background
						}]
					}
					this.addressValue = res.province + res.city + res.area
					
					if(res.delivery_info.length>0){
						res.delivery_info.forEach(item =>{
							if(item.delivery_type === 1){
								this.delivery_info[0] = item
							}else if(item.delivery_type === 2){
								this.delivery_info[1] = item
							}else if(item.delivery_type === 3){
								this.delivery_info[2] = item
							}else if(item.delivery_type === 4){
								this.delivery_info[3] = item
							}
						})
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100%;
		background-color: #f8f8f8;

		.content {
			padding: 0rpx 20rpx 20rpx 40rpx;
			width: 100%;
			background-color: #fff;
			box-sizing: border-box;
			border-top: 1rpx solid #f8f8f8;

			.form {
				padding-bottom: 120rpx;
				box-sizing: border-box;
				width: 100%;
				background-color: #fff;

				.item {
					padding: 20rpx 0rpx;
					display: flex;
					align-items: center;
					width: 100%;
					font-size: 25rpx;
					border-bottom: 1rpx solid #eaebec;

					.left {
						width: 220rpx;
					}

					.right {
						flex: 1;
						display: flex;
						flex-direction: column;

						input {
							width: 100%;
						}

						textarea {
							width: 100%;
							font-size: 24rpx;
						}
						.check{
							margin-bottom: 20rpx;
							display: flex;
							.left{
								display: flex;
							}
							.btnss{
								width: 100rpx;
							}
						}
					}
				}
			}

			.btn {
				position: fixed;
				left: 50%;
				bottom: 50rpx;
				transform: translate(-50%, 0);
				padding: 0rpx 40rpx;
				width: 100%;
				box-sizing: border-box;
				z-index: 9999;

				view {
					margin-bottom: 20rpx;
					width: 100%;
					height: 80rpx;
					background-color: #6cd12d;
					border-radius: 10rpx;
					font-size: 26rpx;
					text-align: center;
					line-height: 80rpx;
					color: #fff;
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
			z-index: 999999;
		
			.boxs {
				padding: 20rpx;
				position: absolute;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				width: 600rpx;
				border-radius: 20rpx;
				background-color: #fff;
				box-sizing: border-box;
		
				.swipes {
					margin: 0 auto;
					width: 500rpx;
					height: 500rpx;
				}
		
				.btns {
					margin-top: 20rpx;
					width: 100%;
		
					view {
						margin: 0 auto;
						margin-bottom: 20rpx;
						width: 90%;
						height: 88rpx;
						background-color: #6cd12d;
						font-size: 25rpx;
						color: #fff;
						text-align: center;
						line-height: 88rpx;
					}
				}
				.form{
					padding: 20rpx;
					width: 100%;
					box-sizing: border-box;
					.item{
						padding: 20rpx 0rpx;
						display: flex;
						align-items: center;
						width: 100%;
						font-size: 25rpx;
						border-bottom: 1rpx solid #eaebec;
						.left{
							width: 225rpx;
						}
						.right{
							flex: 1;
							display: flex;
							input{
								width: 100%;
							}
							textarea{
								width: 100%;
								font-size: 24rpx;
							}
						}
					}
					.tip{
						font-size: 22rpx;
						color: red;
					}
				}
			}
		
			.main_box {
				position: fixed;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				width: 100%;
				height: 600rpx;
				background-color: #fff;
				.tip{
					font-size: 24rpx;
				}
			}
		}
	}

	/deep/ .u-form-item__body__left__content__label {
		font-size: 25rpx;
	}

	/deep/ .uni-input-input {
		font-size: 24rpx;
	}

	/deep/ .input-placeholder {
		font-size: 24rpx;
	}
</style>