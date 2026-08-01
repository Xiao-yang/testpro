<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class='box'>
		<bc-title title="公司通知" :showBack="true" rightBtn="全部已读"
			@rightClick="handleRead"></bc-title>
		<view class="content">
			<view class="item" v-for="item in notifyList" :key="item.id">
				<view class="top">
					<view class="title bc-line-1">
						{{item.title}}
					</view>
					<view class="time">
						<text>{{item.u_time}}</text>
						<view style="width: 20rpx;height: 20rpx;background-color: red;border-radius: 50%;" v-if="item.message_status !== 2"></view>
						<!-- <u-icon name="bell-fill" color="red" size="40rpx"></u-icon> -->
					</view>
				</view>
				<view class="bottom" @click="handleGo(item.id)">
					<view class="text bc-line-1">
						<view class="bc-line-2" v-html="item.content"></view>
					</view>
				</view>
				<view class="file" v-if="item.file_list.length > 0">
					<text>有附件，点击查看</text>
				</view>
			</view>
			<bc-loadmore :status="loadStatus"></bc-loadmore>
		</view>
	</view>
</template>

<script>
	import { EventBus } from '@/util/eventBus.js';
	import {
		merchantMyNotifyMessageList,
		merchantMyNotifyMessageDelete,
		merchantMyNotifyMessageRead
	} from '@/api/warehouse.js'

	export default {
		data() {
			return {
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					keyword: "",
					read_status: 0,
					notify_type: 0,
					sender: ""
				},
				notifyList: [],
				loadStatus: 'loading'
			};
		},
		onShow() {
			this.notifyList = []
			this.params.page = 1
			this.getCompanyNewInfo()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getCompanyNewInfo()
			}, 100);
		},
		methods: {
			handleRead(){
				uni.showModal({
					title: '提示',
					content: '是否全部已读消息',
					success: (res) => {
						if (res.confirm) {
							merchantMyNotifyMessageRead().then((res) => {
								uni.$u.toast("操作成功");
								this.notifyList = []
								this.params.page = 1
								this.getCompanyNewInfo()
								EventBus.$emit('notifyUpdate');
				            }).catch(err => {
				            	uni.$u.toast(err.msg);
				            })
						}
					}
				});
			},
			handleGo(id) {
				uni.navigateTo({
					url: "/pages/warehouse/notify/detail?id=" + id
				})
			},
			handleDel(id) {
				uni.showModal({
					title: '提示',
					content: '是否删除该通知',
					success: (res) => {
						if (res.confirm) {
							merchantMyNotifyMessageDelete({
								notify_id: id
							}).then((res) => {
								uni.$u.toast("删除成功");
								this.notifyList = []
								this.params.page = 1
								this.getCompanyNewInfo()
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			getCompanyNewInfo() {
				this.loadStatus = 'loading'
				merchantMyNotifyMessageList(this.params).then((res) => {
					if (this.params.page == 1) {
						this.notifyList = res.list
					} else {
						this.notifyList = [...this.notifyList, ...res.list]
					}
					if (this.notifyList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.list.count === this.notifyList.length) {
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
<style lang='scss' scoped>
	.box {
		.content {
			padding: 20rpx;

			.item {
				margin-bottom: 20rpx;
				padding: 20rpx;
				background-color: #fff;
				border-radius: 5rpx;

				.top {
					padding-bottom: 10rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					border-bottom: 1rpx solid #f4f4f4;

					.title {
						margin-right: 20rpx;
						font-size: 26rpx;
						flex: 1;
					}

					.time {
						display: flex;
						align-items: center;
						justify-content: center;
						font-size: 22rpx;

						text {
							margin-right: 5rpx;
						}
					}
				}

				.bottom {
					padding: 10rpx 0rpx 0rpx;
					font-size: 25rpx;

					.text {
						height: 120rpx;
						overflow-y: scroll;
					}
				}
				
				.file{
					text{
						margin-left: 5rpx;
						color: #2970ff;
						font-size: 22rpx;
					}
				}
			}
		}
	}
</style>