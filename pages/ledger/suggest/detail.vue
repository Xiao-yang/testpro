<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="反馈详情" :showBack="true"></bc-title>
		<view class="content" v-if="feedBackDetail.id">
			<view class="title">
				反馈类型
			</view>
			<view class="input">
				<input disabled border="bottom" v-model="feedBackDetail.feedBackType_info" style="background-color: #fff;"
					type="text" />
			</view>
			<view class="title">
				反馈标题
			</view>
			<view class="input">
				<input disabled border="bottom" v-model="feedBackDetail.title" style="background-color: #fff;"
					type="text" />
			</view>
			<view class="title">
				反馈内容
			</view>
			<view class="input">
				<textarea disabled :autoHeight="true" placeholder="请输入反馈内容" border="bottom" v-model="feedBackDetail.content" style="background-color: #fff;"></textarea>
			</view>
			<view class="title">
				相关图片
			</view>
			<view class="input">
				<image v-if="feedBackDetail.pictureUrl" :src="feedBackDetail.pictureUrl" style="width: 200rpx;height: 200rpx;" mode="aspectFill"></image>
				<input v-else disabled border="bottom" value="暂无图片" style="background-color: #fff;"
					type="text" />
			</view>
			<view class="title">
				回复列表
			</view>
			<view class="input" v-if="replyList.length > 0">
				<view class="item" v-for="(item, index) in replyList" :key="index">
					<view class="cell">
						<view class="cell_title">
							回复内容：
						</view>
						<view class="cell_content">
							{{item.reply}}
						</view>
					</view>
					<view class="cell">
						<view class="cell_title">
							回复时间：
						</view>
						<view class="cell_content">
							{{item.replyTime}}
						</view>
					</view>
					<view class="cell">
						<view class="cell_title">
							回复单位：
						</view>
						<view class="cell_content">
							{{item.replyerUnit}}
						</view>
					</view>
					<view class="cell">
						<view class="cell_title">
							相关图片：
						</view>
						<view class="cell_content">
							<image v-if="item.pictureUrl" :src="item.pictureUrl" style="width: 200rpx;height: 200rpx;" mode="aspectFill"></image>
							<view v-else class="">暂无图片</view>
						</view>
					</view>
				</view>
			</view>
			<view class="input" v-else>
				<input disabled border="bottom" value="暂无回复" style="background-color: #fff;"
					type="text" />
			</view>
		</view>
		<view class="content" v-else>
			<bc-loadmore status="empty"></bc-loadmore>
		</view>
		<view class="btn">
			<view class="" @click="handleAdd">
				追加反馈
			</view>
		</view>
	</view>
</template>

<script defer>
	import {
		ledgerFeedBackDetail
	} from '@/api/ledger.js'
	export default {
		data() {
			return {
				feedBackDetail: {},
				suggestId: '',
				replyList: []
			};
		},
		onLoad(options) {
			this.suggestId = options.id
			this.handleDetail()
		},
		methods: {
			sendSuggest(){
				this.handleDetail()
			},
			handleAdd(){
				uni.navigateTo({
					url: `/pages/ledger/suggest/addSuggest?id=${this.feedBackDetail.id}`
				})
			},
			handleDetail(id){
				ledgerFeedBackDetail({feedback_id: this.suggestId }).then(res => {
					this.feedBackDetail = res
					if(this.feedBackDetail && this.feedBackDetail.replyList.length > 1){
						this.replyList = this.feedBackDetail.replyList.slice(1)
					}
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
				flex-wrap: wrap;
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
				.item{
					margin-bottom: 20rpx;
					padding: 15rpx;
					width: 100%;
					background-color: #fff;
					font-size: 26rpx;
					.cell{
						display: flex;
						.cell_title{
							color: #000;
						}
						.cell_content{
							flex: 1;
							color: #333;
							font-size: 25rpx;
						}
					}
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