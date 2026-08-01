<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" @click="isShow = false">
		<bc-title :title="isEdit? '编辑地址' : '添加地址'" rightBtn="引用" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="content">
			<view class="title">
				公司名称
			</view>
			<view class="input">
				<input placeholder="请输入公司名称" border="bottom" v-model="params.company_name" style="background-color: #fff;"
					type="text" @input="handleInput" />
				<view class="pop" v-show="isShow">
					<view class="pop_item" v-for="(item, index) in companyList" :key="index" @click.stop="handleClickSelect(item)">
						<view class="pop_item_name">
							{{item.company_name}}
						</view>
						<view class="pop_item_name">
							{{item.company_code}}
						</view>
					</view>
				</view>
			</view>
			<view class="title">
				公司统一社会信用代码
			</view>
			<view class="input">
				<input maxlength="18" placeholder="请输入公司统一社会信用代码" border="bottom" v-model="params.license_no" style="background-color: #fff;"
					type="text" />
				<view class="location">
					<u-icon name="camera-fill" color="#00a0ac" size="70rpx"></u-icon>
					<u-upload class="upload" :fileList="fileList4" @afterRead="handleAfterRead" name="3" multiple
						:maxCount="1" :previewFullImage="false"></u-upload>
				</view>
			</view>
			<view class="title bc-musts">
				姓名
			</view>
			<view class="input">
				<input placeholder="请输入姓名" border="bottom" v-model="params.name" style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				电话
			</view>
			<view class="input">
				<input placeholder="请输入电话" border="bottom" v-model="params.phone" style="background-color: #fff;"
					type="number" />
			</view>
			<view class="title bc-musts">
				省市区
			</view>
			<view class="input" @click="show = true">
				<input disabled placeholder="请选择省市区" border="bottom" v-model="city"
					style="background-color: #fff; pointer-events: none;" />
				<view class="location" @click.stop="handleGetLocation">
					<image
						src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/04e6d7f0dbf741769825a0752c016e02.png"
						mode=""></image>
				</view>
			</view>
			<view class="title">
				镇/街道:
			</view>
			<view class="input" @click="handleShow">
				<input disabled placeholder="请选择镇/街道" border="bottom" v-model="town"
					style="background-color: #fff; pointer-events: none;" />
			</view>
			<view class="title bc-musts">
				详细地址
			</view>
			<view class="input">
				<textarea :autoHeight="true" placeholder="请输入详细地址" border="bottom" v-model="params.address" style="background-color: #fff;"></textarea>
			</view>
			<view class="title">
				优先级
			</view>
			<view class="input">
				<input placeholder="请输入优先级" border="bottom" v-model="params.priority" style="background-color: #fff;" />
			</view>
			<view class="title">
				备注
			</view>
			<view class="input">
				<input placeholder="请输入备注" border="bottom" v-model="params.note" style="background-color: #fff;" />
			</view>
		</view>
		<bc-area v-model="show" @confirm="confirm" :default-value="defaultValue"></bc-area>
		<view class="btn">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>
		<bc-popup :show="showAddress" mode="center" @close="showAddress = false">
			<view class="pops">
				<view class="title">
					点击选择地址
				</view>
				<view class="pops_content" v-if="popAddress.length > 0">
					<view class="item" v-for="(item, index) in popAddress" :key="index" @click="handleClick(item)">
						<view class="name">
							{{item.name}}
							<text>{{item.phone}}</text>
						</view>
						<view class="phone">
							<view class="text">
								{{item.province + item.city + item.area + item.address}}
							</view>
						</view>
					</view>
				</view>
				<view class="pops_content" v-else>
					<view style="text-align: center;">
						<image  src="/static/images/status/list-null.png" mode="widthFix"></image>
					</view>
					<view style="text-align: center;font-size: 24rpx;">暂无引用地址...</view>
				</view>
			</view>
		</bc-popup>
		<bc-picker  cancelText="取消" keyName="area_name"
			@cancel="showDistrict = false" @confirm="handleConfirm2" :show="showDistrict" :columns="districtData"
			@close="showDistrict = false"></bc-picker>
		<bc-permission-tip :show="showTip" title="获取位置信息申请说明" content="我们将获取系统获取位置信息功能,方便快速填写收货地址"></bc-permission-tip>
	</view>
