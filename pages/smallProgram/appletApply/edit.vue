<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="小程序申请" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="title bc-musts">
				小程序名称
			</view>
			<view class="input">
				<input placeholder="请填写小程序名称" border="bottom" v-model="params.name"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				小程序头像
			</view>
			<view class="upload">
				<view class="">
					<u-upload :fileList="imgList1" @afterRead="afterRead1" @delete="deletePic1" name="3"
						multiple :maxCount="1" :previewFullImage="true"></u-upload>
				</view>
			</view>
			<view class="title bc-musts">
				注册小程序的邮箱账号
			</view>
			<view class="input">
				<input placeholder="请填写邮箱账号" border="bottom" v-model="params.mail"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				注册小程序的管理员密码
			</view>
			<view class="input">
				<input placeholder="请填写管理员密码" border="bottom" v-model="params.password"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				管理员手机号
			</view>
			<view class="input">
				<input type="number" placeholder="请填写管理员手机号" border="bottom" v-model="params.phone"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				管理员微信号
			</view>
			<view class="input">
				<input placeholder="请填写管理员微信号" border="bottom" v-model="params.wechat"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				身份证正面照
			</view>
			<view class="upload">
				<view class="">
					<u-upload :fileList="imgList2" @afterRead="afterRead2" @delete="deletePic2" name="3"
						multiple :maxCount="1" :previewFullImage="true"></u-upload>
				</view>
			</view>
			<view class="title bc-musts">
				身份证反面照
			</view>
			<view class="upload">
				<view class="">
					<u-upload :fileList="imgList3" @afterRead="afterRead3" @delete="deletePic3" name="3"
						multiple :maxCount="1" :previewFullImage="true"></u-upload>
				</view>
			</view>
			<view class="title bc-musts">
				营业执照
			</view>
			<view class="upload">
				<view class="">
					<u-upload :fileList="imgList4" @afterRead="afterRead4" @delete="deletePic4" name="3"
						multiple :maxCount="1" :previewFullImage="true"></u-upload>
				</view>
			</view>
			
			<view class="title bc-musts bc-musts">
				开通认证方式
			</view>
			<view class="input">
				<u-radio-group placement="column" v-model="params.open_method" activeColor="#00c250">
					<u-radio style="margin-bottom: 40rpx;" shape="circle" label="个体工商户-微信扫码认证" :name="3"></u-radio>
					<u-radio style="margin-bottom: 40rpx;" shape="circle" label="企业法人-公户打款认证" :name="1"></u-radio>
					<u-radio shape="circle" label="企业法人-刷脸认证" :name="2"></u-radio>
				</u-radio-group>
			</view>
			<view class="" v-if="params.open_method !== 3">
				<view class="title bc-musts">
					对公账户
				</view>
				<view class="input">
					<input placeholder="请填写对公账户" border="bottom" v-model="params.account"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					开户名称
				</view>
				<view class="input">
					<input placeholder="请填写开户名称" border="bottom" v-model="params.account_name"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					开户银行
				</view>
				<view class="input">
					<input placeholder="请填写开户银行" border="bottom" v-model="params.bank"
						style="background-color: #fff;" />
				</view>
			</view>
		</view>
		<view class="btn">
			<view class="" style="color: #00a0ac;border: 1rpx solid #00a0ac;background-color: #f8f8f8;"
				@click="handleReturn">
				返回
			</view>
			<view class="" style="color: #fff;background-color: #00a0ac;" @click="handleNext">
				修改
			</view>
		</view>
	</view>
</template>

