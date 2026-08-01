<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="个人小程序申请" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="item" v-for="item in applyList" :key="item.id" @click="handleGo(item.id)">
				<view class="title">
					<text class="bc-line-2">{{item.name}}</text>
					<view class="">{{item.open_status_info}}</view>
				</view>
				<view class="info">
					<view class="img">
						<image :src="handleImgUrl(item.avatar)" mode=""></image>
					</view>
					<view class="info_content">
						<view class="info_item">
							<view>申请邮箱：</view>
							<view>{{item.mail}}</view>
						</view>
						<view class="info_item">
							<view>申请电话：</view>
							<view>{{item.phone}}</view>
						</view>
						<view class="info_item">
							<view>申请时间：</view>
							<view>{{item.c_time}}</view>
						</view>
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" />
		</view>
		<view class="btn">
			<view class="" @click="handleCommit">
				申请开通
			</view>
		</view>
	</view>
</template>

<style>
	page{
		background-color: #f3f4f6;
	}
</style>
<script>
	import {
		miniProgramActivationApplicationList
	} from '@/api/smallProgram.js'
	export default {
		data() {
			return {
				applyList: [],
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					key_word: ""
				},
			}
		},
		onShow() {
			this.applyList = []
			this.params.page = 1
			this.getApplyList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getApplyList()
			}, 100);
		},
		methods: {
			handleCommit(){
				if(this.applyList.length > 0){
					uni.showModal({
						title: '提示',
						content: '已有申请记录是否重新申请?',
						success: (res) => {
							if (res.confirm) {
								uni.navigateTo({
									url: "/pages/smallProgram/appletApply/apply"
								})
							}
						}
					});
				}else{
					uni.navigateTo({
						url: "/pages/smallProgram/appletApply/apply"
					})
				}
			},
			handleGo(id){
				uni.navigateTo({
					url: "/pages/smallProgram/appletApply/detail?id=" + id
				})
			},
			getApplyList(){
				this.loadStatus = 'loading'
				miniProgramActivationApplicationList(this.params).then(res => {
					if (this.params.page == 1) {
						this.applyList = res.list
					} else {
						this.applyList = [...this.applyList, ...res.list]
					}
					if (this.applyList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.applyList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style lang="less" scoped>
	.box {
		.content{
			padding: 20rpx;
			padding-bottom: 120rpx;
			.item{
				margin-bottom: 20rpx;
				padding: 20rpx;
				color: #333;
				background-color: #fff;
				border-radius: 20rpx;
				.title{
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 15rpx;
					font-size: 26rpx;
					padding-bottom: 10rpx;
					border-bottom: 1rpx solid #f8f8f8;
					text{
						flex: 1;
					}
					view{
						margin-left: 40rpx;
						display: flex;
						align-items: center;
						font-size: 24rpx;
						color: #fca61d;
					}
				}
							
				.info {
					padding: 0rpx 10rpx;
					display: flex;
					
					width: 100%;
					font-size: 24rpx;
					color: #92959b;
					.img{
						image{
							width: 100rpx;
							height: 100rpx;
							border-radius: 5rpx;
						}
					}
					
					.info_content{
						margin-left: 20rpx;
						flex: 1;
						.info_item{
							margin-bottom: 5rpx;
							display: flex;
							width: 100%;
							view:nth-child(1){
							}
							view:nth-child(2){
								flex: 1;
								color: #333;
							}
						}
					}
				}
				.btns{
					margin-top: 20rpx;
					display: flex;
					align-items: center;
					justify-content: flex-end;
					width: 100%;
					view{
						margin-left: 20rpx;
						padding: 5rpx 30rpx;
						font-size: 22rpx;
						color: #484848;
						border-radius: 5rpx;
						border: 1px solid #bbbbbb;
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
				background-color: #00a0ac;
				color: #fff;
				font-size: 26rpx;
			}
		}
		
		.pops {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background-color: rgba(0, 0, 0, 0.6);
			z-index: 999;
			.refund_pop{
				padding: 30rpx;
				position: absolute;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				width: 85%;
				background-color: #fff;
				font-size: 25rpx;
				border-radius: 10rpx;
				.title{
					margin-bottom: 20rpx;
					width: 100%;
					font-size: 30rpx;
					text-align: center;
				}
				.price{
					padding: 10rpx 0rpx;
					display: flex;
					text{
						flex: 1;
						color: #FA5B07;
						font-size: 28rpx;
					}
					textarea{
						padding: 2rpx 0rpx 10rpx;
						flex: 1;
						font-size: 24rpx;
						border-bottom: 1rpx solid #e8e8e8;
					}
					input{
						border-bottom: 1rpx solid #e8e8e8;
					}
				}
				.tip{
					display: flex;
					align-items: center;
					color: red;
					font-size: 22rpx;
					text{
						margin-left: 10rpx;
					}
				}
				.btns{
					display: flex;
					align-items: center;
					view{
						margin: 0rpx 10rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-top: 50rpx;
						width: 50%;
						height: 70rpx;
						border: 1rpx solid #e8e8e8;
					}
				}
			}
		}
	}
</style>