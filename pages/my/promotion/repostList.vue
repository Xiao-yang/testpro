<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="转介绍信息列表" :showBack="true"></bc-title>
		<view class="search" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<view class="item">
				<u-search placeholder="请输入关键词" v-model="params.key_word" height="60rpx" shape="square"
					@search="handleSearch" @custom="handleSearch"></u-search>
			</view>
		</view>
		<view style="width: 100%;height: 90rpx;"></view>
		<view class="content">
			<view class="item" v-for="item in arrList" :key="item.id">
				<view class="title">
					<text class="bc-line-2">{{item.name}}</text>
				</view>
				<view class="info">
					<view class="info_content">
						<view class="info_item">
							<view>手机号码：</view>
							<view>{{item.phone}}</view>
						</view>
						<view class="info_item">
							<view>派机状态：</view>
							<view>{{item.machine_status_info}}</view>
						</view>
						<view class="info_item">
							<view>注册状态：</view>
							<view>{{item.registration_status_info}}</view>
						</view>
						<view class="info_item">
							<view>地址信息：</view>
							<view>{{item.province + item.city + item.district + item.address}}</view>
						</view>
					</view>
				</view>
			</view>
			<bc-loadmore bgColor="#f3f4f6" :status="loadStatus"></bc-loadmore>
		</view>
		<view class="btn">
			<view class="" @click="handleGo">
				新增
			</view>
			<view class="" style="width: 100%;background-color: #fff;" :style="{height:safeAreaBottom + 'rpx'}"></view>
		</view>
	</view>
</template>

<script>
	import {
		merchantPromotionTransferListView
	} from '@/api/user.js'

	export default {
		data() {
			return {
				statusBarHeight: 0,
				loadStatus: 'loading',
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					key_word: "",
					employee_id: "",
					user_id: "",
					registration_status: 0, //  0全部 1已注册 -1未注册
					coupon_status: 0, //  0全部 1已发券 -1未发券
					promotioncoupon_status: 0, //  0全部 1已发券 -1未发券
					machine_status: 0 // 1已派机 -1未派机
				},
				arrList: []
			}
		},
		onLoad(){
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.params.user_id = uni.getStorageSync('userInfo').user_id
			this.getList()
		},
		onReachBottom(){
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getList()
			}, 100);
		},
		methods: {
			sendRepost(){
				this.handleSearch()
			},
			handleGo(){
				uni.navigateTo({
					url: "/pages/my/promotion/repost"
				})
			},
			handleSearch(){
				this.arrList = []
				this.params.page = 1
				this.getList()
			},
			getList(){
				this.loadStatus = 'loading'
				merchantPromotionTransferListView(this.params).then((res) => {
					if (this.params.page == 1) {
						this.arrList = res.list
					} else {
						this.arrList = [...this.arrList, ...res.list]
					}
					if (this.arrList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.arrList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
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
		background-color: #f3f4f6;
	}
</style>
<style lang="scss" scoped>
	.box {
		.search {
			position: fixed;
			top: 0;
			left: 0;
			padding: 0rpx 20rpx;
			display: flex;
			align-items: center;
			width: 100%;
			height: 90rpx;
			background-color: #fff;
			z-index: 999;

			.item {
				flex: 1;
			}
		}

		.content {
			padding: 0rpx 20rpx;
			padding-bottom: 150rpx;

			.item {
				margin-top: 15rpx;
				padding: 20rpx;
				color: #333;
				background-color: #fff;
				border-radius: 20rpx;

				.title {
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 15rpx;
					font-size: 28rpx;
					padding-bottom: 10rpx;
					border-bottom: 1rpx solid #f8f8f8;

					text {
						flex: 1;
					}
				}

				.info {
					padding: 0rpx 10rpx;
					display: flex;

					width: 100%;
					font-size: 24rpx;
					color: #92959b;

					.info_content {
						flex: 1;

						.info_item {
							margin-bottom: 5rpx;
							display: flex;
							width: 100%;

							view:nth-child(1) {}

							view:nth-child(2) {
								flex: 1;
								color: #333;
							}
						}
					}
				}

				.btns {
					display: flex;
					align-items: center;
					justify-content: flex-end;
					width: 100%;

					view {
						margin-left: 20rpx;
						padding: 10rpx 25rpx;
						font-size: 26rpx;
						color: #fff;
						border-radius: 5rpx;
						background-color: #00a0ac;
					}
				}
			}
		}

		.btn {
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			// height: 120rpx;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;

			view {
				margin: 0 auto;
				margin-top: 20rpx;
				width: 90%;
				height: 80rpx;
				line-height: 80rpx;
				text-align: center;
				background-color: #6cd12d;
				color: #fff;
				font-size: 26rpx;
			}
		}
	}
</style>