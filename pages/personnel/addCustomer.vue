<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="isEdit? '编辑客户' : '添加客户'" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="cell">
				<view class="form">
					<view class="item bc-must-form">
						<view class="left">
							客户名称:
						</view>
						<view class="right">
							<input v-model="customerrObj.name" border="none" placeholder="请输入客户名称" />
						</view>
					</view>
					<view class="item">
						<view class="left bc-must-form">
							客户电话:
						</view>
						<view class="right">
							<input type="tel" v-model="customerrObj.phone" border="none" placeholder="请输入客户电话" />
						</view>
					</view>
					<view class="item">
						<view :class="['left', salesEdit ? 'bc-must-form' : '']">
							证件号码:
						</view>
						<view class="right">
							<input maxlength="18" v-model="customerrObj.id_card_no" border="none" placeholder="请输入客户证件号码" />
							<view class="right_btn" @click="handleChange">
								拍照识别
							</view>
						</view>
					</view>
					<view class="item">
						<view class="left">
							客户类型:
						</view>
						<view class="right">
							<input @click="handleShow1" disabled v-model="customerType" border="none" placeholder="请选择客户类型" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							邮箱:
						</view>
						<view class="right">
							<input v-model="customerrObj.email" border="none" placeholder="请输入邮箱" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							省市区:
						</view>
						<view class="right" @click="handleShow">
							<input style="pointer-events: none;" disabled disabledColor="#ffffff" v-model="addressValue" border="none"
							placeholder="请选择省市区" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							详细地址:
						</view>
						<view class="right">
							<textarea confirmType="done" :autoHeight="true" v-model="customerrObj.address" border="none" placeholder="请输入详细地址"></textarea>
						</view>
					</view>
					<view class="item">
						<view class="left">
							备注:
						</view>
						<view class="right">
							<textarea confirmType="done" :autoHeight="true" v-model="customerrObj.note" border="none" placeholder="请输入备注"></textarea>
						</view>
					</view>
					<view class="item">
						<view class="left">
							图片:
						</view>
						<view class="right">
							<bc-uploadImage :multiple="true" :maxCount="9" :imgList="fileList3" @uploadSuccess="afterRead" @uploadDelete="deletePic"></bc-uploadImage>
						</view>
					</view>
				</view>
			</view>
			<view class="btn">
				<view class="" @click="handleAdd">
					确认{{isEdit? '修改' : '添加'}}
				</view>
				<view v-if="isEdit && !salesEdit" class="" style="background-color: #e44d44;" @click="handleDel">
					删除
				</view>
			</view>
		</view>
		<bc-area v-model="show" @confirm="confirm" :default-value="defaultValue"></bc-area>
		<bc-picker :defaultIndex="pickerIndex" cancelText="取消" keyName="label"
			@cancel="showType = false" @confirm="handleConfirm" :show="showType" :columns="columnsType"
			@close="showType = false"></bc-picker>
		<bc-popup :show="showChange" mode="bottom" :round="10"  @close="showChange = false">
 			<view class="change_box">
 				<view class="change_item" @click="handleSelect(3)">
 					营业执照识别
 					<u-upload class="upload" :fileList="fileList4" @afterRead="afterRead2" name="3" multiple
 						:maxCount="1" :previewFullImage="false"></u-upload>
 				</view>
 				<view class="change_item" @click="handleSelect(1)">
 					身份证识别
 					<u-upload class="upload" :fileList="fileList4" @afterRead="afterRead2" name="3" multiple
 						:maxCount="1" :previewFullImage="false"></u-upload>
 				</view>
 			</view>
 		</bc-popup>
	</view>
</template>

