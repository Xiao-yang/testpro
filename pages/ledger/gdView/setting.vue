<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" @click="handleClose">
		<bc-title title="上报主体信息" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="form">
				<view class="form-item">
					<view class="title bc-musts">
						经营单位:
					</view>
					<view class="name">
						<input @input="handleInput" v-model="companyGd.company_name" border="none" placeholder="请输入经营单位全称" />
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
				<view class="form-item">
					<view class="title bc-musts">
						法定代表人:
					</view>
					<view class="name">
						<input v-model="companyGd.legal_person_name" border="none" placeholder="请输入法定代表人" />
					</view>
				</view>
			</view>
			<view class="form">
				<view class="form-item">
					<view class="title bc-musts">
						统一社会信用代码:
					</view>
					<view class="name" style="display: flex;">
						<textarea @input="handleInput1" confirmType="done" :autoHeight="true" v-model="companyGd.company_code" border="none"
							placeholder="请输入统一社会信用代码"></textarea>
						<view class="right_btn">
							拍照识别
							<u-upload class="upload" :fileList="fileList4" @afterRead="afterRead2" name="3" multiple
								:maxCount="1" :previewFullImage="false"></u-upload>
						</view>
						<view class="pop" v-show="isShow1">
							<view class="pop_item" v-for="(item, index) in CompanyList1" :key="index" @click.stop="handleClick(item)">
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
				<view class="form-item">
					<view class="title bc-musts">
						农药经营许可证编号(只填数字部分):
					</view>
					<view class="name">
						<!-- <textarea confirmType="done" :autoHeight="true" v-model="companyGd.license_code" border="none"
							placeholder="请输入农药经营许可证编号"></textarea> -->
						<input type="number" v-model="companyGd.license_code" border="none" placeholder="请输入农药经营许可证编号" />
					</view>
				</view>
				<view class="form-item">
					<view class="title" style="display: flex;align-items: center;justify-content: space-between;">
						<view class="">
							许可证有效期至:
						</view>
						<view @click="showTime = true" class="name" style="display: flex;align-items: center;justify-content: flex-end; flex: 1;">
							<text style="color: #666;margin-right: 10rpx;">{{companyGd.license_expired_date ? companyGd.license_expired_date : '请选择'}}</text>
							<u-icon name="arrow-right" color="#666" size="36rpx"></u-icon>
						</view>
					</view>
				</view>
			</view>
			<view class="form">
				<view class="form-flex bc-between-center">
					<view class="title bc-musts">
						店铺省市区:
					</view>
					<view class="name" @click="handleShow">
						<input style="pointer-events: none;" disabled v-model="area" border="none" placeholder="请选择店铺省市区" />
					</view>
				</view>
				<view class="form-flex bc-between-center" v-if="isDistrict">
					<view class="title bc-musts">
						店铺(镇/街道):
					</view>
					<view class="name" @click="handleShow1">
						<input style="pointer-events: none;" disabled v-model="district" border="none" placeholder="请选择店铺(镇/街道)" />
					</view>
				</view>
				<view class="form-flex bc-between-center">
					<view class="title bc-musts">
						店铺详细地址:
					</view>
					<view class="name">
						<!-- <input v-model="companyGd.address" border="none" placeholder="请输入店铺地址" /> -->
						<textarea style="width: 100%;" confirmType="done" :autoHeight="true" v-model="companyGd.address" border="none"
							placeholder="请输入店铺地址"></textarea>
					</view>
				</view>
				<view class="form-flex bc-between-center">
					<view class="title bc-musts">
						联系人:
					</view>
					<view class="name">
						<input v-model="companyGd.contact_person_name" border="none" placeholder="请输入联系人" />
					</view>
				</view>
				<view class="form-flex bc-between-center">
					<view class="title bc-musts">
						联系电话:
					</view>
					<view class="name">
						<input type="number" v-model="companyGd.contact_person_phone" border="none" placeholder="请输入联系电话" />
					</view>
				</view>
				<view class="form-flex bc-between-center">
					<view class="title">
						经营类型:
					</view>
					<view class="name">
						<u-radio-group v-model="companyGd.sale_type" activeColor="#00c250">
							<u-radio style="margin-right: 20rpx;" shape="circle" label="零售" :name="1"></u-radio>
							<u-radio style="margin-right: 20rpx;" shape="circle" label="批发" :name="2"></u-radio>
							<u-radio shape="circle" label="批零兼营" :name="3"></u-radio>
						</u-radio-group>
					</view>
				</view>
				<view class="form-flex bc-between-center">
					<view style="flex: 1;">
						限制使用农药定点经营单位:
					</view>
					<view style="width: 120rpx;">
						<u-switch @change="handleChange" size="24" activeColor="#6cd12d" v-model="switchs"></u-switch>
					</view>
				</view>
				<view class="form-flex bc-between-center">
					<view style="flex: 1;">
						是否自动上传:
					</view>
					<view class="upload" @click="handleShowPicker">
						{{
							companyGd.auto_uploader === 1 ? '每天' : 
							companyGd.auto_uploader === 2 ? '每周' :
							companyGd.auto_uploader === 3 ? '每月' :
							'不自动上传'
						}}
					</view>
					<u-icon @click="handleShowPicker" name="arrow-right" color="#666" size="40rpx"></u-icon>
				</view>
			</view>
		</view>
		<view class="btn bc-fixed-bottom" @click="handleSave">
			保存
		</view>
		<bc-area :level="3" v-model="showArea" @confirm="confirm" :default-value="defaultValue"></bc-area>
		<bc-picker :defaultIndex="pickerIndex" cancelText="取消" keyName="name"
			@cancel="showpicker = false" @confirm="handleConfirm1" :show="showpicker" :columns="Data"
			@close="showpicker = false"></bc-picker>
		<bc-picker  cancelText="取消" keyName="area_name"
			@cancel="showDistrict = false" @confirm="handleConfirm2" :show="showDistrict" :columns="districtData"
			@close="showDistrict = false"></bc-picker>
		<u-datetime-picker
		    v-if="showTime"
            :show="showTime"
            v-model="value1"
            mode="date" 
			:closeOnClickOverlay="false"
			@confirm="handleSelectTime"
			@close="showTime = false" 
			@cancel="showTime = false"
        ></u-datetime-picker>
	</view>
