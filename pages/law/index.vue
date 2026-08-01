<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="法律法规" :showBack="true"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search shape="square" v-model="params.keyword" @change="handleChange" @custom="handleSearch" @search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(90rpx)`}">
			<view class="item" v-for="item in lawList" :key="item.user_id" @click="handleGo(item)">
				<view class="title">
					<text class="bc-line-2">{{item.title}}</text>
				</view>
				<view class="info">
					<view class="logo" v-if="item.image">
						<image :src="item.image" :lazy-load="true" mode="aspectFill"></image>
					</view>
					<view class="info_text">
						<view class="info_item">
							<view>类&emsp;&emsp;型：</view>
							<view>{{item.type_name}}</view>
						</view>
						<view class="info_item">
							<view>发&ensp;布&ensp;人：</view>
							<view>{{item.org_name}}</view>
						</view>
						<view class="info_item">
							<view>简&emsp;&emsp;介：</view>
							<view class="bc-line-1">{{item.remark}}</view>
						</view>
						<view class="info_item">
							<view>发布时间：</view>
							<view>{{item.create_time}}</view>
						</view>
					</view>
				</view>
			</view>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus" @load="load"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import {
		ledgerLawInfoList,
	} from '@/api/ledger.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				statusBarHeight: 0,
				// 导航栏高度
				navBarHeight: 90,
				params: {
					keyword: "",
					page: 1,
					size: 20,
					desc: "111",
					order_by: "",
					company_id: '18'
				},
				lawList:[],
				timer: null,
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getLawList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getLawList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getLawList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			handleGo(item){
				uni.navigateTo({
					url: "/pages/law/lawDetail?data=" + encodeURIComponent(JSON.stringify(item))
				})
			},
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.params.page = 1
					this.getLawList()
				},300)
			},
			handleSearch(){
				this.getLawList()
			},
			getLawList() {
				this.loadStatus = 'loading'
				ledgerLawInfoList(this.params).then(res => {
					if (this.params.page == 1) {
						this.lawList = res.list
					} else {
						this.lawList = [...this.lawList, ...res.list]
					}
					if (this.lawList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.lawList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					this.loadStatus = 'empty';
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getLawList()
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
        	display: flex;
        	align-items: center;
        	justify-content: center;
        	position: fixed;
        	left: 0;
        	top: 0;
        	width: 100%;
        	height: 90rpx;
        	box-sizing: border-box;
        	background-color: #fff;
        	z-index: 99;
        }
		.content {
			padding: 0rpx 20rpx;
			width: 100%;
			background-color: #f8f8f8;
			.item {
				margin-top: 20rpx;
				padding: 20rpx 25rpx;
				width: 100%;
				color: #333;
				background-color: #fff;
				border-radius: 5rpx;
				.title{
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 15rpx;
					font-size: 28rpx;
					padding-bottom: 10rpx;
					border-bottom: 1rpx solid #f8f8f8;
					text{
						flex: 1;
					}
				}
			
				.info {
					padding: 0rpx 10rpx;
					display: flex;
					width: 100%;
					font-size: 24rpx;
					color: #92959b;
					.logo{
						margin-right: 20rpx;
						image{
							width: 120rpx;
							height: 120rpx;
							border-radius: 10rpx;
						}
					}
					
					.info_text{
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
					.btn{
						padding: 5rpx 17rpx;
						background-color: #f56c6c;
						border-radius: 5rpx;
						font-size: 24rpx;
						color: #fff;
						text-align: center;
					}
				}
				.btns{
					display: flex;
					justify-content: flex-end;
					font-size: 24rpx;
					view{
						margin-left: 15rpx;
						padding: 5rpx 17rpx;
						background-color: #f56c6c;
						border-radius: 5rpx;
						font-size: 24rpx;
						color: #fff;
						text-align: center;
					}
				}
			}
		}
	}
</style>