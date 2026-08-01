<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="银行卡换绑" :showBack="true"></bc-title>
		<view class="content">
			<view class="title bc-musts">
				银行账号
			</view>
			<view class="input">
				<input placeholder="请输入银行账号" border="bottom" v-model="applyInfo.accountNo"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				户名
			</view>
			<view class="input">
				<input placeholder="请输入户名" border="bottom" v-model="applyInfo.accountName"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				银行预留手机号
			</view>
			<view class="input">
				<input placeholder="请输入手机号" border="bottom" v-model="applyInfo.bankPhone"
					style="background-color: #fff;" maxlength="11" />
			</view>
			<view class="title bc-musts">
				银行卡号照片
			</view>
			<view class="upload">
				<view class="">
					<u-upload :fileList="imgList5" @afterRead="afterRead5" @delete="deletePic5" name="3" multiple
						:maxCount="1" :previewFullImage="true"></u-upload>
				</view>
			</view>
			<view class="title bc-musts">
				支行名称
			</view>
			<view class="input" @click="handleSelect">
				<input disabled placeholder="示例值：工商银行" border="bottom" v-model="applyInfo.subBranchName"
					style="background-color: #fff; pointer-events: none;" />
			</view>
			<view class="title">
				支行号
			</view>
			<view class="input">
				<input disabled placeholder="示例值：402713354941" border="bottom" v-model="applyInfo.subBranchNo"
					style="background-color: #fff; pointer-events: none;" />
			</view>
		</view>
		<view class="btn">
			<view class="" style="color: #2e97de;border: 1rpx solid #2e97de;background-color: #f8f8f8;"
				@click="handleReturn">
				返回
			</view>
			<view class="" style="color: #fff;background-color: #2e97de;" @click="handleNext">
				修改
			</view>
		</view>
		
		<u-popup :round="10" closeOnClickOverlay :show="showSearch" mode="center" @close="showSearch = false" safeAreaInsetBottom>
			<view class="pop">
				<view class="search">
					<u-search v-model="searchKey" placeholder="请输入开户银行全称" :showAction="true" actionText="搜索" :animation="true" @search="handleSearch" @custom="handleSearch"></u-search>
				</view>
				<scroll-view :scroll-top="scrollTop" scroll-y="true" class="list" style="padding-bottom: 20rpx;box-sizing: border-box;" @scrolltolower="lower">
					<view class="item" v-for="item in bankList" :key="item.id" @click="handleClickBank(item)">
						{{item.sub_branch_name}}
					</view>
					<bc-loadmore :status="loadStatus"></bc-loadmore>
				</scroll-view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import config from '@/api/config.js'
	import {
		mgSaccPayeeInfo,
		mgModifySaccPayeeSettle
	} from '@/api/mall.js'
	import {
		mgBankBranchList
	} from '@/api/pay.js'
	
	export default {
		data() {
			return {
			    applyInfo: {
                    company_id: 0,
                    accountNo: "",
                    accountName: "",
                    accountImg: "",
                    accountImgURL: "",
                    subBranchNo: "",
                    subBranchName: "",
                    bankPhone: ""
                },
				params: {
					key_word: "",
					desc: "123",
					order_by: "id",
					page: 1,
					size: 20,
				},
				bankList: [],
				loadStatus: 'empty',
				scrollTop: 0,
				showSearch: false,
				searchKey: '',
				imgList5: []
			}
		},
		onLoad() {
			this.applyInfo.company_id = uni.getStorageSync('userInfo').user_company_id,
			this.getDetail()
		},
		methods: {
			afterRead5(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 5, 'ACCOUNT_IMG')
			},
			deletePic5(event) {
				this.imgList5.splice(event.index, 1)
				this.applyInfo.accountImg = ''
				this.applyInfo.accountImgURL = ''
			},
			uploadFiles(item, index, type) {
				uni.uploadFile({
					url: config.appUrl + "mg/mg_get_oss_upload_info/",
					filePath: item,
					name: "file",
					formData: {
						imageType: type
					},
					success: (data) => {
						let res = JSON.parse(data.data)
						if(res.code !== 1){
							uni.$u.toast(res.msg)
							return
						}
						if(index === 5){
							this.imgList5.push({
								url: res.data.image_url
							})
							this.applyInfo.accountImg = res.data.imageCode
							this.applyInfo.accountImgURL = res.data.image_url
						}
					},
					fail: (err) => {
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			handleSelect(){
				this.showSearch = true
				this.getBankInfoSearch()
			},
			handleClickBank(item){
				this.applyInfo.subBranchName = item.sub_branch_name
				this.applyInfo.subBranchNo = item.sub_branch_no
				this.showSearch = false
			},
			handleSearch(val){
				if(!val.trim()){
					uni.$u.toast('请输入开户银行全称')
					return
				}
				this.params.key_word = val
				this.params.page = 1
				this.bankList = []
				this.getBankInfoSearch()
			},
			getBankInfoSearch(){
				this.loadStatus = 'loading'
				mgBankBranchList(this.params).then(res =>{
					if (this.params.page == 1) {
						this.bankList = res.list
					} else {
						this.bankList = [...new Set([...this.bankList, ...res.list])]
					}
					if (this.bankList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.bankList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err =>{
					uni.$u.toast(err.msg)
				})
			},
			lower() {
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				this.params.page += 1
				setTimeout(() => {
					this.getBankInfoSearch()
				}, 100);
			},
			handleReturn() {
				uni.navigateBack()
			},
			handleNext() {
				if (this.applyInfo.accountNo.trim() == '') {
					uni.$u.toast('请输入银行卡号');
					return
				}
				if (this.applyInfo.accountName.trim() == '') {
					uni.$u.toast('请输入户名');
					return
				}
				if (this.applyInfo.bankPhone.trim() == '') {
					uni.$u.toast('请输入银行预留手机号');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.applyInfo.bankPhone)) {
					uni.$u.toast('请输入正确的银行预留手机号');
					return
				}
				if (this.applyInfo.accountImg.trim() == '') {
					uni.$u.toast('请上传银行卡号照片');
					return
				}
				if (this.applyInfo.subBranchName.trim() == '') {
					uni.$u.toast('请输入支行名称');
					return
				}
				if (this.applyInfo.subBranchNo.trim() == '') {
					uni.$u.toast('请输入支行号');
					return
				}
				
				uni.showModal({
					title: '提示',
					content: '检查所填资料是否无误',
					confirmText: '确认无误',
					cancelText: '再看看',
					success: (res) => {
						if (res.confirm) {
							this.handleCommit()
						}
					}
				});
			},
			handleCommit(){
				mgModifySaccPayeeSettle(this.applyInfo).then(res => {
					uni.$u.toast('资料提交成功');
					setTimeout(() =>{
						uni.navigateBack()
					},300)
				}).catch(err =>{
					uni.$u.toast(err.data);
				})
			},
			getDetail(){
				mgSaccPayeeInfo({
					company_id: this.applyInfo.company_id,
				}).then(res => {
					this.applyInfo.accountNo = res.accountNo
					this.applyInfo.accountName = res.accountName
					this.applyInfo.accountImg = res.accountImg
					this.applyInfo.accountImgURL = res.accountImgURL
					this.applyInfo.subBranchNo = res.subBranchNo
					this.applyInfo.subBranchName = res.subBranchName
					this.applyInfo.bankPhone = res.bankPhone
					
					if(this.applyInfo.accountImgURL){
						this.imgList5 = [{url: this.applyInfo.accountImgURL}]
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
			padding: 30rpx 20rpx;
			box-sizing: border-box;
			width: 80vw;
			height: 700rpx;
			overflow-y: hidden;
			.search{
				height: 90rpx;
				width: 100%;
			}
			.list{
				padding: 0rpx 10rpx 20rpx;
				box-sizing: border-box;
				position: relative;
				width: 100%;
				height: 590rpx;
				.item{
					padding: 20rpx 0rpx;
					box-sizing: border-box;
					width: 100%;
					font-size: 26rpx;
					text-align: center;
					border-bottom: 1rpx solid #f8f8f8 ;
				}
				.tip{
					position: absolute;
					left: 50%;
					top: 40%;
					transform: translate(-50%,-50%);
					text-align: center;
					color: #666;
					image{
						width: 300rpx;
						height: 300rpx;
					}
				}
			}
		}
	}
</style>