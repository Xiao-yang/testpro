<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="商户认证" :showBack="true"></bc-title>
		<view class="note" v-if="note">
			{{note}}
		</view>
		<view class="content">
			<view class="title bc-musts">
				营业执照图片
			</view>
			<view class="input">
				<bc-uploadImage :multiple="true" :maxCount="1" :imgList="fileList1" @uploadSuccess="uploadImageSuccess1" @uploadDelete="uploadImageDelete1"></bc-uploadImage>
			</view>
			<view class="title bc-musts">
				农药经营许可证图片
			</view>
			<view class="input">
				<bc-uploadImage :multiple="true" :maxCount="1" :imgList="fileList2" @uploadSuccess="uploadImageSuccess2" @uploadDelete="uploadImageDelete2"></bc-uploadImage>
			</view>
		</view>
		<view class="btn">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>
	</view>
</template>

<script>
	import { detailCompany } from '@/api/company.js'
	import {
		companySettleIn,
		companySettleInList
	} from '@/api/user.js'
	export default {
		data() {
			return {
			    params: {
                    company_id: "",
                    business_license_img: "",
                    pesticide_img: ""
                },
				fileList1: [],
				fileList2: [],
				note: ''
			}
		},
		onLoad(options){
			uni.showLoading({
				title: '加载中',
				mask: true
			});
			detailCompany({
				company_id: uni.getStorageSync('userInfo').user_company_id
			}).then(res => {
				if(res.business_license_img){
					this.fileList1 = [{url: res.business_license_img}]
					this.fileList2 = [{url: res.pesticide_img}]
				}
				this.note = res.review_note
			}).catch(err => {
				uni.$u.toast(err.msg);
			}).finally(() =>{
				uni.hideLoading()
			})
		},
		methods: {
			uploadImageSuccess1(item) {
				this.fileList1.push({
					url: item
				})
			},
			uploadImageDelete1(event) {
				this.fileList1.splice(event.index, 1)
			},
			uploadImageSuccess2(item) {
				this.fileList2.push({
					url: item
				})
			},
			uploadImageDelete2(event) {
				this.fileList2.splice(event.index, 1)
			},
			handleCommit() {
				if (this.fileList1.length <= 0) {
					uni.$u.toast('请上传营业执照');
					return
				}
				if (this.fileList2.length <= 0) {
					uni.$u.toast('请上传农药经营许可证');
					return
				}
				uni.showModal({
					title: '提示',
					content: '确认进行商户认证吗？',
					success: (res) => {
						if (res.confirm) {
						    uni.showLoading({
						    	title: '上传中',
						    	mask: true
						    });
						    this.params.company_id = uni.getStorageSync('userInfo').user_company_id
						    this.params.business_license_img = this.fileList1[0].url
						    this.params.pesticide_img = this.fileList2[0].url
						    companySettleIn(this.params).then(res => {
						    	uni.$u.toast('资料提交成功，待审核');
						    	setTimeout(() =>{
						    		uni.navigateBack()
						    	},300)
						    }).catch(err =>{
						    	uni.$u.toast(err.data);
						    }).finally(() =>{
						    	uni.hideLoading()
						    })
						}
					}
				})
				
			}
		}
	}
</script>

<style>
	page{
		background-color: #fff;
	}
</style>
<style lang="less" scoped>
	.box {
		.note{
			padding: 10rpx 20rpx;
			font-size: 26rpx;
			background-color: #fdf6ec;
			color: #f9ae3d;
		}
		.content{
			padding: 20rpx;
			padding-bottom: 100rpx;
			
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
					padding: 10rpx 0rpx 0rpx 20rpx;
					font-size: 23rpx;
					color: red;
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
	}
</style>