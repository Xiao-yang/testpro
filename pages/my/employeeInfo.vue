<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" @click="isFocus = false">
		<bc-title title="个人信息" :rightBtn="dis ? '编辑' : '取消编辑'" @rightClick="handleEdit" :showBack="true"></bc-title>
		<view class="content">
			<view class="img">
				<bc-image width='200rpx' height='200rpx' :src="userInfoData.user_image" round mode="aspectFill"></bc-image>
				<view class="upload" v-if="!dis">
					<u-upload style="opacity: 0;z-index: 9999;" width="200rpx" height="200rpx" :fileList="fileList3"
						@afterRead="afterRead" @delete="deletePic" name="1" multiple :maxCount="1"
						:previewFullImage="true"></u-upload>
					<view class="icon" style="z-index: -1;">
						<u-icon name="camera-fill" color="#fff" size="60rpx"></u-icon>
					</view>
				</view>
			</view>
			<view class="form">
				<view class="item">
					<view class="left">
						公司:
					</view>
					<view class="right">
						<input v-model="userInfoData.user_company_name" border="none" disabled />
					</view>
				</view>
				<view class="item">
					<view class="left">
						账号:
					</view>
					<view class="right">
						<input disabled type="text" v-model="userInfoData.mobile" />
					</view>
				</view>
				
				<view class="item">
					<view class="left bc-must-form">
						昵称:
					</view>
					<view class="right">
						<input :disabled="dis" v-model="userInfoData.user_nickname" border="none" placeholder="请输入昵称" />
					</view>
				</view>
			</view>
			
			<view class="btn" @click="handleAdd" v-if="!dis">
				确认修改
			</view>
		</view>
	</view>
</template>

<script defer>
	import {
		authInfo,
		userinfoUpdate
	} from '@/api/user.js'
	export default {
		data() {
			return {
				fileList3: [],
				userInfoData: {},
				dis: true
			}
		},
		onLoad() {
			this.getAuthInfo()
		},
		methods: {
			handleAdd() {
				if (this.userInfoData.user_nickname.trim() == '') {
					uni.$u.toast('请输入昵称');
					return
				}
				
				let obj = {
                    user_company_id: this.userInfoData.user_company_id,
                    user_warehouse_id: this.userInfoData.user_warehouse_id,
                    user_nickname: this.userInfoData.user_nickname,
                    user_image: this.userInfoData.user_image,
                    user_info: this.userInfoData.user_info,
                    status: 1
                }
				if(this.fileList3.length > 0){
					obj.user_image = this.fileList3[0].url
				}
				userinfoUpdate(obj).then(res => {
					uni.$u.toast('修改成功!');
					this.dis = !this.dis
					
					var pages = getCurrentPages();
					var prevPage = pages[pages.length - 2]; //上一个页面
					prevPage.$vm.sendUploadUserInfo(); // sendValue是A页面自定义的方法
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getAuthInfo() {
				authInfo().then(res => {
					this.userInfoData = res
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleEdit() {
				this.dis = !this.dis
				if(this.dis){
					this.getAuthInfo()
					this.fileList3 = []
				}
			},
			afterRead(item) {
				const {
					file
				} = item;
				uni.uploadFile({
					url: this.$config.appUrl + 'api/upload_file/', // 仅为示例，非真实的接口地址
					filePath: file[0].url,
					header: {
						Token: uni.getStorageSync('auth_token')
					},
					name: "file",
					formData: {
						user: "test"
					},
					success: (res) => {
						const data = JSON.parse(res.data);
						this.fileList3.push({
							url: data.data.image_url
						})
						if (this.fileList3[0]) {
							this.userInfoData.user_image = this.fileList3[0].url
						}
					},
					fail: (err) => {
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			deletePic(event) {
				this.fileList3.splice(event.index, 1)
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
			}
		}
	}
</style>