<script>
	import {
		miniProgramActivationApplicationUpdate,
		miniProgramActivationApplicationDetail
	} from '@/api/smallProgram.js'
	export default {
		data() {
			return {
			    params: {
                    application_id: "",
                    name: "",
                    avatar: "",
                    mail: "",
                    password: "",
					phone: "",
					wechat: "",
					open_method: 3,
                    id_card_positive: "",
                    id_card_other: "",
                    license: "",
                    account: "",
                    account_name: "",
                    bank: ""
                },
				imgList1: [],
				imgList2: [],
				imgList3: [],
				imgList4: [],
			}
		},
		onLoad(options) {
			this.params.application_id = options.id
			this.getDetail()
		},
		methods: {
			handleReturn() {
				uni.navigateBack({
					data: 1
				})
			},
			handleNext() {
				this.check1()
			},
			check1() {
				if (this.params.name == '') {
					uni.$u.toast('请填写小程序名称');
					return
				}
				if (this.params.avatar == '') {
					uni.$u.toast('请上传小程序头像');
					return
				}
				if (this.params.mail == '') {
					uni.$u.toast('请填写注册小程序邮箱');
					return
				}
				if (!/^[a-zA-Z0-9_.-]+@[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)*\.[a-zA-Z0-9]{2,6}$/.test(this.params.mail)) {
					uni.$u.toast('请输入正确的邮箱');
					return
				}
				if (this.params.password == '') {
					uni.$u.toast('请填写注册小程序管理员密码');
					return
				}
				if (this.params.phone == '') {
					uni.$u.toast('请填写管理员手机号');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.params.phone)) {
					uni.$u.toast('请输入正确的管理员手机号');
					return
				}
				if (this.params.wechat == '') {
					uni.$u.toast('请填写管理员微信号');
					return
				}
				if (this.params.id_card_positive == '') {
					uni.$u.toast('请上传管理员身份证正面照');
					return
				}
				if (this.params.id_card_other == '') {
					uni.$u.toast('请上传管理员身份证反面照');
					return
				}
				if (this.params.license == '') {
					uni.$u.toast('请上传营业执照');
					return
				}
				if(this.params.open_method !== 3){
					if (this.params.account == '') {
						uni.$u.toast('请填写对公账户');
						return
					}
					if (this.params.account_name == '') {
						uni.$u.toast('请填写开户名称');
						return
					}
					if (this.params.bank == '') {
						uni.$u.toast('请填写开户银行');
						return
					}
				}
				
				uni.showModal({
					title: '提示',
					content: '检查所填资料是否无误',
					confirmText: '是',
					cancelText: '否',
					success: (res) => {
						if (res.confirm) {
							this.handleCommit()
						}
					}
				});
			},
			handleCommit(){
				miniProgramActivationApplicationUpdate(this.params).then(res => {
					uni.$u.toast('资料提交成功');
					
					if(this.orderId){ // 编辑申请，直接放回订单详情页去支付
						var pages = getCurrentPages();
						var prevPage = pages[pages.length - 2];
						prevPage.$vm.sendApplyUpdate();
						uni.navigateBack()
						return
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			afterRead1(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 1)
			},
			afterRead2(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 2)
			},
			afterRead3(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 3)
			},
			afterRead4(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 4)
			},
			deletePic1(event) {
				this.imgList1.splice(event.index, 1)
				this.params.avatar = ''
			},
			deletePic2(event) {
				this.imgList2.splice(event.index, 1)
				this.params.id_card_positive = ''
			},
			deletePic3(event) {
				this.imgList3.splice(event.index, 1)
				this.params.id_card_other = ''
			},
			deletePic4(event) {
				this.imgList4.splice(event.index, 1)
				this.params.license = ''
			},
			uploadFiles(url, index) {
				uni.uploadFile({
					url: this.$config.appUrl + 'api/upload_file/', // 仅为示例，非真实的接口地址
					filePath: url,
					header: {
						Token: uni.getStorageSync('auth_token')
					},
					name: "file",
					formData: {
						user: "test"
					},
					success: (res) => {
						let obj = JSON.parse(res.data)
						if (index === 1) {
							this.imgList1.push({
								url: obj.data.image_url
							})
							this.params.avatar = obj.data.image_url
						} else if (index === 2) {
							this.imgList2.push({
								url: obj.data.image_url
							})
							this.params.id_card_positive = obj.data.image_url
						} else if (index === 3) {
							this.imgList3.push({
								url: obj.data.image_url
							})
							this.params.id_card_other = obj.data.image_url
						} else if (index === 4) {
							this.imgList4.push({
								url: obj.data.image_url
							})
							this.params.license = obj.data.image_url
						}
					},
					fail: (err) => {
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			getDetail(){
				miniProgramActivationApplicationDetail({application_id: this.params.application_id}).then(res => {
					this.params.application_id = res.id
					this.params.name = res.name
					this.params.avatar = res.avatar
					this.params.mail = res.mail
					this.params.password = res.password
					this.params.phone = res.phone
					this.params.wechat = res.wechat
					this.params.open_method = res.open_method
					this.params.id_card_positive = res.id_card_positive
					this.params.id_card_other = res.id_card_other
					this.params.license = res.license
					this.params.account = res.account
					this.params.account_name = res.account_name
					this.params.bank = res.bank
					this.orderId = res.order.order_id
					
					if(this.params.avatar){
						this.imgList1 = [{url: this.params.avatar}]
					}
					if(this.params.id_card_positive){
						this.imgList2 = [{url: this.params.id_card_positive}]
					}
					if(this.params.id_card_other){
						this.imgList3 = [{url: this.params.id_card_other}]
					}
					if(this.params.license){
						this.imgList4 = [{url: this.params.license}]
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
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

<style lang="less" scoped>
	.box {
		.content{
			padding: 20rpx;
			padding-bottom: 100rpx;
			
			.tips{
				padding-bottom: 100rpx;
				.top{
					padding: 40rpx 20rpx;
					width: 100%;
					text-align: center;
					background-color: #faead4;
					font-size: 28rpx;
				}
				.item{
					margin-top: 20rpx;
					.title{
						font-size: 28rpx;
						color: #333;
					}
					.text{
						padding: 10rpx 20rpx 0rpx;
						font-size: 24rpx;
						color: #666;
					}
				}
			}
			
			.title {
				padding: 10rpx 0rpx;
				font-size: 26rpx;
				box-sizing: border-box;
			}
			
			.type {
				padding: 30rpx 0rpx;
				box-sizing: border-box;
			}
			
			.upload {
				padding: 20rpx 0rpx;
				display: flex;
				box-sizing: border-box;
			
				.text {
					font-size: 24rpx;
					color: #b7b7b7;
				}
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
		}
		.content1{
			position: relative;
			width: 100%;
			height: 300rpx;
			background-color: #00a0ac;
			.card{
				padding: 50rpx 30rpx 30rpx;
				position: absolute;
				top: 60rpx;
				left: 50%;
				transform: translate(-50%, 0);
				width: 94%;
				background-color: #fff;
				font-size: 26rpx;
				border-radius: 15rpx;
				.price{
					margin-bottom: 20rpx;
					text-align: center;
					font-size: 60rpx;
					font-weight: bold;
					color: #00a0ac;
					text{
						font-size: 30rpx;
					}
				}
				.tip{
					.tip_title{
						font-size: 26rpx;
						color: #333;
					}
					.tip_text{
						padding: 10rpx 0rpx;
						font-size: 24rpx;
						color: #666;
					}
				}
			}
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
			padding: 40rpx 20rpx 50rpx;
			display: flex;
			font-size: 26rpx;
			.top{
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: space-around;
				width: 50%;
				font-size: 24rpx;
				image{
					padding: 10rpx;
					width: 80rpx;
					height: 80rpx;
				}
			}
		}
		.pop_btn{
			margin: 0rpx 0rpx 30rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 24rpx;
			view{
				padding: 6rpx 30rpx;
				border-radius: 30rpx;
				background-color: #cdcdcd;
				color: #fff;
			}
		}
		
		.pops {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background-color: rgba(0, 0, 0, 0.6);
			z-index: 10076;
			.main_box {
				padding: 50rpx 40rpx 20rpx;
				box-sizing: border-box;
				position: fixed;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				width: 75%;
				background-color: #fff;
				border-radius: 50rpx;
				.tip{
					font-size: 26rpx;
				}
				.title{
					margin-bottom: 5rpx;
					font-size: 26rpx;
					font-weight: 700;
				}
				.main_box_close{
					padding: 10rpx;
					position: absolute;
					left: 50%;
					bottom: -100rpx;
					transform: translate(-50%,0);
					border-radius: 50%;
					border: 1rpx solid #fff;
				}
			}
		}
	}
</style>