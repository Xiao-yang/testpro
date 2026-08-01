<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="反馈列表" :showBack="true"></bc-title>
		<view class="content">
			<scroll-view scroll-y="true"
				:style="{ 'height': `calc(100vh - ${statusBarHeight + 44}px - 120rpx)`}"
				@scrolltolower="handleLoad">
				<view class="item" v-for="item in orderList" :key="item.order_id" @click="handleDetail(item)">
					<view class="tip" v-if="item.read_status == 0"></view>
					<view class="name">
						反馈类型：{{item.feedBackType_info}}
					</view>
					<view class="name">
						反馈标题：{{item.title}}
					</view>
					<view class="name">
						反馈内容：{{item.content}}
					</view>
					<view class="btn">
						<view style="background-color: #5ac725;" @click.stop="handleEdit(item)">
							打印
						</view>
					</view>
				</view>
				<bc-loadmore :status="loadStatus"></bc-loadmore>
			</scroll-view>
		</view>
		<view class="btn">
			<view class="" @click="handleGo">
				新增反馈
			</view>
		</view>
	</view>
</template>

<script defer>
	import {
		ledgerFeedBackList
	} from '@/api/ledger.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				isSearch: false,
				loadStatus: 'loading',
				tabIndex: 0,
				tabList: [
					{name: '咨询', id: 2},
					{name: '求助', id: 3},
					{name: '其他', id: 4}
				],
				timeIndex: 0,
				showTime: false,
				showTime1: false,
				showTime2: false,
				value1: Date.now() - 86400000,
				value2: '',
				minDate1: 1587524800000,
				minDate2: Date.now(),
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					company_id: ''
				},
				orderList: [],
				total: '',
				time1: '',
				time2: '',
			};
		},
		onShow() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.params.company_id = uni.getStorageSync('userInfo').user_company_id
			this.getOrderList()
		},
		methods: {
			sendSuggest(){
				this.params.page = 1
				this.orderList = []
				this.getOrderList()
			},
			handleGo(){
				uni.navigateTo({
					url: "/pages/ledger/suggest/addSuggest"
				})
			},
			handleDetail(item){
				uni.navigateTo({
					url: "/pages/ledger/suggest/detail?id=" + item.id
				})
			},
			getOrderList() {
				this.loadStatus = 'loading'
				ledgerFeedBackList(this.params).then(res => {
					if (this.params.page == 1) {
						this.orderList = res.list
					} else {
						this.orderList = [...this.orderList, ...res.list]
					}
					if (this.orderList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.orderList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleLoad() {
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				this.params.page += 1
				setTimeout(() => {
					this.getOrderList()
				}, 100);
			}
		}
	}
</script>

<style>
	page {
		background-color: #f8f8f8;
	}
</style>
<style lang="scss" scoped>
	.box {
		.top {
			padding: 10rpx 20rpx;
			font-size: 24rpx;
			background-color: #fff;
			border-bottom: 1rpx solid #f8f8f8;
		}

		.content {
			padding: 0rpx 20rpx;

			.item {
				position: relative;
				margin-top: 15rpx;
				padding: 20rpx 25rpx;
				background-color: #FFFFFF;
				
				.tip{
					position: absolute;
					top: 10rpx;
					right: 10rpx;
					width: 20rpx;
					height: 20rpx;
					background-color: red;
					border-radius: 50%;
				}

				.num {
					font-size: 25rpx;
					display: flex;
					justify-content: space-between;

					.list_type {
						color: $theme-color;
						font-size: 22rpx;
					}
				}

				.name,
				.count,
				.money,
				.time {
					font-size: 24rpx;
					color: #515256;
				}

				.btn {
					margin-top: 20rpx;
					display: flex;
					align-items: center;
					justify-content: flex-end;
					width: 100%;

					view {
						margin-left: 20rpx;
						padding: 5rpx 30rpx;
						font-size: 24rpx;
						color: #484848;
						border-radius: 5rpx;
						background-color: #2e97de;
						color: #fff;
					}
				}
			}
		}
		.btn{
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 120rpx;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;
			
			view{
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