<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" @click="isShow = false">
		<bc-title :title="isEdit? '编辑供应商' : '添加供应商'" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="cell">
				<view class="form">
					<view class="item bc-must-form">
						<view class="left">
							供应商名称:
						</view>
						<view class="right">
							<input @input="handleInput" v-model="supplierObj.name" border="none" placeholder="请输入供应商名称" />
							<view class="pop" v-show="isShow">
								<view class="pop_item" v-for="(item, index) in CompanyList" :key="index" @click.stop="handleClick(item)">
									<view class="pop_item_name">
										{{item.company_name}}
									</view>
									<view class="pop_item_name">
										{{item.company_code}}
									</view>
								</view>
							</view>
						</view>
					</view>
					<view class="item bc-must-form">
						<view class="left">
							电话:
						</view>
						<view class="right">
							<input type="tel" v-model="supplierObj.phone" border="none" placeholder="请输入供应商电话" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							联系人名称:
						</view>
						<view class="right">
							<input type="text" v-model="supplierObj.contact_name" border="none" placeholder="请输入联系人名称" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							证件号码:
						</view>
						<view class="right">
							<input maxlength="18" v-model="supplierObj.id_card_no" border="none" placeholder="请输入供应商证件号码" />
							<view class="right_btn" @click="handleChange">
 								拍照识别
 							</view>
						</view>
					</view>
					<view class="item">
 						<view class="left">
 							供应商类型:
 						</view>
 						<view class="right" @click="handleShow1">
 							<input style="pointer-events: none;" disabled v-model="supplierType" border="none" placeholder="请选择供应商类型" />
 						</view>
 					</view>
					<view class="item">
						<view class="left">
							邮箱:
						</view>
						<view class="right">
							<input v-model="supplierObj.email" border="none" placeholder="请输入邮箱" />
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
							<textarea confirmType="done" :autoHeight="true" v-model="supplierObj.address" border="none" placeholder="请输入详细地址"></textarea>
						</view>
					</view>
					<view class="item">
						<view class="left">
							备注:
						</view>
						<view class="right">
							<textarea confirmType="done" :autoHeight="true" v-model="supplierObj.note" border="none" placeholder="请输入备注"></textarea>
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
				<view v-if="isEdit && !purchaseEdit" class="" style="background-color: #e44d44;" @click="handleDel">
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
	import {addSupplier,detailSupplier,updateSupplier} from '@/api/user.js'
	import { suggestPesticideCompanyList } from '@/api/ledger.js'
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
				supplierObj: {
					contact_name: "",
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
				supplierType: '普通供应商',
 				showType: false,
 				pickerIndex: [0],
 				columnsType: [
					{ label: '客户供应商', id: 7 },
					{ label: '经销商供应商', id: 8 },
					{ label: '平台供应商', id: 9 },
					{ label: '厂家供应商', id: 10 },
 					{label: '普通供应商', id: 1},
 					{label: '个人供应商', id: 2},
 					{label: '公司供应商', id: 3},
 					{label: 'VIP供应商', id: 4},
 					{label: '销售供应商', id: 5},
 					{label: '采购供应商', id: 6},
 				],
				isShow: false,
				CompanyList: [],
				params: {
					keyword: "",
					desc: "123",
					order_by: "",
					page: 1,
					size: 5
				},
				timer: null,
				purchaseEdit: false
			};
		},
		onLoad(options) {
			// 编辑
			if(options.id){
				this.isEdit = true
				this.getDetail(options.id)
			}
			// 
			if(options.type){
				this.type = options.type
			}
			if(options.purchaseEdit){
				this.purchaseEdit = true
			}
		},
		methods: {
			handleInput(){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					if(!this.supplierObj.name.trim()){
						return
					}
					this.params.keyword = this.supplierObj.name
					this.getSuggestPesticideCompanyList()
				},150)
			},
			handleClick(res){
				this.isShow = false
				this.isShow1 = false
				this.supplierObj.name = res.company_name ? res.company_name : ''
				this.supplierObj.id_card_no = res.company_code ? res.company_code : ''  
				this.supplierObj.address = res.company_address ? res.company_address : '' 
				this.supplierObj.phone = res.legal_phone ? res.legal_phone : res.contact_phone ? contact_phone : '' 
				this.supplierObj.province = res.province ? res.province : ''
				this.supplierObj.city = res.city ? res.city : ''
				this.supplierObj.area = res.district ? res.district : ''
				this.addressValue = (res.province ? (res.province + '/') : '') + (res.city ? (res.city + '/') : '') + (res.district ? res.district : '')
			},
			getSuggestPesticideCompanyList(){
				suggestPesticideCompanyList(this.params).then(res =>{
					this.CompanyList = res.list
					if(this.CompanyList.length > 0){
						this.isShow = true
					}else{
						this.isShow = false
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleSelect(index){
				this.changeType = index
				console.log(this.changeType);
			},
			handleChange(){
				this.showChange = true
			},
			handleShow1(){
 				this.showType = true
 			},
 			handleConfirm(e,index){
 				console.log(index);
 				this.pickerIndex = [index]
 				this.supplierType = e.label
 				this.supplierObj.category = e.id
				this.showType = false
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
							this.supplierObj.id_card_no = res.社会信用代码 || ''
							this.supplierObj.name = res.单位名称 || ''
							this.supplierObj.contact_name = res.法人 || ''
							this.supplierObj.address = res.地址 || ''
						}else{
							uni.$u.toast('识别失败，请上传营业执照')
						}
					}else{
						if(res.公民身份号码){
							this.supplierObj.id_card_no = res.公民身份号码 || ''
							this.supplierObj.name = res.姓名 || ''
							this.supplierObj.contact_name = res.姓名 || ''
							this.supplierObj.address = res.住址 || ''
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
				this.supplierObj.province = val[0].name
				this.supplierObj.city = val[1].name
				this.supplierObj.area = val[2].name
				this.show = false
			},
			handleShow(){
				this.show = !this.show
			},
			handleAdd(){
				if (this.supplierObj.name.trim() == '') {
					uni.$u.toast('请输入供应商名称');
					return
				}
				if (this.supplierObj.phone.trim() == '') {
					uni.$u.toast('请输入供应商电话');
					return
				}
				if (!this.validateAllPhone(this.supplierObj.phone)) {
					uni.$u.toast('请输入正确的供应商电话');
					return
				}
				if(this.fileList3.length > 0){
 					this.supplierObj.image = this.fileList3.map(item => item.url)
 				}
				if(this.isEdit){
					updateSupplier(this.supplierObj).then(res => {
						uni.$u.toast('修改成功!');
						if(uni.getStorageSync('supplierInfo') && res.supplier_id === uni.getStorageSync('supplierInfo').supplier_id){
							uni.setStorageSync('supplierInfo', {supplier_id: res.supplier_id, supplier_name: res.name, supplier_phone: res.phone})
						}
						setTimeout(()=>{
							var pages = getCurrentPages();
							var prevPage = pages[pages.length - 2]; //上一个页面
							prevPage.$vm.sendValue(res); // sendValue是A页面自定义的方法
							uni.navigateBack()
						},200)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}else{
					addSupplier(this.supplierObj).then(res => {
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
							this.supplierObj.status = '0'
							this.supplierObj.image = this.fileList3.length > 0 ? this.fileList3.map(item => item.url) : []
							updateSupplier(this.supplierObj).then(res => {
								uni.$u.toast('删除成功!');
								setTimeout(()=>{
									var pages = getCurrentPages();
									var prevPage = pages[pages.length - 2]; //上一个页面
									prevPage.$vm.sendValue(res); // sendValue是A页面自定义的方法
									uni.navigateBack()
								},200)
								if(uni.getStorageSync('supplierInfo') && this.supplierObj.supplier_id === uni.getStorageSync('supplierInfo').supplier_id){
									uni.removeStorageSync('supplierInfo')
								}
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						} else if (res.cancel) {
							
						}
					}
				});
			},
			getDetail(id){
				detailSupplier({supplier_id: id}).then(res =>{
					this.fileList3 = []
					this.supplierObj.name = res.name ? res.name : '' 
					this.supplierObj.contact_name = res.contact_name ? res.contact_name : ''
					this.supplierObj.id_card_no = res.id_card_no ? res.id_card_no : '' 
					this.supplierObj.province = res.province ? res.province : '' 
					this.supplierObj.city = res.city ? res.city : '' 
					this.supplierObj.area = res.area ? res.area : '' 
					this.supplierObj.address = res.address ? res.address : '' 
					this.supplierObj.longitude = res.longitude ? res.longitude : '' 
					this.supplierObj.latitude = res.latitude ? res.latitude : ''
					this.supplierObj.phone = res.phone ? res.phone : '' 
					this.supplierObj.email = res.email ? res.email : '' 
					this.supplierObj.note = res.note ? res.note : '' 
					this.supplierObj.supplier_id = res.supplier_id ? res.supplier_id : ''
					this.supplierObj.category = res.category ? res.category : ''
 					this.pickerIndex = [Number(res.category - 1)]
 					let index = this.columnsType.findIndex(item => item.id === res.category)
 					this.supplierType = this.columnsType[index].label
					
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
						position: relative;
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
						.pop{
							padding: 20rpx;
							box-sizing: border-box;
							position: absolute;
							left: 20rpx;
							top: 50rpx;
							width: 80%;
							// height: 300rpx;
							background-color: #fff;
							border: 1rpx solid #ccc;
							z-index: 9999;
							border-radius: 20rpx;
							.pop_item{
								padding-bottom: 10rpx;
								box-sizing: border-box;
								margin-bottom: 10rpx;
								font-size: 25rpx;
								color: #666;
								border-bottom: 1rpx solid #f8f8f8;
								.pop_item_name{
									
								}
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