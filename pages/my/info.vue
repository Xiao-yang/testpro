<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" @click="isFocus = false">
		<bc-title title="个人信息" :rightBtn="dis ? '编辑' : '取消编辑'" @rightClick="handleEdit" :showBack="true"></bc-title>
		<view class="content">
			<view class="img">
				<bc-uploadImage :deletable="!dis" :maxCount="1" :imgList="fileList3" @uploadSuccess="afterRead" @uploadDelete="deletePic"></bc-uploadImage>
			</view>
			<view class="form">
				<view class="item">
					<view class="left">
						账号:
					</view>
					<view class="right">
						<input disabled type="text" v-model="phone" />
					</view>
				</view>
				<view class="item bc-must-form">
					<view class="left">
						公司名称:
					</view>
					<view class="right">
						<input :disabled="dis" v-model="Company.name" border="none" placeholder="请输入公司名称" />
					</view>
				</view>
				<view class="item bc-must-form">
					<view class="left">
						公司电话:
					</view>
					<view class="right">
						<input :disabled="dis" v-model="Company.phone" border="none" placeholder="请输入公司电话" />
					</view>
				</view>
				<view class="item">
					<view class="left">
						公司邮箱:
					</view>
					<view class="right">
						<input :disabled="dis" v-model="Company.email" border="none" placeholder="请输入公司邮箱" />
					</view>
				</view>
				<view class="item bc-must-form">
					<view class="left">
						公司省市区:
					</view>
					<view class="right" @click="handleShowAddress">
						<input disabled v-model="city" border="none" placeholder="请选择省市区" style="pointer-events: none;" />
					</view>
				</view>
				<view class="item">
					<view class="left">
						公司镇/街道:
					</view>
					<view class="right" @click="handleShowTown">
						<input disabled v-model="town" border="none" placeholder="请选择镇/街道" style="pointer-events: none;" />
					</view>
				</view>
				<view class="item bc-must-form">
					<view class="left">
						公司地址:
					</view>
					<view class="right">
						<textarea confirmType="done" :autoHeight="true" :disabled="dis" v-model="Company.address" border="none" placeholder="请输入公司地址"></textarea>
					</view>
				</view>
				<view class="item">
					<view class="left">
						营业执照证号:
					</view>
					<view class="right">
						<input :disabled="dis" v-model="Company.license_no" border="none" placeholder="请输入营业执照证号" />
						<view class="location" v-if="!dis && isPDA">
							<u-icon name="camera-fill" color="#6cd12d" size="60rpx"></u-icon>
							<u-upload class="upload" :fileList="fileList4" @afterRead="handleAfterRead" name="3" multiple
								:maxCount="1" :previewFullImage="false"></u-upload>
						</view>
					</view>
				</view>
				<view class="item">
					<view class="left" style="width: 220rpx;">
						支持在线支付:
					</view>
					<view class="right">
						<u-switch :activeValue="1" :inactiveValue="-1" :disabled="dis" size="21" activeColor="#6cd12d" v-model="Company.online_pay"></u-switch>
					</view>
				</view>
				<view class="item">
					<view class="left" style="width: 220rpx;">
						支持货到付款:
					</view>
					<view class="right">
						<u-switch :activeValue="1" :inactiveValue="-1" :disabled="dis" size="21" activeColor="#6cd12d" v-model="Company.delivery"></u-switch>
					</view>
				</view>
				<view class="item">
					<view class="left" style="width: 220rpx;">
						支付通知状态:
					</view>
					<view class="right">
						<u-switch :disabled="dis" size="21" activeColor="#6cd12d" v-model="Company.pay_notify_status"></u-switch>
					</view>
				</view>
				<view class="item">
					<view class="left" style="width: 220rpx;">
						消息通知状态:
					</view>
					<view class="right">
						<u-switch :disabled="dis" size="21" activeColor="#6cd12d" v-model="Company.message_notify_status"></u-switch>
					</view>
				</view>
				<view class="item">
					<view class="left" style="width: 220rpx;">
						客户积分:
					</view>
					<view class="right">
						<view class="items">
							<u-switch @change="handleChange" :disabled="dis" size="21" activeColor="#6cd12d" v-model="credit"></u-switch>
							<view class="items_input">
								<text v-show="credit" style="margin-left: 10rpx;">(消费一元得</text>
								<input v-show="credit" :disabled="dis" style="border-bottom: 1rpx solid #cecece;text-align: center;" type="number" :focus="isFocus" v-model="Company.credit_ratio" @input="handleInput">
								<text v-show="credit">积分)</text>
							</view>
						</view>
					</view>
				</view>
				<view class="item">
					<view class="left" style="width: 300rpx;">
						密码设置或修改
					</view>
					<view class="right">
						<view style="width: 100%; display: flex;justify-content: flex-end;" @click="handlePass">
							<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
						</view>
					</view>
				</view>
				<view class="item">
					<view class="left">
						清除密码
					</view>
					<view class="right">
						<view style="width: 100%; display: flex;justify-content: flex-end;" @click="handleClearPass">
							<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
						</view>
					</view>
				</view>
				<view class="item bc-must-form" v-if="!dis && isPDA">
					<view class="left">
						收款码:
					</view>
					<view class="right">
						<view @click="handleShow"
							style="padding: 10rpx 20rpx; background-color: #6cd12d; color: #fff; font-size: 26rpx;">
							上传
						</view>
					</view>
				</view>
			</view>
			<view class="list" v-if="Company.qrcode_list.length > 0">
				<view class="item" v-for="(item,index) in Company.qrcode_list" :key="index">
					<view class="img1">
						<image :src="item.qrcode_image" mode="aspectFill"></image>
					</view>
					<view class="text">
						<view class="">
							名称：{{item.qrcode_name}}
						</view>
						<view class="">
							类型：收款码
						</view>
					</view>
					<view class="" @click="handleDel(index)" v-if="!dis">
						删除
					</view>
				</view>
			</view>
			<view class="btn" @click="handleAdd" v-if="!dis">
				确认修改
			</view>
		</view>
		<bc-popup :show="showPop" mode="center" @close="handleclose" round="20rpx">
			<view class="pop">
				<view class="form">
					<view class="item bc-must-form">
						<view class="left">
							收款码图片:
						</view>
						<view class="right">
							<bc-uploadImage :maxCount="1" :imgList="fileList2" @uploadSuccess="afterRead2" @uploadDelete="deletePic2"></bc-uploadImage>
						</view>
					</view>
					<view class="item bc-must-form">
						<view class="left">
							收款码名称:
						</view>
						<view class="right">
							<input v-model="qrData.qrcode_name" border="none" placeholder="例:(微信收款码)" />
						</view>
					</view>
					<view class="item bc-must-form">
						<view class="left">
							二维码类型:
						</view>
						<view class="right">
							<input disabled value="收款码" border="none" />
						</view>
					</view>
				</view>
				<view class="btn">
					<view class="" @click="showPop = false">
						取消
					</view>
					<view class="" @click="handleQr">
						添加
					</view>
				</view>
			</view>
		</bc-popup>
		<bc-popup :show="showPass" mode="center" @close="handleclose1" round="20rpx">
			<view class="pop">
				<view class="form">
					<view class="item bc-must-form">
						<view class="left">
							密码类型:
						</view>
						<view class="right">
							<u-radio-group v-model="passwordParams.reset_type" activeColor="#00c250" placement="column">
							    <u-radio style="margin-bottom: 20rpx;" shape="circle" label="主密码" name="1"></u-radio>
							    <!-- <u-radio shape="circle" label="普通密码" name="2"></u-radio> -->
							</u-radio-group>
						</view>
					</view>
					<view class="item bc-must-form" v-if="passType === 'edit'">
						<view class="left">
							密码:
						</view>
						<view class="right">
							<input v-model="passwordParams.password" border="none" placeholder="请输入密码" />
						</view>
					</view>
				</view>
				<view class="pop_box">
					<u-input v-model="passwordParams.code" type="number"  placeholder="请输入验证码" border="bottom" clearable>
						<template slot="suffix">
							<u-code ref="uCode" @change="codeChange" seconds="60" changeText="X秒重新获取"></u-code>
							<u-button color='#00a0ac' @tap="getCode" :text="tips" type="success" size="mini"></u-button>
						</template>
					</u-input>
					<view class="btn11" @click="addData" v-if="passType === 'edit'">
						确认
					</view>
					<view class="btn11" @click="clearData" v-else>
						确认清除
					</view>
				</view>
			</view>
		</bc-popup>
		<bc-area v-model="isShow" @confirm="confirm" :default-value="defaultValue"></bc-area>
		<bc-picker  cancelText="取消" keyName="area_name"
			@cancel="showDistrict = false" @confirm="confirm1" :show="showDistrict" :columns="districtData"
			@close="showDistrict = false"></bc-picker>
	</view>
