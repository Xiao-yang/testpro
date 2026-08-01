<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="开户支行" :showBack="true"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search shape="square" v-model="params.keyword" @change="handleChange" @custom="handleSearch"
				@search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(110rpx)`}">
			<view class="item1" v-for="(item, index) in bankList" :key="item.id" @click="handleClick(item)">
				<view class="phone">
					<view class="text">
						{{item.bank_name}}
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus"></bc-loadmore>
		</view>
	</view>
</template>

<script>
	import {
		allinPayBankCodeList
	} from "@/api/pay.js"
	export default {
		data() {
			return {
				statusBarHeight: 0,
				loadStatus: 'loading',
				params: {
					keyword: '',
					desc: "",
					order_by: "",
					page: 1,
					size: 20,
					status: 1
				},
				bankList: [],
				Index: 0,
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getBankList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getBankList()
			}, 100);
		},
		methods: {
			handleClick(item){
				var pages = getCurrentPages();
				var prevPage = pages[pages.length - 2]; //上一个页面
				prevPage.$vm.sendBankBranch(item); // sendValue是A页面自定义的方法
				uni.navigateBack()
			},
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.handleSearch()
				},300)
			},
			handleSearch(){
				this.params.page = 1
				this.bankList = []
				this.getBankList()
			},
			getBankList() {
				this.loadStatus = 'loading'
				allinPayBankCodeList(this.params).then(res => {
					if (this.params.page == 1) {
						this.bankList = res.list
					} else {
						this.bankList = [...this.bankList, ...res.list]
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
				}).catch(err => {
					this.$toast(err.msg)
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
<style lang="scss">
	.box {
		width: 100%;
		.select {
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
			padding: 20rpx;

			.item1 {
				margin-bottom: 20rpx;
				width: 100%;

				.name {
					padding: 10rpx 20rpx;
					background-color: rgba(0, 160, 172, .5);
					font-size: 26rpx;
					color: #fff;
					border-radius: 5rpx 5rpx 0rpx 0rpx;
				}

				.phone {
					padding: 20rpx 0rpx 20rpx 20rpx;
					display: flex;
					background-color: #fff;
					border-radius: 0rpx 0rpx 10rpx 10rpx;
					font-size: 24rpx;

					.text {
						flex: 1;
						font-size: 26rpx;
					}

					.btn {
						display: flex;

						view {
							padding: 0rpx 20rpx 0rpx 0rpx;
						}
						.check{
							image{
								width: 40rpx;
								height: 40rpx;
							}
						}
					}
				}
			}
		}
	    
		.btns {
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