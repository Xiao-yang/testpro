<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="添加公司" :showBack="true"></bc-title>
		<view class="content">
			<view class="cell">
				<u--form labelPosition="left" ref="uForm" labelAlign="left">
					<u-form-item labelWidth="200rpx" label="公司名称:" borderBottom :required="true" ref="item1">
						<u--input type="text" v-model="companyObj.name" border="none" placeholder="请输入公司名称"></u--input>
					</u-form-item>
					<u-form-item labelWidth="200rpx" label="公司电话:" borderBottom :required="true" ref="item1">
						<u--input type="number" v-model="companyObj.phone" border="none"
							placeholder="请输入公司电话"></u--input>
					</u-form-item>
					<u-form-item labelWidth="200rpx" label="公司地址:" borderBottom :required="true" ref="item1">
						<u--input type="text" v-model="companyObj.address" border="none"
							placeholder="请输入公司地址"></u--input>
					</u-form-item>
					<u-form-item labelWidth="200rpx" label="公司邮箱:" borderBottom ref="item1">
						<u--textarea confirmType="done" v-model="companyObj.email" placeholder="请输入公司邮箱" border="none"
							:autoHeight="true"></u--textarea>
					</u-form-item>
					<u-form-item labelWidth="200rpx" label="头像:" borderBottom ref="item1">
						<bc-uploadImage :maxCount="1" :imgList="fileList1" @uploadSuccess="afterRead1" @uploadDelete="deletePic1"></bc-uploadImage>
					</u-form-item>
					<u-form-item labelWidth="200rpx" label="支付通知状态:" borderBottom ref="item1">
						<u-switch size="24" activeColor="#6cd12d" v-model="companyObj.pay_notify_status"></u-switch>
					</u-form-item>
					<u-form-item labelWidth="200rpx" label="消息通知状态:" borderBottom ref="item1">
						<u-switch size="24" activeColor="#6cd12d" v-model="companyObj.message_notify_status"></u-switch>
					</u-form-item>
					<u-form-item labelWidth="200rpx" label="收款码:" borderBottom ref="item1">
						<view @click="handleShow"
							style="padding: 10rpx 20rpx; background-color: #6cd12d; color: #fff; font-size: 26rpx;">
							上传
						</view>
					</u-form-item>
				</u--form>
				<view class="list" v-if="companyObj.qrcode_list.length > 0">
					<view class="item" v-for="(item,index) in companyObj.qrcode_list" :key="index">
						<view class="img">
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
						<view class="" @click="handleDel(index)">
							删除
						</view>
					</view>
				</view>
			</view>
			<view class="btn">
				<view class="" @click="handleAdd">
					确认添加
				</view>
			</view>
		</view>
		<u-popup :show="showPop" mode="center" :closeOnClickOverlay="true" @close="handleclose" round="20rpx">
			<view class="pop">
				<u--form labelPosition="left" ref="uForm" labelAlign="left">
					<u-form-item labelWidth="200rpx" label="收款码图片:" borderBottom :required="true" ref="item1">
						<bc-uploadImage :maxCount="1" :imgList="fileList2" @uploadSuccess="afterRead2" @uploadDelete="deletePic2"></bc-uploadImage>
					</u-form-item>
					<u-form-item labelWidth="200rpx" label="收款码名称:" borderBottom :required="true" ref="item1">
						<u--textarea confirmType="done" v-model="qrData.qrcode_name" placeholder="例:(微信收款码)"
							border="none" :autoHeight="true"></u--textarea>
					</u-form-item>
					<u-form-item labelWidth="200rpx" label="二维码类型:" borderBottom :required="true" ref="item1">
						<u--input disabled type="text" value="收款码" border="none"></u--input>
					</u-form-item>
				</u--form>
				<view class="btn">
					<view class="" @click="showPop = false">
						取消
					</view>
					<view class="" @click="handleQr">
						添加
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script defer>
	import {
		addCompany
	} from '@/api/company.js'
	export default {
		data() {
			return {
				showPop: false,
				statusBarHeight: 0,
				// 导航栏高度
				navBarHeight: 90,
				fileList1: [],
				fileList2: [],
				companyObj: {
					name: "",
					address: "",
					image: "",
					phone: "",
					email: "",
					qrcode_list: [],
					pay_notify_status: false,
					message_notify_status: false
				},
				qrData: {
					qrcode_name: '',
					qrcode_url: '',
					qrcode_image: '',
					qrcode_type: 'pay' //  pay 收款码, miniapp 小程序码
				}
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
		},
		methods: {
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
				this.companyObj.qrcode_list.push(JSON.parse(JSON.stringify(this.qrData)))
				setTimeout(() => {
					this.qrData.qrcode_name = ''
					this.qrData.qrcode_image = ''
					 this.fileList2 = []
				}, 100)
				this.showPop = false
			},
			handleDel(index) {
				this.companyObj.qrcode_list.splice(index, 1)
			},
			handleclose() {
				this.showPop = false
			},
			handleShow() {
				if (this.companyObj.qrcode_list.length >= 3) {
					uni.$u.toast('最多上传三张收款码');
					return
				}
				this.showPop = true
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleGo() {
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse")
			},
			handleAdd() {
				if (this.companyObj.name.trim() == '') {
					uni.$u.toast('请输入公司名称');
					return
				}
				if (this.companyObj.phone.trim() == '') {
					uni.$u.toast('请输入公司电话');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.companyObj.phone)) {
					uni.$u.toast('请输入正确的手机号');
					return
				}
				if (this.companyObj.address.trim() == '') {
					uni.$u.toast('请输入公司地址');
					return
				}
				// if (this.companyObj.qrcode_list.length <= 0) {
				// 	uni.$u.toast('请上传收款码');
				// 	return
				// }
				this.companyObj.image = this.fileList1[0] ? this.fileList1[0].url : ''
				addCompany(this.companyObj).then(res => {
					uni.$u.toast('绑定成功!');
					setTimeout(() => {
						uni.navigateBack({
							data: 1
						})
					}, 2000)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			afterRead1(item) {
				this.fileList1.push({
					url: item
				})
			},
			deletePic1(event) {
				this.fileList1.splice(event.index, 1)
			},
			afterRead2(item) {
				this.fileList2.push({
					url: item
				})
			},
			deletePic2(event) {
				this.fileList2.splice(event.index, 1)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.navBarBox {
		position: fixed;
		left: 0;
		top: 0;
		width: 100%;
		display: flex;
		background-color: #f8f8f8;
		z-index: 99999999;

		.navBar {
			width: 100%;
			padding: 0rpx 20rpx 50rpx;
			padding-bottom: 8rpx;
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			align-items: center;

			.title {
				text {
					margin-left: 15rpx;
					font-size: 24rpx;
				}
			}

			.btn {
				height: 82rpx;
				line-height: 82rpx;
				margin-right: 10rpx;
				font-size: 26rpx;
			}
		}
	}

	.box {
		height: 100%;
		background-color: #f8f8f8;

		.content {
			.cell {
				padding: 0rpx 20rpx 0rpx 40rpx;
				background-color: #fff;
				box-sizing: border-box;

				/deep/ .u-textarea {
					padding: 0 !important;
				}
			}

			.btn {
				position: fixed;
				left: 50%;
				bottom: 100rpx;
				transform: translate(-50%, 0);
				padding: 40rpx;
				width: 100%;
				box-sizing: border-box;

				view {
					margin-bottom: 20rpx;
					width: 100%;
					height: 80rpx;
					background-color: #6cd12d;
					border-radius: 10rpx;
					text-align: center;
					line-height: 80rpx;
					color: #fff;
					font-size: 25rpx;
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

					.img {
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
		}

		.pop {
			padding: 50rpx 40rpx 80rpx 40rpx;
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
					border-radius: 10rpx;
					font-size: 25rpx;
				}
			}

			/deep/ .u-textarea {
				padding: 0rpx !important;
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
</style>