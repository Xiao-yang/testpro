<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="isEdit? '编辑' : '添加'" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="cell">
				<view class="form">
					<view class="item bc-must-form">
						<view class="left">
							员工手机号:
						</view>
						<view class="right">
							<input type="number" v-model="employeeObj.phone" border="none" placeholder="请输入员工手机号" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							员工名称:
						</view>
						<view class="right">
							<input v-model="employeeObj.name" border="none" placeholder="请输入员工名称" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							证件号码:
						</view>
						<view class="right">
							<input v-model="employeeObj.id_card" border="none" placeholder="请输入员工证件号码" />
							<view class="right_btn">
								拍照识别
								<u-upload class="upload" :fileList="fileList4" @afterRead="afterRead2" name="3" multiple
									:maxCount="1" :previewFullImage="false"></u-upload>
							</view>
						</view>
					</view>
					<view class="item">
						<view class="left bc-must-form">
							登录密码:
						</view>
						<view class="right">
							<input type="number" v-model="employeeObj.password" border="none" placeholder="请输入员工登录密码" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							备注:
						</view>
						<view class="right">
							<input type="number" v-model="employeeObj.note" border="none" placeholder="请输入备注" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							头像:
						</view>
						<view class="right">
							<bc-uploadImage :maxCount="1" :imgList="fileList3" @uploadSuccess="afterRead" @uploadDelete="deletePic"></bc-uploadImage>
						</view>
					</view>
				</view>
			</view>
			<view class="btn">
				<view class="" @click="handleAdd">
					确认{{isEdit? '修改' : '添加'}}
				</view>
				<view v-if="isEdit" class="" style="background-color: #e44d44;" @click="handleDel">
					删除
				</view>
			</view>
		</view>
	</view>
</template>

<script defer>
	import config from '@/api/config.js'
	import {employeeCreate,employeeDetail,employeeUpdate} from '@/api/company.js'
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
				employeeObj: {
				    company_id: uni.getStorageSync('userInfo').user_company_id,
					name: "",
					phone: "",
					password: "",
					id_card: "",
					image_url: "",
					status: 1, // 1 正常， -2删除
					note: ''
				},
				fileList3: [],
				fileList4: [],
				isEdit: false,
				type: '',
				ID: '',
				showType: false,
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
		},
		methods: {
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
				const {
					file
				} = item;
				uni.uploadFile({
					url: config.appUrl + "api/upload_image_to_wechat/",
					filePath: file[0].url,
					name: "image",
					success: (res) => {
						this.showChange = false
						let obj = JSON.parse(res.data)
						uni.showLoading({
							title: '识别中'
						});
						this.getImgInfo(obj.data.image_url, 1)
					},
					fail: (err) => {
						this.showChange = false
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
					if(res.公民身份号码){
						this.employeeObj.id_card = res.公民身份号码 || ''
						this.employeeObj.name = res.姓名 || ''
					}else{
						uni.$u.toast('识别失败，请上传身份证正面照')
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
			handleAdd(){
				if (this.employeeObj.phone.trim() == '') {
					uni.$u.toast('请输入员工手机号');
					return
				}
				if(this.employeeObj.phone){
					if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.employeeObj.phone)) {
						uni.$u.toast('请输入正确的手机号');
						return
					}
				}
				if(this.fileList3.length > 0){
					this.employeeObj.image_url = this.fileList3[0].url
				}
				if(this.isEdit){
					employeeUpdate(this.employeeObj).then(res => {
						uni.$u.toast('修改成功!');
						setTimeout(() =>{
							var pages = getCurrentPages();
							var prevPage = pages[pages.length - 2]; //上一个页面
							prevPage.$vm.sendEmployee(res); // sendEmployee是A页面自定义的方法
							uni.navigateBack()
						},200)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}else{
					employeeCreate(this.employeeObj).then(res => {
						uni.$u.toast('新增成功!');
						setTimeout(()=>{
 							var pages = getCurrentPages();
 							var prevPage = pages[pages.length - 2]; //上一个页面
 							prevPage.$vm.sendEmployee(res); // sendEmployee是A页面自定义的方法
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
							this.employeeObj.status = -2
							this.employeeObj.image_url = this.fileList3.length > 0 ? this.fileList3[0].url : []
							employeeUpdate(this.employeeObj).then(res => {
								uni.$u.toast('删除成功!');
								setTimeout(()=>{
									var pages = getCurrentPages();
									var prevPage = pages[pages.length - 2]; //上一个页面
									prevPage.$vm.sendEmployee(res); // sendEmployee是A页面自定义的方法
									uni.navigateBack()
								},200)
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			getDetail(id){
				employeeDetail({employee_id: id}).then(res =>{
					this.fileList3 = []
					this.employeeObj.name = res.name 
					this.employeeObj.id_card = res.id_card
					this.employeeObj.phone = res.phone 
					this.employeeObj.note = res.note 
					this.employeeObj.employee_id = res.employee_id
					this.employeeObj.password = res.password
					this.employeeObj.status = res.status
					this.employeeObj.image_url = res.image_url
					if(res.image_url){
						this.fileList3 = [{url: res.image_url}]
					}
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