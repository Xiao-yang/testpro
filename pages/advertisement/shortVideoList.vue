<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="我的作品列表" rightBtn="添加作品" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search shape="square" v-model="params.key_word" @custom="handleSearch" @search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
			<u-tabs :list="list1" @click="handleClickTab"></u-tabs>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(170rpx)`}">
			<view class="item" v-for="item in videoList" :key="item.id" @click="handleGo(item.id)">
				<view class="img" v-if="item.short_type === 1">
					<image v-if="item.video_image" :src="handleImgUrl(item.video_image)" :lazy-load="true" mode="aspectFill"></image>
					<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
				</view>
				<view class="img" v-else>
					<image :src="handleImgUrl(item.img_list[0])" :lazy-load="true" mode="aspectFill"></image>
				</view>
				<view class="info">
					<view class="name bc-line-1">
						标题：{{item.title}}
					</view>
					<view class="phone bc-line-1">
						描述：{{item.video_note}}
					</view>
					<view class="phone bc-line-1">
						类型：{{item.short_type_info}}
					</view>
					<view class="phone bc-line-1">
						标签：{{item.classification_name}}
					</view>
					
					
				</view>
				<view class="icon" @click.stop="handleDel(item.id)">
					删除
				</view>
			</view>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import {
		shortVideoListView,
		shortVideoListDeleteBath
	} from '@/api/advertisement.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				statusBarHeight: 0,
				params: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					key_word: '',
					short_type: 0
				},
				videoList:[],
				list1: [{
					name: '全部',
				}, {
					name: '短视频'
				}, {
					name: '文章'
				}]
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getShortVideoList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getShortVideoList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getShortVideoList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			sendShortVideoValue(){
 				this.params.page = 1
 				this.videoList = []
 				this.getShortVideoList()
 			},
			handleClickTab(e){
				console.log(e);
				this.params.short_type = e.index
				this.handleSearch()
			},
			handleSearch(){
				this.params.page = 1
				this.videoList = []
				this.getShortVideoList()
			},
			handleGo(id) {
				uni.navigateTo({
					url: `/pages/advertisement/shortVideoEdit` + (id ? `?id=${id}` : '')
				})
			},
			handleDel(id){
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							shortVideoListDeleteBath({video_id_list: [id]}).then(res => {
								uni.$u.toast('删除成功!');
								this.handleSearch()
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			getShortVideoList() {
				this.loadStatus = 'loading'
				shortVideoListView(this.params).then(res => {
					if (this.params.page == 1) {
						this.videoList = res.list
					} else {
						this.videoList = [...this.videoList, ...res.list]
					}
					if (this.videoList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.videoList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100vh;
		background-color: #f8f8f8;
        .select{
        	padding: 0rpx 20rpx;
        	box-sizing: border-box;
        	// display: flex;
        	// align-items: center;
        	// justify-content: center;
        	position: fixed;
        	left: 0;
        	top: 0;
        	width: 100%;
        	height: 170rpx;
        	box-sizing: border-box;
        	background-color: #fff;
        	z-index: 99;
        }
		.content {
			padding: 0rpx 20rpx;
			width: 100%;
			.item {
				margin-top: 20rpx;
				padding: 20rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;
				color: #333;
				border-bottom: 1rpx solid #f8f8f8;
				background-color: #fff;

				.img {
					image {
						width: 120rpx;
						height: 120rpx;
						border-radius: 5rpx;
					}
				}

				.info {
					margin: 0rpx 20rpx;
					font-size: 22rpx;
					flex: 1;

					.name {
						font-weight: 500;
						color: #333;
					}

					.phone {
						color: #666;
					}
				}

				.icon {
					padding: 5rpx 20rpx ;
					width: 100rpx;
					text-align: center;
					font-size: 22rpx;
					background-color: red;
					color: #fff;
					border-radius: 15rpx;
				}
			}
		}
	}
</style>