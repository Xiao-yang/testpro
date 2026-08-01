<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="实名认证" :showBack="true"></bc-title>
		<!-- 当个人认证通过且已有绑定提现卡时 -->
		<view class="" v-show="isShow === 2 && isCard">
			<view class="zfb" v-if="isMerchantId" @click="handleGenerate">
				<image src="/static/icons/zfb.png" mode=""></image>
				<view class="text">
					<view>使用支付宝扫码管理资金! </view>
					<view style="font-size: 24rpx;">(点击生成二维码)</view>
				</view>
			</view>
			<view class="cell">
				<view class="item1">
					<view class="title1">
						真实姓名
					</view>
					<view class="text">
						{{formData.real_name}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						身份证号
					</view>
					<view class="text">
						{{formData.serial_number}}
					</view>
					<view class="icon">
					</view>
				</view>
			</view>
			<view class="cell">
				<view class="item1">
					<view class="title1">
						身份证正反照
					</view>
					<view class="text"></view>
					<view class="icon">
					</view>
				</view>
				<view class="img">
					<image :src="formData.images[0]" mode="aspectFill"></image>
					<image :src="formData.images[1]" mode="aspectFill"></image>
				</view>
			</view>
		</view>
		<!-- 当认证未通过时 -->
		<view v-show="isShow !== 2 || !isCard">
			<view class="zfb" v-if="isMerchantId" @click="handleGenerate">
				<image src="/static/icons/zfb.png" mode=""></image>
				<view class="text">
					<view>使用支付宝扫码管理资金! </view>
					<view style="font-size: 24rpx;">(点击生成二维码)</view>
				</view>
			</view>
			<view class="tips" v-if="isShow === 3">
				<view class="">
					认证失败
				</view>
				<view class="">
					驳回原因: {{applyLatest.audit_msg}}
				</view>
			</view>
			<view class="steps">
				<u-steps :current="current">
					<u-steps-item title="提交个人资料"></u-steps-item>
					<u-steps-item title="绑定银行卡"></u-steps-item>
				</u-steps>
			</view>
			<view class="" v-show="isShowForm  === 0">
				<view class="upload">
					<view class="form">
						<view class="item" style="border: none;">
							<view class="left bc-musts">
								上传身份证正反照
							</view>
							<view class="right">
								<view>图片信息需要清晰可见</view>
							</view>
						</view>
					</view>
					<view class="upload_img">
						<uploadImg :imgList="imgList1" @uploadSuccess="uploadSuccess1" @uploadDel="uploadDel1"></uploadImg>
						<uploadImg bgImg="/static/images/auth/418.png" :imgList="imgList2" @uploadSuccess="uploadSuccess2" @uploadDel="uploadDel2"></uploadImg>
					</view>
				</view>
				<view class="content">
					<view class="form">
						<view class="item">
							<view class="left bc-musts">
								真实姓名:
							</view>
							<view class="right">
								<input type="text" v-model="formData.real_name" placeholder="请输入真实姓名" />
							</view>
						</view>
						<view class="item">
							<view class="left bc-musts">
								身份证号:
							</view>
							<view class="right">
								<input type="text" v-model="formData.serial_number" placeholder="请输入身份证号" />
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
						<view class="item">
							<view class="left bc-musts">
								企业名称:
							</view>
							<view class="right">
								<input type="text" v-model="formData.org_name" placeholder="请输入企业名称" />
							</view>
						</view>
					</view>
				</view>
			</view>
		    <view class="" style="margin-top: 20rpx; padding: 20rpx 30rpx; box-sizing: border-box;" v-show="isShowForm  === 1">
		    	<view class="title bc-musts">
		    		持卡人姓名
		    	</view>
		    	<view class="input">
		    		<input placeholder="请输入持卡人姓名" border="bottom" v-model="dataForm.cert_name"
		    			style="background-color: #fff;" />
		    	</view>
		    	<view class="title bc-musts">
		    		银行卡卡号
		    	</view>
		    	<view class="input">
		    		<input placeholder="请输入银行卡卡号" border="bottom" v-model="dataForm.card_no"
		    			style="background-color: #fff;" />
		    	</view>
				<view class="title bc-musts">
					身份证号
				</view>
				<view class="input">
					<input placeholder="请输入身份证号" border="bottom" v-model="dataForm.cert_no"
						style="background-color: #fff;" />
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
		<view class="pops" v-show="showPop2" @click="handleClose2">
			<view class="main_box" @click.stop>
				<canvas canvas-id="qrcode" style="width: 450rpx; height: 450rpx;"></canvas>
				<view class="tip">
					请使用支付宝app扫码
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import uQRCode from '@/assets/js/uqrcode.js'
	import {
		baiduCertOcr
	} from '@/api/pay.js'
	import { wsUpload, getSmsCode1, checkCode } from '@/api/user.js'
	import {
		applyLatest,
		authenticationAdd,
		getMerchantInfo,
		bindWithdrawCard,
		getCardList,
		updateCloudMoneyAccount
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
				isShow: 0,
				value: '',
				imgList1: [],
				imgList2: [],
				formData: {
					real_name: '',
					serial_number: '',
					mobile: '',
					org_name: '',
					images: [],
					sms_code: '',
					ws_images: [],
					director_mobile: ''
				},
				isShowForm: 0,
				dataForm: {
					merchant_id: '',
					merchant_type: '',
					card_no: '',
					cert_name: '',
					cert_no: '',
				},
				isCode: false, // 用于判断是否已获取过验证码
				applyLatest: {},
				isCard: false,
				isMerchantId: '',
				showPop2: false
			}
		},
		onLoad() {
			this.$nextTick(() =>{
				uni.hideLoading();
			})
			this.getApplyLatest()
			this.getCardLists()
			this.getMerchantId()
		},
		methods: {
			confirmBtn() {
				if (this.dataForm.cert_name.trim() == '') {
					this.$toast('请输入持卡人姓名')
					return
				}
			    if (this.dataForm.card_no.trim() == '') {
			    	this.$toast('请输入银行卡卡号')
			    	return
			    }if (this.dataForm.cert_no.trim() == '') {
					this.$toast('请输入身份证号')
					return
				}
				uni.showLoading({
					title: '提交中'
				});
				let params = {
					org_id: JSON.parse(uni.getStorageSync('sys_org_data')).org_id,
					classify_id: '102',
					market_id: '',
					market_type: '',
					details: this.formData,
				}
				let postData = {
					merchant_id: this.dataForm.merchant_id,
					merchant_type: this.dataForm.merchant_type,
					cert_name: this.dataForm.cert_name,
					card_no: this.dataForm.card_no,
					cert_no: this.dataForm.cert_no,
				}
				// 已认证直接提交银行卡信息
				if(this.isShow === 2){
					getMerchantInfo({org_id: JSON.parse(uni.getStorageSync('sys_org_data')).org_id}).then(res => {
						postData.merchant_id = res.merchant_id
						postData.merchant_type = '2'
						bindWithdrawCard(postData).then(res2 => {
							uni.hideLoading();
							this.$toast('提交申请成功, 请耐心等待审核通过')
							console.log(res2, 2222222);
							uni.navigateBack()
						}).catch(err => {
							uni.hideLoading();
							this.$toast(err.msg || '提交失败')
						})
					}).catch(err => {
						uni.hideLoading();
						uni.$u.toast(err.msg);
					})
				}else{
					authenticationAdd(params).then(res1 => {
						console.log(res1,11111111)
						// 获取店铺信息
						setTimeout(() =>{
							getMerchantInfo({org_id: JSON.parse(uni.getStorageSync('sys_org_data')).org_id}).then(res => {
								postData.merchant_id = res.merchant_id
								postData.merchant_type = '2'
								bindWithdrawCard(postData).then(res2 => {
									uni.hideLoading();
									this.$toast('提交申请成功, 请耐心等待审核通过')
									console.log(res2, 2222222);
									uni.navigateBack()
								}).catch(err => {
									uni.hideLoading();
									this.$toast(err.msg || '提交失败')
								})
							}).catch(err => {
								uni.hideLoading();
								uni.$u.toast(err.msg);
							})
						},500)
					}).catch(err => {
						uni.hideLoading();
						this.$toast(err.msg)
					})
				}
			},
			handleReturn() {
				if (this.isShowForm !== 0) {
					this.isShowForm = this.isShowForm - 1
					this.current = Number(this.current) - 1
					uni.pageScrollTo({
						scrollTop: 0, //滚动到页面的目标位置
						duration: 100
					});
				} else {
					uni.navigateBack()
				}
			},
			handleNext() {
				if (this.isShowForm !== 1) {
					// 判断实名认证是否已经认证过
					if(this.isShow === 2){
						// 已认证直接通过认证
						this.isShowForm = this.isShowForm + 1
						this.current = Number(this.current) + 1
					}else{
						// 未认证或认证失败
						if(!this.isCode){
							this.submitData()
						}else{
							this.isShowForm = this.isShowForm + 1
							this.current = Number(this.current) + 1
						}
					}
				} else {
					this.confirmBtn()
				}
			},
			addData(){
				if(!this.formData.sms_code.trim()){
					uni.$u.toast('请输入验证码');
				}
				checkCode({
					phone: this.formData.director_mobile,
					text_code: this.formData.sms_code
				}).then(res => {
					this.isCode = true
					this.showGuide = false
					// 下一步
					this.isShowForm = this.isShowForm + 1
					this.current = Number(this.current) + 1
					// 自动填充银行卡信息
					this.dataForm.cert_name = this.formData.real_name
					this.dataForm.cert_no = this.formData.serial_number
				}).catch(err => {
					 this.formData.sms_code = ''
					 this.$toast('验证码错误')
				})
			},
			submitData() {
				// 验证
				if (this.imgList1.length <= 0) {
					this.$toast('请上传身份证人像面照片')
					return
				}
				if (this.imgList2.length <= 0) {
					this.$toast('请上传身份证国徽面照片')
					return
				}
				if (this.formData.real_name.trim() == '') {
					uni.$u.toast('请输入真实姓名');
					return
				}
				if (this.formData.serial_number.trim() == '') {
					uni.$u.toast('请输入身份证号');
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
				if (this.formData.org_name.trim() == '') {
					this.$toast('请输入企业名称')
					return
				}
			    
				this.formData.images = [this.imgList1[0].url,this.imgList2[0].url]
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
			uploadSuccess1(data, url){
				uni.showLoading({
					title: '识别中'
				});
				this.getImgInfo(data[0].url,1,1)
				wsUpload(url, '01').then(res => {
					this.formData.ws_images[0] = res.PhotoUrl
				}).catch(err =>{
					uni.$u.toast(err.msg)
				})
			},
			uploadDel1(){
				this.imgList1.splice(0, 1)
				this.formData.images.splice(0, 1)
			},
			uploadSuccess2(data,url){
				wsUpload(url, '02').then(res => {
					this.formData.ws_images[1] = res.PhotoUrl
				}).catch(err =>{
					uni.$u.toast(err.msg)
				})
			},
			uploadDel2(){
				this.imgList2.splice(0, 1)
				if(this.formData.images.length > 1){
					this.formData.images.splice(1, 1)
				}else{
					this.formData.images.splice(0, 1)
				}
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
							this.formData.real_name = res.姓名
							this.formData.serial_number = res.公民身份号码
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
					classify_id: "102",
					org_id: JSON.parse(uni.getStorageSync('sys_org_data')).org_id
				}).then(res =>{
					console.log('什么东西2', res);
					this.applyLatest = res
					if (res.apply_id) {
						var status = +res.status
						this.initFormData(res.details)
						this.imgList1 = [{url: res.details.images[0]}]
						this.imgList2 = [{url: res.details.images[1]}]
						this.formData.ws_images[0] = res.details.ws_images && res.details.ws_images[0] ? res.details.ws_images[0] : ''
						this.formData.ws_images[1] = res.details.ws_images && res.details.ws_images[1] ? res.details.ws_images[1] : ''
						
						// 0 申请 1审核 2成功 3未通过
						if ([0].indexOf(status) > -1) { // 认证成功
							this.isShow = 2
						} else if ([2].indexOf(status) > -1) { // 认证中
							this.isShow = 1
						} else if ([4].indexOf(status) > -1) { // 未认证
							this.isShow = 0
						} else if ([3].indexOf(status) > -1) { // 认证失败
							this.isShow = 3
						}
						console.log(this.isShow);
					}
				}).catch(err =>{
					uni.$u.toast(err.msg)
				})
			},
			getCardLists(){
				getCardList({user_id: JSON.parse(uni.getStorageSync('sys_org_data')).user_id}).then(res =>{
					if(res.length > 0){
						this.isCard = true
					}
				}).catch(err =>{
					// uni.$u.toast(err.msg)
					console.log(err.msg);
				})
			},
			// 获取merchant_id，存在merchant_id可以用支付宝进行快速认证
			getMerchantId(){
				getMerchantInfo({org_id: JSON.parse(uni.getStorageSync('sys_org_data')).org_id}).then(res => {
					console.log('什么东西', res);
					// 存在merchant_id
					if(res.merchant_id){
						this.isMerchantId = res.merchant_id
						updateCloudMoneyAccount({merchant_id: res.merchant_id}).then(res => {
							console.log(res, 111);
				        }).catch(err => {
					        uni.$u.toast(err.msg);
				        })
					}
				}).catch(err => {
					// uni.$u.toast(err.msg);
					console.log(err.msg);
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
			handleGenerate() {
				console.log(111111111111);
				uni.showLoading({
					title: '加载中'
				});
				this.showPop2 = true
				let strUrl = `alipays://platformapi/startapp?appId=2021001187624111&nbupdate=syncforce&query=mchId%3D${this.isMerchantId}%26isv%3D202211000000000000572%26app%3Dbkclfs%26t%3DLOGIN`
				uQRCode.make({
					canvasId: 'qrcode',
					componentInstance: this,
					text: strUrl,
					size: uni.upx2px(450),
					margin: 20,
					backgroundColor: '#ffffff', //背景颜色
					foregroundColor: '#000000',
					fileType: 'jpg',
					correctLevel: uQRCode.defaults.correctLevel,
				}).then(res => {
					uni.hideLoading();
				}).catch(err =>{
					uni.hideLoading();
					uni.$u.toast('二维码生成失败，请重试')
					this.showPop2 = false
				})
			},
			handleClose2() {
				this.showPop2 = false
			},
		}
	}
</script>

<style lang="scss" scoped>
	.box{
		padding-bottom: 400rpx !important;
		box-sizing: border-box;
		background-color: #f8f8f8;
		height: 100vh;
		width: 100%;
		.zfb{
			display: flex;
			align-items: center;
			padding: 20rpx 30rpx;
			box-sizing: border-box;
			background-color: #bfe7f8;
			image{
				margin-right: 10rpx;
				width: 80rpx;
				height: 80rpx;
			}
			.text{
				font-size: 26rpx;
				color: #fff;
			}
		}
		.tips{
			width: 100%;
			padding: 20rpx 30rpx;
			box-sizing: border-box;
			background-color: #ffe5e3;
			color: #fe4032;
			view:nth-child(1){
				font-size: 28rpx;
				margin-bottom: 10rpx;
			}
			view:nth-child(2){
				font-size: 22rpx;
			}
		}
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
		.upload{
			width: 100%;
			margin-top: 20rpx;
			padding: 20rpx;
			box-sizing: border-box;
			background-color: #fff;
			
		    .upload_img{
				width: 100%;
				display: flex;
				flex-direction: column;
				align-items: center;
				// justify-content: center;
			}
		}
		.content{
			margin-top: 20rpx;
			margin-bottom: 100rpx;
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
		.cell {
			margin-top: 20rpx;
			background-color: #fff;
			width: 100%;
			font-size: 26rpx;
			color: #333;
		
			.item1 {
				padding: 20rpx 30rpx 20rpx 20rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				box-sizing: border-box;
				border-bottom: 1rpx solid #f8f8f8;
		
				.text {
					margin: 0rpx 20rpx 0rpx 0rpx;
					flex: 1;
				}
		
				.title1 {
					width: 200rpx;
				}
		
				.icon {
					display: flex;
					align-items: center;
					background-color: #6cd12d;
					color: #fff;
					border-radius: 10rpx;
					font-size: 24rpx;
				}
			}
			.img{
				width: 100%;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				image{
					margin: 20rpx 0rpx;
					width: 600rpx !important;
					height: 400rpx !important;
				}
			}
		}
	    .title {
	    	padding: 10rpx 0rpx;
	    	font-size: 26rpx;
	    	box-sizing: border-box;
	    }
		.input {
			padding: 10rpx 0rpx 40rpx 0rpx;
			box-sizing: border-box;
		
			.tip {
				padding: 10rpx 0rpx 0rpx 0rpx;
				font-size: 24rpx;
				color: #b7b7b7;
				box-sizing: border-box;
			}
			input{
				height: 75rpx;
				padding: 0rpx 20rpx;
				box-sizing: border-box;
				font-size: 24rpx;
				border-bottom: 1rpx solid #b7b7b7;
			}
		}
		.pops {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background-color: rgba(0, 0, 0, 0.6);
			z-index: 9999;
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
				.tip {
					font-size: 24rpx;
				}
			}
		}
	}
</style>
