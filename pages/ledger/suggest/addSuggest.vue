<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="isEdit ? '追加反馈' : '添加反馈'" :showBack="true"></bc-title>
		<view class="content">
			<view class="title bc-musts">
				反馈类型
			</view>
			<view class="input">
				<u-radio-group v-model="params.feedBackType" activeColor="#00c250">
					<u-radio style="margin-right: 40rpx;" shape="circle" label="咨询" name="2"></u-radio>
					<u-radio style="margin-right: 40rpx;" shape="circle" label="求助" name="3"></u-radio>
					<u-radio shape="circle" label="其他" name="4"></u-radio>
				</u-radio-group>
			</view>
			<view class="title bc-musts">
				反馈标题
			</view>
			<view class="input">
				<input :disabled="isEdit" placeholder="请输入反馈标题" border="bottom" v-model="params.title" style="background-color: #fff;"
					type="text" />
			</view>
			<view class="title bc-musts">
				反馈内容
			</view>
			<view class="input">
				<textarea :autoHeight="true" placeholder="请输入反馈内容" border="bottom" v-model="params.content" style="background-color: #fff;"></textarea>
			</view>
			<view class="title">
				相关图片
			</view>
			<view class="input">
				<bc-uploadImage :multiple="true" :maxCount="1" :imgList="fileList3" @uploadSuccess="uploadSuccess"
					@uploadDelete="uploadDelete"></bc-uploadImage>
			</view>
		</view>
		<view class="btn" v-if="!suggestId">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>
	</view>
</template>

<script defer>
	import {
		ledgerFeedBackAdd,
		ledgerFeedBackDetail
	} from '@/api/ledger.js'
	export default {
		data() {
			return {
				params: {
					company_id: "",
					feedBackType: "2",
					title: "",
					parentId: "",
					pictureUrl: "",
					content: ""
				},
				fileList3: [],
				suggestId: '',
				isEdit: false
			};
		},
		onLoad(options) {
			this.params.company_id = uni.getStorageSync('userInfo').user_company_id
			if(options.id){
				this.suggestId = options.id
				this.isEdit = true
				this.handleDetail(options.id)
			}else{
				this.suggestId = ''
			}
		},
		methods: {
			handleCommit() {
				if (this.params.title.trim() == '') {
					uni.$u.toast('请输入反馈标题');
					return
				}
				if (this.params.content.trim() == '') {
					uni.$u.toast('请输入反馈内容');
					return
				}
				if(this.fileList3.length > 0){
					this.params.pictureUrl = this.fileList3[0].url
				}else{
					this.params.pictureUrl = ''
				}
				
				ledgerFeedBackAdd(this.params).then(res => {
					uni.$u.toast('反馈成功!');
					setTimeout(() => {
						var pages = getCurrentPages();
						var prevPage = pages[pages.length - 2];
						prevPage.$vm.sendSuggest();
						uni.navigateBack()
					}, 300)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			uploadSuccess(item) {
				this.fileList3.push({
					url: item
				})
			},
			uploadDelete(item) {
				this.fileList3.splice(item.index, 1)
			},
			handleDetail(id){
				ledgerFeedBackDetail({feedback_id: id}).then(res => {
					this.params.title = res.title
					this.params.feedBackType = res.feedBackType + ''
					this.params.parentId = res.uuid
					this.suggestId = ''
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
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
				background-color: #6fcb28;
				color: #fff;
				font-size: 26rpx;
			}
		}
	}
</style>