<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="营业执照" :showBack="true"></bc-title>
		<view class="steps">
			<u-steps :current="current">
				<u-steps-item title="营业执照信息"></u-steps-item>
				<u-steps-item title="法人信息"></u-steps-item>
			</u-steps>
		</view>
		<view class="" v-show="isShow === 0">
			<view class="upload">
				<view class="form">
					<view class="item" style="border: none;">
						<view class="left bc-musts">
							上传企业营业执照
						</view>
						<view class="right">
							<view style="width: 100%;">图片信息需要清晰可见</view>
						</view>
					</view>
				</view>
				<view class="upload_img">
					<uploadImg bgImg="/static/images/auth/420.png" :imgList="imgList1" @uploadSuccess="uploadSuccess1" @uploadDel="uploadDel1"></uploadImg>
				</view>
			</view>
			<view class="content">
				<view class="form">
					<view class="item">
						<view class="left bc-musts">
							营运主体类型:
						</view>
						<view class="right">
							<u-radio-group v-model="formData.operating_entity" activeColor="#00c250">
								<u-radio style="margin-right: 40rpx;" shape="circle" label="个体户" name="个体户"></u-radio>
								<u-radio shape="circle" label="企业" name="企业"></u-radio>
							</u-radio-group>
						</view>
					</view>
					<view class="item">
						<view class="left bc-musts">
							企业名称:
						</view>
						<view class="right">
							<input type="text" v-model="formData.business_name" placeholder="请输入企业名称" />
						</view>
					</view>
					<view class="item">
						<view class="left bc-musts">
							统一社会信用代码:
						</view>
						<view class="right">
							<input type="text" v-model="formData.serial_number" placeholder="请输入统一社会信用代码" />
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="" v-show="isShow === 1">
			<view class="upload">
				<view class="form">
					<view class="item" style="border: none;">
						<view class="left bc-musts">
							上传企业营业执照
						</view>
						<view class="right">
							<view>图片信息需要清晰可见</view>
						</view>
					</view>
				</view>
				<view class="upload_img">
					<uploadImg :imgList="imgList2" @uploadSuccess="uploadSuccess2" @uploadDel="uploadDel2"></uploadImg>
					<uploadImg bgImg="/static/images/auth/418.png" :imgList="imgList3" @uploadSuccess="uploadSuccess3" @uploadDel="uploadDel3"></uploadImg>
				</view>
			</view>
			<view class="content">
				<view class="form">
					<view class="item">
						<view class="left bc-musts">
							法人姓名:
						</view>
						<view class="right">
							<input type="text" v-model="formData.legal_person_name" placeholder="请输入法人姓名" />
						</view>
					</view>
					<view class="item">
						<view class="left bc-musts">
							法人身份证号:
						</view>
						<view class="right">
							<input type="text" v-model="formData.legal_person_id_number" placeholder="请输入法人身份证号" />
						</view>
					</view>
					<view class="item">
						<view class="left bc-musts">
							手机号码:
						</view>
						<view class="right">
							<input type="text" v-model="formData.mobile" placeholder="请输入手机号码" />
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="btn">
			<view class="" style="color: #2ead69;border: 1rpx solid #2ead69;background-color: #f8f8f8;"
				@click="handleReturn">
				上一步
			</view>
			<view class="" style="color: #fff;background-color: #2ead69;" @click="handleNext">
				下一步
			</view>
		</view>
		<u-popup closeOnClickOverlay :show="showGuide" :round="10" mode="center" @close="close">
			<view class="pop">
		        <view class="pop_box">
					<view class="title">
						请输入验证码
					</view>
		        	<view class="text">
		        		请输入手机尾号<text style="color: #ff788f;">{{formData.mobile.substr(-4)}}</text>收到的验证码
		        	</view>
		        	<u-input v-model="formData.sms_code" type="number"  placeholder="请输入验证码" border="bottom" clearable>
		        		<template slot="suffix">
		        			<u-code ref="uCode" @change="codeChange" seconds="60" changeText="X秒重新获取"></u-code>
		        			<u-button color='#00a0ac' @tap="getCode" :text="tips" type="success" size="mini"></u-button>
		        		</template>
		        	</u-input>
					<view class="btn11" @click="addData">
						确认
					</view>
		        </view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		baiduCertOcr
	} from '@/api/pay.js'
	import { wsUpload, getSmsCode1, checkCode } from '@/api/user.js'
	import {
		applyLatest, 
		applyLatestV2 , 
		authenticationAdd, 
		authenticationEdit, 
		checkPaymentPassword
	} from '@/api/account.js'
	import uploadImg from './view/uploadImg.vue'
	export default {
		components:{
			uploadImg
		},
		data() {
			return {
				showGuide: false,
				tips: '获取验证码',
				current: '0',
				isShow: 1,
				value: '',
				imgList1: [],
				imgList2: [],
				imgList3: [],
				formData: {
					sms_code: '',
					business_name: '',
					operating_entity: '个体户',
					serial_number: '',
					images: [],
					ws_images: [],
					legal_person_id_images: ['', ''],
					ws_legal_person_id_images: ['', ''],
					licence_images: [],
					ws_licence_images: [],
					legal_person_id_number: '',
					legal_person_name: '',
					mobile: '',
					director_mobile: ''
				},
			}
		},
		onLoad() {
			this.getApplyLatest()
		},
		methods: {
			addData(){
				if(!this.formData.sms_code.trim()){
					uni.$u.toast('请输入验证码');
				}
				checkCode({
					phone: this.formData.director_mobile,
					text_code: this.formData.sms_code
				}).then(res => {
					var params = {
						org_id: JSON.parse(uni.getStorageSync('sys_org_data')).org_id,
						classify_id: '101',
						market_id:'',
						market_type: '0',
						details: this.formData
					};
					authenticationAdd(params).then(res => {
						console.log(res, 1111111111111111111111);
						this.showGuide = false
					}).catch(err => {
						this.$toast(err.msg)
						this.showGuide = false
					})
				}).catch(err => {
					 this.formData.sms_code = ''
					 this.$toast('验证码错误')
				})
				
			},
			handleReturn() {
				if (this.isShow !== 0) {
					this.isShow = this.isShow - 1
					this.current = Number(this.current) - 1
					uni.pageScrollTo({
						scrollTop: 0, //滚动到页面的目标位置
						duration: 100
					});
				} else {
					uni.navigateBack({
						data: 1
					})
				}
			},
			handleNext() {
				if (this.isShow !== 1) {
					this.check1()
				} else {
					this.check2()
				}
			},
			check1(){
				if (this.imgList1.length <= 0) {
					this.$toast('请上传营业执照照片')
					return
				}
				if (this.formData.business_name.trim() == '') {
					uni.$u.toast('请输入企业名称');
					return
				}
				if (this.formData.serial_number.trim() == '') {
					uni.$u.toast('请输入社会信用代码');
					return
				}
				this.formData.images = [this.imgList1[0].url]
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
			},
			check2(){
				if (this.imgList2.length <= 0) {
					this.$toast('请上传身份证人像面照片')
					return
				}
				if (this.imgList3.length <= 0) {
					this.$toast('请上传身份证国徽面照片')
					return
				}
				if (this.formData.legal_person_name.trim() == '') {
					uni.$u.toast('请输入法人姓名');
					return
				}
				if (this.formData.legal_person_id_number.trim() == '') {
					uni.$u.toast('请输入法人身份证号');
					return
				}
				if (this.formData.mobile.trim() == '') {
					uni.$u.toast('请输入手机号码');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.formData.mobile)) {
					uni.$u.toast('请输入正确的手机号码');
					return
				}
				this.formData.legal_person_id_images = [this.imgList2[0].url,this.imgList3[0].url]
				console.log(this.formData, 1111111111111);
				this.showGuide = true
				this.formData.sms_code = ''
			},
			close(){
				this.showGuide = false
			},
			codeChange(text) {
				this.tips = text;
			},
			getCode() {
				if (this.$refs.uCode.canGetCode) {
					this.formData.director_mobile = this.formData.mobile
					uni.showLoading({
						title: '正在获取验证码'
					})
					getSmsCode1(this.formData.director_mobile, '8').then(res => {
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
			uploadSuccess1(data,url){
				uni.showLoading({
					title: '识别中'
				});
				this.getImgInfo(data[0].url,3,3)
				wsUpload(url, '03').then(res => {
					this.formData.ws_images[0] = res.PhotoUrl
				}).catch(err =>{
					uni.$u.toast(err.msg)
				})
			},
			uploadDel1(){
				this.imgList1.splice(0, 1)
			},
			uploadSuccess2(data,url){
				uni.showLoading({
					title: '识别中'
				});
				this.getImgInfo(data[0].url,1,1)
				
				wsUpload(url, '01').then(res => {
					this.formData.ws_legal_person_id_images[0] = res.PhotoUrl
				}).catch(err =>{
					uni.$u.toast(err.msg)
				})
			},
			uploadDel2(){
				this.imgList2.splice(0, 1)
			},
			uploadSuccess3(data,url){
				wsUpload(url, '02').then(res => {
					this.formData.ws_legal_person_id_images[1] = res.PhotoUrl
				}).catch(err =>{
					uni.$u.toast(err.msg)
				})
			},
			uploadDel3(){
				this.imgList3.splice(0, 1)
			},
			getImgInfo(url,type,index){
				baiduCertOcr({
					image: url,
					image_type: type // 1身份证正面，2身份证国徽面，3营业执照 
				}).then(res =>{
					if(index === 1){
						if(!res.公民身份号码 || !res.姓名){
							this.$toast('身份信息未识别完整，可重新上传识别或自行填写')
						}else{
							this.formData.legal_person_name = res.姓名
							this.formData.legal_person_id_number = res.公民身份号码
						}
					}
					if(index === 3){
						if(!res.单位名称 || !res.社会信用代码){
							this.$toast('营业执照信息未识别完整，可重新上传识别或自行填写')
						}else{
							this.formData.business_name = res.单位名称
							this.formData.serial_number = res.社会信用代码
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
			getApplyLatest(){
				applyLatest({
					classify_id: "101",
					org_id: JSON.parse(uni.getStorageSync('sys_org_data')).org_id
				}).then(res =>{
					console.log(res, 11111111111111);
					if (res.apply_id) {
						// res.status '0': '确认通过','1': '待支付', '2': '待确认','3': '未通过', '4': '已删除/已失效',
						this.initFormData(res.details)
						this.audit_msg = res.audit_msg
						this.status = res.status
						this.imgList1 = [{url: res.details.images[0]}]
						this.imgList2 = [{url: res.details.legal_person_id_images && res.details.legal_person_id_images[0] ? res.details.legal_person_id_images[0] : ''}]
						this.imgList3 = [{url: res.details.legal_person_id_images && res.details.legal_person_id_images[1] ? res.details.legal_person_id_images[1] : ''}]
						this.formData.ws_images[0] = res.details.ws_images && res.details.ws_images[0] ? res.details.ws_images[0] : ''
						this.formData.ws_legal_person_id_images[0] = res.details.ws_legal_person_id_images && res.details.ws_legal_person_id_images[0] ? res.details.ws_legal_person_id_images[0] : '' 
						this.formData.ws_legal_person_id_images[1] = res.details.ws_legal_person_id_images &&  res.details.ws_legal_person_id_images[1] ? res.details.ws_legal_person_id_images[1] : ''
					}
				}).catch(err =>{
					uni.$u.toast(err.msg)
				})
			},
			initFormData(data) {
				var keys = Object.keys(this.formData)
				for (var i = 0; i < keys.length; i++) {
					var key = keys[i]
					if (data[key]) {
						this.formData[key] = data[key]
					}
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.box{
		padding-bottom: 150rpx;
		background-color: #f8f8f8;
		height: 100vh;
		width: 100%;
		.steps {
			height: 180rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			background-color: #fff;
			box-sizing: border-box;
			border-top: 1px solid #f8f8f8;
		
			/deep/ .u-steps-item__wrapper {
				background-color: #fff !important;
			}
		}
		.form{
			width: 100%;
			.item{
				padding: 30rpx 0rpx;
				display: flex;
				align-items: center;
				width: 100%;
				font-size: 25rpx;
				border-bottom: 1rpx solid #eaebec;
				.left{
					width: 305rpx;
				}
				.right{
					flex: 1;
					display: flex;
					text-align: right;
					input{
						width: 100%;
						font-size: 24rpx;
					}
					textarea{
						width: 100%;
						font-size: 24rpx;
					}
					view{
						// width: 100%;
						font-size: 24rpx;
					}
					/deep/ .u-radio-group{
						justify-content: flex-end !important; 
						width: 100% !important;
					}
				}
			}
			.tip{
				font-size: 22rpx;
				color: red;
			}
		}
		.upload{
			margin-top: 20rpx;
			padding: 20rpx;
			box-sizing: border-box;
			background-color: #fff;
			
		    .upload_img{
				width: 100%;
				display: flex;
				flex-direction: column;
				align-items: center;
			}
		}
		.content{
			margin-top: 20rpx;
			padding: 0rpx 20rpx;
			box-sizing: border-box;
			background-color: #fff;
		}
		.btn {
			display: flex;
			justify-content: space-between;
			align-items: center;
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			z-index: 99;
		
			view {
				width: 50%;
				height: 80rpx;
				font-size: 25rpx;
				text-align: center;
				line-height: 80rpx;
			}
		}
		.pop{
			padding: 40rpx; 
			box-sizing: border-box;
			width: 80VW;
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
</style>