</template>

<script defer>
	import { requestAndroidPermission, gotoAppPermissionSetting } from '@/util/permission.js'
	import config from '@/api/config.js'
	import { suggestPesticideCompanyList } from '@/api/ledger.js'
	import {
		baiduCertOcr
	} from '@/api/pay.js'
	import {
		userCompanyDeliverAddressCreate,
		userCompanyDeliverAddressUpdate,
		wxLocation,
		userAddressList
	} from '@/api/mall.js'
	import { authInfo, aliVerify } from '@/api/user.js'
	import { areaByParent } from '@/api/address.js'
	export default {
		data() {
			return {
				show: false,
				showAddress: false,
				isEdit: false,
				defaultValue: [],
				params: {
					name: "",
					phone: "",
					province: "",
					city: "",
					district: "",
					town: "",
					address: "",
					longitude: "",
					latitude: "",
					status: 1,
					note: "",
					priority: 0,
					company_name: '',
					license_no: ''
				},
				city: '',
				popAddress: [],
				fileList4: [],
				isShow: false,
				companyList: [],
				showTip: false,
				town: "",
				showDistrict: false,
				districtData: [],
				isCommitAdd: false // 用于判断是不是确定下单页面强制要求填写镇/街道信息
			};
		},
		onLoad(options) {
			if(options.type){
				this.isCommitAdd = true
			}
			if (options.data) {
				let res = JSON.parse(decodeURIComponent(options.data.replace(/%/g, '%25')))
				this.params.name = res.name
				this.params.phone = res.phone
				this.params.province = res.province
				this.params.city = res.city
				this.params.district = res.district
				this.params.town = res.town
				this.params.address = res.address
				this.params.longitude = res.longitude
				this.params.latitude = res.latitude
				this.params.status = res.status
				this.params.note = res.note
				this.params.priority = res.priority
				this.params.id = res.id
				this.city = this.params.province + this.params.city + this.params.district
				this.town = res.town
				this.defaultValue = [this.params.province, this.params.city, this.params.district]
				this.isEdit = true
			}
			if (uni.getStorageSync('location')) {
				this.params.longitude = uni.getStorageSync('location').longitude
				this.params.latitude = uni.getStorageSync('location').latitude
			}
			this.getUserInfo()
		},
		methods: {
			handleShow(){
				if(!this.params.district){
					uni.$u.toast('请先选择省市区');
					return
				}
				areaByParent({
					parent_code: '',
					parent_name: this.params.district
				}).then(res =>{
					if(res.length <= 0){
						uni.$u.toast('该省市区无镇/街道，无需选择');
						return
					}
					this.districtData = res
					this.showDistrict = true
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleConfirm2(e,index){
				this.town = e.area_name
				this.params.town = e.area_name
				this.showDistrict = false
			},
			handleInput(){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					if(!this.params.company_name.trim()){
						return
					}
					this.getSuggestPesticideCompanyList()
				},150)
			},
			getSuggestPesticideCompanyList(){
				suggestPesticideCompanyList({
					keyword: this.params.company_name,
					desc: "123",
					order_by: "",
					page: 1,
					size: 5
				}).then(res =>{
					this.companyList = res.list
					if(this.companyList.length > 0){
						this.isShow = true
					}else{
						this.isShow = false
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleClickSelect(item){
				this.isShow = false
				this.params.company_name = item.company_name
				this.params.license_no = item.company_code
			},
			handleAfterRead(item) {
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
						this.params.license_no = res.社会信用代码
						this.params.company_name = res.单位名称
					}else{
						uni.$u.toast('识别失败，请上传营业执照')
					}
					uni.hideLoading();
				}).catch(err =>{
					uni.hideLoading();
					uni.$u.toast(err.msg)
				})
			},
			handleClick(res){
				this.showAddress = false
				this.params.address = res.address ? res.address : ''
				this.params.province = res.province ? res.province : ''
				this.params.city = res.city ? res.city : ''
				this.params.district = res.area ? res.area : ''
				this.params.town = res.town ? res.town : ''
				this.params.name = res.name ? res.name : ''
				this.params.phone = res.phone ? res.phone : ''
				this.city = this.params.province + this.params.city + this.params.district
				this.town = this.params.town
				this.defaultValue = [this.params.province, this.params.city, this.params.district]
			},
			handleGo() {
				this.showAddress = true
				if(this.popAddress.length > 0) return
				userAddressList().then(res => {
					let arr = []
					if(res.company_address.name){
						arr.push(res.company_address)
					}
					if(res.ledger_address.name){
						arr.push(res.ledger_address)
					}
					if(res.shop_address.name){
						arr.push(res.shop_address)
					}
					this.popAddress = arr
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			handleGetLocation() {
				// 判断是否为安卓移动端
				//#ifdef APP-PLUS
				const systemInfo = uni.getSystemInfoSync();
				if(systemInfo.platform === 'android'){
					this.showTip = true
					requestAndroidPermission('location').then(res =>{
						if(res.data === 1){ //已有权限
							this.getLocationInfo()
						}
					}).catch(err =>{
						uni.$u.toast(err.data);
					}).finally(() =>{
						this.showTip = false
					})
				}else{
					this.getLocationInfo()
				}
				//#endif
				
				//#ifdef H5
				this.getLocationInfo()
				//#endif
			},
			getLocationInfo(){
				uni.showLoading({
					title: '获取中'
				});
				uni.getLocation({
					type: 'wgs84',
					highAccuracyExpireTime: 6000,
					isHighAccuracy: true,
					success: (location) => {
						wxLocation({
							latitude: location.latitude,
							longitude: location.longitude
						}).then(res => {
							uni.hideLoading();
							this.params.address = res.address
							this.params.province = res.province
							this.params.city = res.city
							this.params.district = res.area
							this.params.town = res.town ? res.town : ''
							this.city = this.params.province + this.params.city + this.params.district
							this.town = this.params.town
							this.defaultValue = [this.params.province, this.params.city, this.params.district]
							this.params.longitude = res.longitude
							this.params.latitude = res.latitude
						}).catch(err => {
							uni.hideLoading();
							this.$toast('获取当前定位失败！')
						})
					},
					fail(err) {
						uni.hideLoading();
						setTimeout(() => {
							uni.$u.toast('获取位置信息失败，请稍后重试')
						}, 100)
					}
				});
			},
			handleCommit() {
				if (this.params.license_no && (this.params.license_no.length < 15 || this.params.license_no.length > 18)) {
					uni.$u.toast('请输入正确的营业执照证号');
					return
				}
				if (this.params.name.trim() == '') {
					uni.$u.toast('请输入姓名');
					return
				}
				if (this.params.phone.trim() == '') {
					uni.$u.toast('请输入电话');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.params.phone)) {
					uni.$u.toast('请输入正确的手机号');
					return
				}
				if (this.params.province.trim() == '') {
					uni.$u.toast('请选择省市区');
					return
				}
				// if (this.params.town.trim() == '') {
				// 	uni.$u.toast('请选择镇/街道');
				// 	return
				// }
				if (this.params.address.trim() == '') {
					uni.$u.toast('请输入详细地址');
					return
				}
				uni.showLoading({
					title: '操作中',
					mask: true
				})
				aliVerify({
					user_id: 0,
					text: Object.values(this.params).join(''),
					img_url: "",
					requests_type: 0
				}).then(res =>{
					if (this.isEdit) {
						this.params.delivery_id = this.params.id
						userCompanyDeliverAddressUpdate(this.params).then(res => {
							if(this.isCommitAdd){
								var pages = getCurrentPages();
								var prevPage = pages[pages.length - 2];
								prevPage.$vm.selectAddress(res);
								uni.navigateBack()
								return
							}
							uni.$u.toast('修改成功!');
							setTimeout(() => {
								var pages = getCurrentPages();
								var prevPage = pages[pages.length - 2];
								prevPage.$vm.sendAddress();
								uni.navigateBack()
							}, 200)
						}).catch(err => {
							uni.$u.toast(err.msg);
						}).finally(() =>{
							uni.hideLoading()
						})
					} else {
						userCompanyDeliverAddressCreate(this.params).then(res => {
							uni.$u.toast('新增成功!');
							setTimeout(() => {
								var pages = getCurrentPages();
								var prevPage = pages[pages.length - 2];
								prevPage.$vm.sendAddress();
								uni.navigateBack()
							}, 200)
						}).catch(err => {
							uni.$u.toast(err.msg);
						}).finally(() =>{
							uni.hideLoading()
						})
					}
				}).catch(err =>{
					uni.hideLoading()
					uni.$u.toast(err.msg);
				})
			},
			confirm(res) {
				if(this.params.district !== res[2].name){
					this.params.town = ''
					this.town = ''
				}
				this.params.province = res[0].name
				this.params.city = res[1].name
				this.params.district = res[2].name
				this.city = this.params.province + this.params.city + this.params.district
				this.defaultValue = [this.params.province, this.params.city, this.params.district]
				this.show = false
			},
			getUserInfo(){
				authInfo().then(res=>{
					this.params.company_name = res.user_company_name
					this.params.license_no = res.user_company_license_no
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
		}
	}
</script>
<style>
	page {
		background-color: #f6f7f9;
	}
</style>
<style lang="scss" scoped>
	.box {
		.content {
			min-height: calc(100vh - 250rpx);
			padding: 20rpx 40rpx 120rpx 40rpx;
			color: #333;
			font-size: 30rpx;
			box-sizing: border-box;

			.title {
				padding: 10rpx 0rpx;
				font-size: 26rpx;
				box-sizing: border-box;
			}

			.input {
				position: relative;
				display: flex;
				align-items: center;
				padding: 10rpx 0rpx 20rpx 0rpx;
				box-sizing: border-box;

				input {
					flex: 1;
					height: 75rpx;
					padding: 0rpx 20rpx;
					box-sizing: border-box;
					font-size: 24rpx;
					border-bottom: 1rpx solid #b7b7b7;
				}
				
				textarea {
					flex: 1;
					padding: 15rpx 20rpx;
					min-height: 100rpx;
					box-sizing: border-box;
					font-size: 24rpx;
					border-bottom: 1rpx solid #b7b7b7;
				}

				.location {
					position: relative;
					padding-left: 10rpx;

					image {
						width: 65rpx;
						height: 65rpx;
					}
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
					left: 0rpx;
					top: 80rpx;
					width: 100%;
					// height: 300rpx;
					background-color: #fff;
					border: 1rpx solid #ccc;
					z-index: 9999;
					border-radius: 0rpx 0rpx 20rpx 20rpx;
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
				background-color: #00a0ac;
				color: #fff;
				font-size: 26rpx;
			}
		}

		.pops {
			width: 80vw;
			font-size: 25rpx;

			.title {
				padding: 20rpx;
				text-align: center;
			}

			.pops_content {
				padding: 20rpx;
				image{
					width: 80%;
				}
				
				.item {
					margin-bottom: 20rpx;
					width: 100%;
				
					.name {
						padding: 5rpx 20rpx;
						background-color: rgba(0, 160, 172, .5);
						font-size: 25rpx;
						color: #fff;
						border-radius: 5rpx 5rpx 0rpx 0rpx;
				
						text {
							margin-left: 20rpx;
							font-size: 24rpx;
						}
					}
				
					.phone {
						padding: 20rpx;
						display: flex;
						background-color: #f8f8f8;
						border-radius: 0rpx 0rpx 10rpx 10rpx;
						font-size: 24rpx;
				
						.text {
							flex: 1;
						}
				
						.btn {
							display: flex;
				
							view {
								padding: 0rpx 20rpx 0rpx 0rpx;
							}
							.check{
								image{
									width: 40rpx;
									height: 40rpx;
								}
							}
						}
					}
				}
			}
		}
	}
</style>