</template>

<script>
	import config from '@/api/config.js'
	import {
		baiduCertOcr
	} from '@/api/pay.js'
	import { ledgerCompanyGdDetail, ledgerCompanyGdUpdate, suggestPesticideCompanyList } from '@/api/ledger.js'
	import { areaByParent } from '@/api/address.js'
	import {
		miniShopConfigInfo
	} from '@/api/smallProgram.js'
	export default {
		data() {
			return {
				showTime: false,
				value1: Number(new Date()),
				switchs: false,
				value: "",
				companyGd: {
					company_id: "",
					company_name: "",
					sale_type: "",
					limit_sale_license: "",
					license_expired_date: "",
					company_code: "",
					license_code: "",
					province: "",
					city: "",
					county: "",
					address: "",
					district: "",
					legal_person_name: "",
					contact_person_name: "",
					contact_person_phone: "",
					auto_uploader: ""
				},
				showArea: false,
				showDistrict: false,
				districtData: [],
				district: '',
				defaultValue: [],
				area: '',
				pickerIndex: [0],
				showpicker: false,
				Data: [{name: '每天'},{name: '每周'},{name: '每月'},{name: '不自动上传'}],
				params: {
					keyword: "",
					desc: "123",
					order_by: "",
					page: 1,
					size: 5
				},
				CompanyList: [],
				CompanyList1: [],
				timer: null,
				timer1: null,
				isShow: false,
				isShow1: false,
				fileList4: [],
				isDistrict: true
			};
		},
		onLoad() {
			this.getLedgerCompanyGdDetail()
		},
		methods: {
			handleSelectTime(e){
				this.showTime = false
				this.value1 = this.getTimes(e.value)
				this.companyGd.license_expired_date = this.getTimes(e.value)
			},
			handleClose(){
				this.isShow = false
				this.isShow1 = false
			},
			handleClick(item){
				this.isShow = false
				this.isShow1 = false
				console.log(item,'点击切换');
				this.companyGd.company_name = item.company_name ? item.company_name : ''
				this.companyGd.legal_person_name = item.legal_person ? item.legal_person : ''
				this.companyGd.company_code = item.company_code ? item.company_code : ''
				this.companyGd.license_code = item.pesticide_license ? (item.pesticide_license.match(/\d+/g).pop() ? item.pesticide_license.match(/\d+/g).pop() : '') : ''
				this.companyGd.address = item.store_address ? item.store_address : ''
				this.companyGd.contact_person_name = item.contact_person ? item.contact_person : ''
				this.companyGd.contact_person_phone = item.contact_phone ? item.contact_phone : ''
				this.companyGd.province = item.province ? item.province : ""
				this.companyGd.city = item.city ? item.city : ""
				// 如果新省市区与旧省市区不同，则清空店铺街道
				if(this.companyGd.county !== item.district){
					this.district = ''
					this.companyGd.district = ''
				}
				// 如果是深圳,中山,东莞则无需选择店铺街道
				if(this.companyGd.city === '深圳市' || this.companyGd.city === '中山市' || this.companyGd.city === '东莞市'){
					this.district = ''
					this.companyGd.district = ''
					this.isDistrict = false
				}else{
					this.isDistrict = true
				}
				this.companyGd.county = item.district ? item.district : ""
				this.area = this.companyGd.province + this.companyGd.city + this.companyGd.county
				
				if(item.business_scope){
					let index = item.business_scope.indexOf('限制')
					if(index !== -1){
						this.companyGd.limit_sale_license = 2
						this.switchs = false
					}else{
						this.companyGd.limit_sale_license = 1
						this.switchs = true
					}
				}else{
					this.companyGd.limit_sale_license = 2
				}
				
				if(!this.area){
					this.getMiniShopConfigInfo()
				}
			},
			handleInput(){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					if(!this.companyGd.company_name.trim()){
						return
					}
					this.params.keyword = this.companyGd.company_name
					this.getSuggestPesticideCompanyList()
				},150)
			},
			handleInput1(){
				clearTimeout(this.timer1)
				this.timer1 = setTimeout(() =>{
					if(!this.companyGd.company_code.trim()){
						return
					}
					this.params.keyword = this.companyGd.company_code
					this.getSuggestPesticideCompanyList1()
				},150)
			},
			afterRead2(item) {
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
						this.getImgInfo(obj.data.image_url, 3)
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
					if(res.社会信用代码){
						this.params.keyword = res.社会信用代码
						this.getSuggestPesticideCompanyList1(res)
					}else{
						uni.$u.toast('识别失败，请上传营业执照')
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
			handleSave(){
				if(this.companyGd.company_name === ''){
					uni.$u.toast('请填写经营单位');
					return
				}
				if(this.companyGd.legal_person_name === ''){
					uni.$u.toast('请填写法定代表人');
					return
				}
				if(this.companyGd.company_code === ''){
					uni.$u.toast('请填写统一社会信用代码');
					return
				}
				if(this.companyGd.license_code === ''){
					uni.$u.toast('请填写农药经营许可证编号');
					return
				}
				if(this.companyGd.county === ''){
					uni.$u.toast('请选择店铺省市区');
					return
				}
				if(this.isDistrict && this.companyGd.district === ''){
					uni.$u.toast('请选择店铺(镇/街道)');
					return
				}
				if(this.companyGd.address === ''){
					uni.$u.toast('请填写店铺详细地址');
					return
				}
				if(this.companyGd.contact_person_name === ''){
					uni.$u.toast('请填写联系人姓名');
					return
				}
				if(this.companyGd.contact_person_phone === ''){
					uni.$u.toast('请填写联系人手机号');
					return
				}
				if(this.companyGd.contact_person_phone.trim() && !/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.companyGd.contact_person_phone)){
					uni.$u.toast('请输入正确的手机号');
					return
				}
				this.companyGd.company_id = uni.getStorageSync('userInfo').user_company_id
				ledgerCompanyGdUpdate(this.companyGd).then(res =>{
					uni.showToast({
						title: '设置成功',
						icon: 'success',
						duration: 1500
					})
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleShow(){
				this.showArea = true
			},
			handleShow1(){
				if(!this.companyGd.county){
					uni.$u.toast('请先选择店铺省市区所在的区');
					return
				}
				areaByParent({
					parent_code: '',
					parent_name: this.companyGd.county
				}).then(res =>{
					this.districtData = res
					this.showDistrict = true
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleConfirm2(e,index){
				this.district = e.area_name
				this.companyGd.district = e.area_name
				this.showDistrict = false
			},
			confirm(val) {
				this.area = val[0].name + val[1].name + val[2].name
				this.companyGd.province = val[0].name
				this.companyGd.city = val[1].name
				// 如果新省市区与旧省市区不同，则清空店铺街道
				if(this.companyGd.county !== val[2].name){
					this.district = ''
					this.companyGd.district = ''
				}
				this.companyGd.county = val[2].name
				this.showArea = false
				// 如果是深圳,中山,东莞则无需选择店铺街道
				if(val[1].name === '深圳市' || val[1].name === '中山市' || val[1].name === '东莞市'){
					this.district = ''
					this.companyGd.district = ''
					this.isDistrict = false
				}else{
					this.isDistrict = true
				}
			},
			handleConfirm1(e,index) {
				this.pickerIndex = [index]
				this.companyGd.auto_uploader = e.name === '每天' ? 1 : e.name === '每周' ? 2 : e.name === '每月' ? 3 : -1
			},
			handleShowPicker() {
                this.showpicker = true
			},
			handleChange(e){
				console.log(e);
				this.companyGd.limit_sale_license = e ? 1 : 2
			},
			getLedgerCompanyGdDetail(){
				ledgerCompanyGdDetail({
					company_id: uni.getStorageSync('userInfo').user_company_id
				}).then(res =>{
					this.companyGd.company_name = res.company_name ? res.company_name : ""
					this.companyGd.sale_type = res.sale_type
					this.companyGd.limit_sale_license = res.limit_sale_license
					this.companyGd.license_expired_date = res.license_expired_date ? res.license_expired_date : ''
					this.companyGd.company_code = res.company_code ? res.company_code : ""
					this.companyGd.license_code = res.license_code ? res.license_code : ""
					this.companyGd.province = res.province ? res.province : ""
					this.companyGd.city = res.city ? res.city : ""
					this.companyGd.county = res.county ? res.county : ""
					this.companyGd.district = res.district ? res.district : ""
					this.companyGd.address = res.address ? res.address : ""
					this.companyGd.legal_person_name = res.legal_person_name ? res.legal_person_name : ""
					this.companyGd.contact_person_name = res.contact_person_name ? res.contact_person_name : ""
					this.companyGd.contact_person_phone = res.contact_person_phone ? res.contact_person_phone : ""
					this.companyGd.auto_uploader = res.auto_uploader
					this.area = this.companyGd.province + this.companyGd.city + this.companyGd.county
					this.district = this.companyGd.district
				    this.switchs = this.companyGd.limit_sale_license === 1 ? true : false
					if(this.companyGd.license_expired_date){
						this.value1 = Date.parse(this.companyGd.license_expired_date)
					}
					// 如果是深圳,中山,东莞则无需选择店铺街道
					if(this.companyGd.city === '深圳市' || this.companyGd.city === '中山市' || this.companyGd.city === '东莞市'){
						this.district = ''
						this.companyGd.district = ''
						this.isDistrict = false
					}else{
						this.isDistrict = true
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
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
			getSuggestPesticideCompanyList1(item){
				suggestPesticideCompanyList(this.params).then(res =>{
					this.CompanyList1 = res.list
					if(this.CompanyList1.length > 0){
						this.isShow1 = true
					}else{
						uni.$u.toast('暂无信息，请手动填写')
						this.isShow1 = false
						if(item){
							this.companyGd.company_name = item.单位名称 || ''
							this.companyGd.company_code = item.社会信用代码 || ''
							this.companyGd.legal_person_name = item.法人 || ''
						}
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			// 获取店铺省市区
			getMiniShopConfigInfo(){
				miniShopConfigInfo({
					company_id: uni.getStorageSync('userInfo').user_company_id
				}).then(res => {
					this.companyGd.province = res.province || ''
					this.companyGd.city = res.city || ''
					// 如果新省市区与旧省市区不同，则清空店铺街道
					if(this.companyGd.county !== res.area){
						this.district = ''
						this.companyGd.district = ''
					}
					// 如果是深圳,中山,东莞则无需选择店铺街道
					if(this.companyGd.city === '深圳市' || this.companyGd.city === '中山市' || this.companyGd.city === '东莞市'){
						this.district = ''
						this.companyGd.district = ''
						this.isDistrict = false
					}else{
						this.isDistrict = true
					}
					this.companyGd.county = res.area || ''
					this.area = res.province + res.city + res.area
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		width: 100%;
		height: 100vh;
		background-color: #f8f8f8;
		overflow-y: scroll;
		padding-bottom: 100rpx;
		box-sizing: border-box;

		.content {
			color: #333;

			.select {
				padding: 20rpx 30rpx;
				box-sizing: border-box;
				font-size: 26rpx;
			}

			.form {
				margin-bottom: 30rpx;
				padding: 0rpx 30rpx;
				box-sizing: border-box;
				width: 100%;
				background-color: #fff;
				font-size: 26rpx;

				.form-flex {
					padding: 25rpx 0rpx;
					box-sizing: border-box;
					border-bottom: 1rpx solid #f8f8f8;

					.title {
						width: 240rpx;
						color: #000;
					}

					.name {
						flex: 1;
						color: #666;
					}
					.upload{
						font-size: 25rpx;
						color: #666;
						margin-right: 20rpx;
					}
				}

				.form-item {
					padding: 20rpx 0rpx;
					box-sizing: border-box;
					border-bottom: 1rpx solid #f8f8f8;

					.title {
						margin-bottom: 10rpx;
						color: #000;
					}

					.name {
						position: relative;
						height: 50rpx;
						textarea {
							flex: 1;
						}

						// view {
						// 	margin-left: 20rpx;
						// 	padding: 10rpx;
						// 	background-color: #6cd12d;
						// 	border-radius: 10rpx;
						// 	color: #fff;
						// 	font-size: 24rpx;
						// }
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

			.tip {
				padding: 20rpx 30rpx;
				box-sizing: border-box;
				color: #666;
				font-size: 24rpx;

				view {
					margin-bottom: 15rpx;
				}
			}
		}

		.btn {
			width: 100%;
			height: 88rpx;
			background-color: #6cd12d;
			color: #fff;
			font-size: 26rpx;
			line-height: 88rpx;
			text-align: center;
		}
	}
</style>