</template>

<script defer>
	import config from '@/api/config.js'
	import {
		baiduCertOcr
	} from '@/api/pay.js'
	import {
		editCompany,
		detailCompany,
		sendResetCode,
		setPassword,
		cleanPassword
	} from '@/api/company.js'
	import { areaByParent } from '@/api/address.js'
	export default {
		data() {
			return {
				showPop: false,
				dis: true,
				navBarHeight: 82 + 11,
				phone: '',
				Company: {
					company_id: "",
					name: "",
					address: "",
					image: "",
					phone: "",
					email: "",
					status: 1,
					qrcode_list: [],
					pay_notify_status: false,
					message_notify_status: false,
					credit_ratio: '',
					license_no: '',
					online_pay: 1,
					delivery: 1,
					province: "",
					city: "",
					district: "",
					town: "",
				},
				qrData: {
					qrcode_name: '',
					qrcode_url: '',
					qrcode_image: '',
					qrcode_type: 'pay' //  pay 收款码, miniapp 小程序码
				},
				fileList3: [],
				fileList2: [],
				passwordParams:{
                    phone: "",
                    code: "",
                    reset_type: "1",
                    password: ""
                },
				sendCodeParams:{
                    phone: "",
                    reset_type: ""
                },
				showPass: false,
				tips: '获取验证码',
				credit: false,
				isFocus: false,
				passType: 'edit',
				fileList4: [],
				isShow: false,
				city: '',
				defaultValue: [],
				town: "",
				showDistrict: false,
				districtData: []
			}
		},
		onLoad() {
			let userInfo = uni.getStorageSync('userInfo')
			this.phone = userInfo.user_mobile
			this.getCompany(userInfo.user_company_id)
		},
		methods: {
			handleShowAddress(){
				if(this.dis) return
				this.isShow = true
			},
			handleShowTown(){
				if(this.dis) return
				if(!this.Company.district){
					uni.$u.toast('请先选择省市区');
					return
				}
				areaByParent({
					parent_code: '',
					parent_name: this.Company.district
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
			confirm(res) {
				if(this.Company.district !== res[2].name){
					this.Company.town = ''
					this.town = ''
				}
				this.Company.province = res[0].name
				this.Company.city = res[1].name
				this.Company.district = res[2].name
				this.city = this.Company.province + this.Company.city + this.Company.district
				this.defaultValue = [this.Company.province, this.Company.city, this.Company.district]
				this.isShow = false
			},
			confirm1(e,index){
				this.town = e.area_name
				this.Company.town = e.area_name
				this.showDistrict = false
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
						this.Company.license_no = res.社会信用代码
						this.Company.name = res.单位名称
					}else{
						uni.$u.toast('识别失败，请上传营业执照')
					}
					uni.hideLoading();
				}).catch(err =>{
					uni.hideLoading();
					uni.$u.toast(err.msg)
				})
			},
			handleChange(){
				if(this.credit){
					setTimeout(() =>{
						this.isFocus = true
					},300)
				}else{
					this.Company.credit_ratio = ''
					this.isFocus = false
				}
			},
			handleInput(e){
				if(e.detail.value < 1 || e.detail.value > 100){
					uni.$u.toast('积分需在1-100，请重新输入');
				}
			},
			clearData(){
				if(!this.passwordParams.code.trim()){
					uni.$u.toast('请输入验证码');
					return
				}
				uni.showLoading({
					title: '清除中'
				});
				let obj = {
                    phone: "",
                    code: this.passwordParams.code,
                    clean_type: '1'
                }
				cleanPassword(obj).then(res =>{
					obj.clean_type = '2'
					cleanPassword(obj).then(res =>{
						this.$nextTick(() => {
							uni.hideLoading();
						})
						this.showPass = false
						uni.showToast({
							title: '清除成功',
							icon: 'success',
							duration: 1500
						})
						this.passwordParams.code = ''
						uni.setStorageSync('isClearPassword', true)
					}).catch(err => {
						this.$nextTick(() => {
							uni.hideLoading();
						})
						this.$toast(err.msg)
					})
				}).catch(err => {
					this.$nextTick(() => {
						uni.hideLoading();
					})
					this.$toast(err.msg)
				})
			},
			addData(){
				if(!this.passwordParams.password.trim()){
					uni.$u.toast('请输入密码');
					return
				}
				if(!this.passwordParams.code.trim()){
					uni.$u.toast('请输入验证码');
					return
				}
				uni.showLoading({
					title: '保存中'
				});
				setPassword(this.passwordParams).then(res =>{
					this.$nextTick(() => {
						uni.hideLoading();
					})
					this.showPass = false
					uni.showToast({
						title: '保存成功',
						icon: 'success',
						duration: 1500
					})
					this.passwordParams.code = ''
					this.passwordParams.password = ''
					uni.setStorageSync('isEditPassword', true)
				}).catch(err => {
					this.$nextTick(() => {
						uni.hideLoading();
					})
					this.$toast(err.msg)
					// this.showPass = false
				})
			},
			handleClearPass(){
				uni.showModal({
					title: '提示',
					content: '清除密码统计页面将可直接查看，是否继续',
					cancelText: '否',
					confirmText: '是',
					success: (res) => {
						if (res.confirm) {
						    this.showPass = true
						    this.passType = 'clear'
						}
					}
				})
			},
			handlePass(){
				this.showPass = true
				this.passType = 'edit'
			},
			codeChange(text) {
				this.tips = text;
			},
			getCode() {
				if(this.passType === 'edit' && !this.passwordParams.password.trim()){
					uni.$u.toast('请输入密码');
					return
				}
				if (this.$refs.uCode.canGetCode) {
					// this.sendCodeParams.phone = this.Company.phone
					// this.passwordParams.phone = this.Company.phone
					this.sendCodeParams.reset_type = this.passwordParams.reset_type
					uni.showLoading({
						title: '正在获取验证码'
					})
					sendResetCode(this.sendCodeParams).then(res => {
						uni.hideLoading();
						// 这里此提示会被this.start()方法中的提示覆盖
						uni.$u.toast('验证码已发送');
						// 通知验证码组件内部开始倒计时
						this.$refs.uCode.start();
					}).catch(err => {
						this.$toast(err)
					})
				} else {
					uni.$u.toast('倒计时结束后再发送');
				}
			},
			handleQr() {
				if (this.fileList2.length <= 0) {
					uni.$u.toast('请上传收款码');
					return
				}
				if (this.qrData.qrcode_name.trim() == '') {
					uni.$u.toast('请输入付款码名称');
					return
				}
				this.qrData.qrcode_image = this.fileList2[0] ? this.fileList2[0].url : ''
				this.Company.qrcode_list.push(JSON.parse(JSON.stringify(this.qrData)))
				setTimeout(() => {
					this.qrData.qrcode_name = ''
					this.qrData.qrcode_image = ''
					this.fileList2 = []
				}, 100)
				this.showPop = false
			},
			handleDel(index) {
				this.Company.qrcode_list.splice(index, 1)
			},
			handleclose() {
				this.showPop = false
			},
			handleclose1(){
				this.showPass = false
				this.passwordParams.code = ''
			},
			handleShow() {
				if (this.Company.qrcode_list.length >= 3) {
					uni.$u.toast('最多上传三张收款码');
					return
				}
				this.showPop = true
			},
			handleEdit() {
				this.dis = !this.dis
				if(this.dis){
					this.getCompany(uni.getStorageSync('userInfo').user_company_id)
					this.fileList3 = []
				}
			},
			handleAdd() {
				if (this.Company.name.trim() == '') {
					uni.$u.toast('请输入公司名称');
					return
				}
				if (this.Company.phone.trim() == '') {
					uni.$u.toast('请输入公司电话');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.Company.phone)) {
					uni.$u.toast('请输入正确的手机号');
					return
				}
				if (this.Company.province.trim() == '') {
					uni.$u.toast('请选择省市区');
					return
				}
				// if (this.params.town.trim() == '') {
				// 	uni.$u.toast('请选择镇/街道');
				// 	return
				// }
				if (this.Company.address.trim() == '') {
					uni.$u.toast('请输入公司地址');
					return
				}
				if (this.Company.online_pay == -1 && this.Company.delivery == -1) {
					uni.$u.toast('请至少保留一个支付方式, 建议打开支持在线支付');
					return
				}
				if(this.credit){
					if(!this.Company.credit_ratio.toString().trim()){
						uni.$u.toast('请输入积分');
						return
					}
					if(this.Company.credit_ratio < 1 || this.Company.credit_ratio > 100){
						uni.$u.toast('积分需在1-100，请重新输入');
						return
					}
				}
				if(this.fileList3.length > 0){
					this.Company.image = this.fileList3[0].url
				}
				editCompany(this.Company).then(res => {
					uni.$u.toast('修改成功!');
					this.getCompany(uni.getStorageSync('userInfo').user_company_id)
					this.dis = !this.dis
					
					var pages = getCurrentPages();
					var prevPage = pages[pages.length - 2]; //上一个页面
					prevPage.$vm.sendUploadUserInfo(); // sendValue是A页面自定义的方法
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			afterRead(item) {
				this.fileList3.push({
					url: item
				})
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			deletePic(event) {
				this.fileList3.splice(event.index, 1)
			},
			afterRead2(item) {
				this.fileList2.push({
					url: item
				})
			},
			deletePic2(event) {
				this.fileList2.splice(event.index, 1)
			},
			getCompany(id) {
				detailCompany({
					company_id: id
				}).then(res => {
					this.Company.company_id = res.company_id ? res.company_id : ''
					this.Company.name = res.name ? res.name : ''
					this.Company.address = res.address ? res.address : ''
					this.Company.image = res.image ? res.image : ''
					this.Company.phone = res.phone ? res.phone : ''
					this.Company.email = res.email ? res.email : ''
					this.Company.license_no = res.license_no ? res.license_no : ''
					this.Company.status = res.status ? res.status : ''
					this.Company.qrcode_list = res.qrcode_list ? res.qrcode_list : [],
					this.Company.pay_notify_status = res.pay_notify_status > 0
					this.Company.message_notify_status = res.message_notify_status > 0
					this.Company.credit_ratio = res.credit_ratio ? res.credit_ratio : ''  
					this.Company.online_pay = res.online_pay ? res.online_pay : 1
					this.Company.delivery = res.delivery ? res.delivery : -1
					this.Company.province = res.province ? res.province : ''
					this.Company.city = res.city ? res.city : ''
					this.Company.district = res.district ? res.district : ''
					this.Company.town = res.town ? res.town : ''
					
					this.credit = res.credit_ratio > 0 ? true : false
					this.city = this.Company.province + this.Company.city + this.Company.district
					this.town = res.town
					this.defaultValue = [this.Company.province, this.Company.city, this.Company.district]
					if(this.Company.image){
						this.fileList3 = [{url: this.Company.image}]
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
		.content {
			padding: 20rpx 40rpx;
			box-sizing: border-box;

			/deep/ .u-textarea {
				padding: 0rpx !important;
			}

			.img {
				position: relative;
				width: 100%;
				height: 300rpx;
				display: flex;
				justify-content: center;
				align-items: center;

				image {
					width: 200rpx;
					height: 200rpx;
					border-radius: 50%;
				}

				.upload {
					position: absolute;
					left: 50%;
					top: 50%;
					transform: translate(-50%, -50%);
					width: 200rpx;
					height: 200rpx;

					.icon {
						position: absolute;
						right: 20rpx;
						bottom: 10rpx;
						opacity: 1;
					}
				}
			}

			.cell {
				padding: 30rpx 30rpx 30rpx 0rpx;
				box-sizing: border-box;

				.title {
					margin-bottom: 30rpx;
				}

			}

			.list {
				margin-top: 30rpx;
				padding-bottom: 20rpx;
				width: 100%;

				.item {
					padding-right: 20rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					font-size: 26rpx;

					.img1 {
						margin-right: 20rpx;

						image {
							width: 120rpx;
							height: 120rpx;
							border-radius: 10rpx;
						}
					}

					.text {
						flex: 1;

						view {
							margin-bottom: 20rpx;
						}
					}

					.btn {
						width: 100rpx;
					}
				}
			}

			.btn {
				margin: 0 auto;
				margin-top: 30rpx;
				width: 90%;
				height: 80rpx;
				text-align: center;
				font-size: 26rpx;
				line-height: 80rpx;
				background-color: #6cd12d;
				color: #fff;
			}
			
		}

		.pop {
			padding: 50rpx 40rpx 40rpx 40rpx;
			width: 80vw;
			box-sizing: border-box;

			.btn {
				display: flex;
				justify-content: space-around;
				align-items: center;
				margin-top: 100rpx;

				view {
					padding: 10rpx 30rpx;
					background-color: #6cd12d;
					color: #fff;
					font-size: 26rpx;
					border-radius: 10rpx;
				}
			}

			/deep/ .uni-textarea-compute {
				padding: 10rpx !important;
			}
			.pop_box{
				width: 100%;
				text-align: center;
				.title{
					font-size: 28rpx;
					font-weight: bold;
				}
				.text{
					margin: 40rpx 0rpx;
					font-size: 24rpx;
				}
				.btn11{
					margin-top: 40rpx;
					width: 100%;
					height: 80rpx;
					line-height: 80rpx;
					text-align: center;
					color: #fff;
					background-color: #00a0ac;
					border-radius: 20rpx;
					font-size: 26rpx;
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
	/deep/ .u-cell__title-text{
		font-size: 26rpx;
	}
	/deep/ .uni-textarea-textarea{
		font-size: 24rpx;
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
				width: 220rpx;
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
				align-items: center;
				font-size: 24rpx !important;
				input{
					width: 100%;
					flex: 1;
				}
				textarea{
					width: 100%;
					font-size: 24rpx;
				}
				.items{
					flex: 1;
					display: flex;
					flex-direction: column;
					align-items: flex-start;
					.items_input{
						margin-top: 10rpx;
						display: flex;
						align-items: center;
					}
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
			}
		}
	}
</style>