<script defer>
	import config from '@/api/config.js'
	import {addCustomer,detailCustomer,updateCustomer} from '@/api/user.js'
	import {
		baiduCertOcr
	} from '@/api/pay.js'
	export default {
		data() {
			return {
				changeType: 3,
 				showChange: false,
				show: false,
				defaultValue: [],
				addressValue: '',
				// 导航栏高度
				navBarHeight: 90,
				customerrObj: {
					name: "",
					id_card_no: "",
					province: "",
					city: "",
					area: "",
					address: "",
					longitude: "",
					latitude: "",
					image: [],
					phone: "",
					email: "",
					note: "",
					category: 1,
					status: 1
				},
				rules: {},
				fileList3: [],
				fileList4: [],
				isEdit: false,
				type: '',
				ID: '',
				customerType: '普通客户',
				showType: false,
				pickerIndex: [0],
				columnsType: [
					{label: '普通客户', id: 1},
					{label: '个人客户', id: 2},
					{label: '公司客户', id: 3},
					{label: 'VIP客户', id: 4},
					{label: '销售客户', id: 5},
					{label: '采购客户', id: 6},
				],
				salesEdit: false
			};
		},
		onLoad(options) {
			// 编辑
			if(options.id){
				this.isEdit = true
				this.ID = options.id
				this.getDetail(this.ID)
			}
			if(options.type){
 				this.type = options.type
 			}
			// 判断是否为销售页面限制使用农药强制修改的客户信息
			if(options.salesEdit){
				this.salesEdit = true
			}
		},
		methods: {
			handleSelect(index){
 				this.changeType = index
 			},
 			handleChange(){
 				this.showChange = true
 			},
			handleShow1(){
				this.showType = true
			},
			handleConfirm(e,index){
				this.pickerIndex = [index]
				this.customerType = e.label
				this.customerrObj.category = e.id
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleGo() {
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse")
			},
			afterRead(item) {
				this.fileList3.push({
					url: item
				})
			},
			afterRead2(item) {
				this.showChange = false
				const {
					file
				} = item;
				uni.uploadFile({
					url: config.appUrl + "api/upload_image_to_wechat/",
					filePath: file[0].url,
					name: "image",
					success: (res) => {
						let obj = JSON.parse(res.data)
						uni.showLoading({
							title: '识别中'
						});
						this.getImgInfo(obj.data.image_url, this.changeType)
					},
					fail: (err) => {
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			getImgInfo(url,type){
				// index: 1管理员身份证正面，2管理员身份证反面，3营业执照，4法人正面，5法人反面
				baiduCertOcr({
					image: url,
					image_type: type // 1身份证正面，2身份证国徽面，3营业执照 
				}).then(res =>{
					console.log(res,11111111);
					if(type === 3){
 						if(res.社会信用代码){
 							this.customerrObj.id_card_no = res.社会信用代码 || ''
 							this.customerrObj.name = res.单位名称 || ''
 							this.customerrObj.address = res.地址 || ''
 						}else{
 							uni.$u.toast('识别失败，请上传营业执照')
 						}
 					}else{
 						if(res.公民身份号码){
 							this.customerrObj.id_card_no = res.公民身份号码 || ''
 							this.customerrObj.name = res.姓名 || ''
 							this.customerrObj.address = res.住址 || ''
 						}else{
 							uni.$u.toast('识别失败，请上传身份证正面照')
 						}
 					}
					this.$nextTick(() =>{
						uni.hideLoading();
					})
				}).catch(err =>{
					uni.$u.toast(err.msg)
					this.$nextTick(() =>{
						uni.hideLoading();
					})
				})
			},
			deletePic(event) {
				this.fileList3.splice(event.index, 1)
			},
			confirm(val) {
				this.addressValue = val.map(item => {
					return item.name
				}).join('/')
				this.customerrObj.province = val[0].name
				this.customerrObj.city = val[1].name
				this.customerrObj.area = val[2].name
				this.show = false
			},
			handleShow(){
				this.show = !this.show
			},
			handleAdd(){
				if (this.customerrObj.name.trim() == '') {
					uni.$u.toast('请输入客户名称');
					return
				}
				if (this.customerrObj.phone.trim() == '') {
					uni.$u.toast('请输入客户电话');
					return
				}
				if (!this.validateAllPhone(this.customerrObj.phone)) {
					uni.$u.toast('请输入正确的客户电话');
					return
				}
				// 判断是否为销售页面限制使用农药强制修改的客户信息
				if (this.salesEdit && this.customerrObj.id_card_no.trim() == '') {
					uni.$u.toast('请输入客户证件号码');
					return
				}
				if (this.salesEdit && !this.validateIdandBusinessLicense(this.customerrObj.id_card_no)) {
					uni.$u.toast('请输入正确的客户证件号码');
					return
				}
				if (this.customerrObj.id_card_no && !this.validateIdandBusinessLicense(this.customerrObj.id_card_no)) {
					uni.$u.toast('请输入正确的客户证件号码');
					return
				}
				if(this.fileList3.length > 0){
					this.customerrObj.image = this.fileList3.map(item => item.url)
				}
				if(this.isEdit){
					updateCustomer(this.customerrObj).then(res => {
						uni.$u.toast('修改成功!');
						// 判断是否为销售页面限制使用农药强制修改的客户信息
						if(this.salesEdit){
							setTimeout(() =>{
								var pages = getCurrentPages();
								var prevPage = pages[pages.length - 2]; //上一个页面
								prevPage.$vm.sendCustomerValue(res); // sendValue是A页面自定义的方法
								uni.navigateBack()
							},200)
						}else{
							setTimeout(() =>{
								var pages = getCurrentPages();
								var prevPage = pages[pages.length - 2]; //上一个页面
								prevPage.$vm.sendValue(res); // sendValue是A页面自定义的方法
								uni.navigateBack()
							},200)
						}
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}else{
					addCustomer(this.customerrObj).then(res => {
						uni.$u.toast('新增成功!');
						setTimeout(()=>{
 							var pages = getCurrentPages();
 							var prevPage = pages[pages.length - 2]; //上一个页面
 							prevPage.$vm.sendValue(res); // sendValue是A页面自定义的方法
 							uni.navigateBack()
						},200)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
			},
			handleDel(){
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							this.customerrObj.status = '0'
							this.customerrObj.image = this.fileList3.length > 0 ? this.fileList3.map(item => item.url) : []
							updateCustomer(this.customerrObj).then(res => {
								uni.$u.toast('删除成功!');
								setTimeout(()=>{
									var pages = getCurrentPages();
									var prevPage = pages[pages.length - 2]; //上一个页面
									prevPage.$vm.sendValue(res); // sendValue是A页面自定义的方法
									uni.navigateBack()
								},200)
								// if(uni.getStorageSync('customerInfo') && this.customerrObj.customer_id === uni.getStorageSync('customerInfo').customer_id){
								// 	uni.removeStorageSync('customerInfo')
								// }
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						} else if (res.cancel) {
							
						}
					}
				});
			},
			getDetail(id){
				detailCustomer({customer_id: id}).then(res =>{
					this.fileList3 = []
					this.customerrObj.name = res.name ? res.name : ''
					this.customerrObj.id_card_no = res.id_card_no ? res.id_card_no : '' 
					this.customerrObj.province = res.province ? res.province : '' 
					this.customerrObj.city = res.city ? res.city : '' 
					this.customerrObj.area = res.area ? res.area : '' 
					this.customerrObj.address = res.address ? res.address : '' 
					this.customerrObj.longitude = res.longitude ? res.longitude : '' 
					this.customerrObj.latitude = res.latitude ? res.latitude : ''
					this.customerrObj.phone = res.phone ? res.phone : '' 
					this.customerrObj.email = res.email ? res.email : '' 
					this.customerrObj.note = res.note ? res.note : '' 
					this.customerrObj.customer_id = res.customer_id ? res.customer_id : ''
					this.customerrObj.category = res.category ? res.category : ''
					this.pickerIndex = [Number(res.category - 1)]
					let index = this.columnsType.findIndex(item => item.id === res.category)
					this.customerType = this.columnsType[index].label
					
					if(res.image.length > 0){
						this.fileList3 = res.image.map(item =>{
							return {
								'url': item
							}
						})
					}
					this.addressValue = res.province + res.city + res.area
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
			.cell {
				padding: 0rpx 20rpx 200rpx 40rpx;
				background-color: #fff;
				box-sizing: border-box;

				/deep/ .u-textarea {
					padding: 0 !important;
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
			.form{
				width: 100%;
				.item{
					padding: 20rpx 0rpx;
					display: flex;
					align-items: center;
					width: 100%;
					font-size: 25rpx;
					border-bottom: 1rpx solid #eaebec;
					.left{
						width: 180rpx;
						.text{
							width: 100%;
							text-align: left;
							font-size: 20rpx;
							color: #666;
						}
					}
					.right{
						flex: 1;
						display: flex;
						input{
							flex: 1;
						}
						textarea{
							width: 100%;
							font-size: 24rpx;
						}
						.right_btn{
							position: relative;
							padding: 5rpx 10rpx;
							box-sizing: border-box;
							font-size: 24rpx;
							background-color: #6cd12d;
							color: #fff;
							.upload{
								opacity: 0;
								position: absolute;
								left: 50%;
								top: 50%;
								transform: translate(-50%,-50%)
							}
						}
					}
				}
			}
		}
		.change_box{
 			padding: 20rpx 200rpx 40rpx;
 			box-sizing: border-box;
 			width: 100%;
 			.change_item{
 				position: relative;
 				width: 100%;
 				height: 90rpx;
 				margin-bottom: 20rpx;
 				line-height: 90rpx;
 				text-align: center;
 				font-size: 26rpx;
 				border-bottom: 1rpx solid #f8f8f8;
 				.upload{
 					position: absolute;
 					left: 50%;
 					top: 50%;
 					transform: translate(-50%,-50%);
 					opacity: 0;
 				}
 			}
 		}
	}
	/deep/ .u-form-item__body__left__content__label{
		font-size: 25rpx;
	}
	/deep/ .uni-input-input{
		font-size: 24rpx;
	}
	/deep/ .input-placeholder{
		font-size: 24rpx;
	}
</style>