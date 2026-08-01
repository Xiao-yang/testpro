<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="经营范围" :showBack="true"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search shape="square" v-model="keyword" @change="handleChange" @custom="handleSearch"
				@search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(110rpx)`}">
			<view class="item1" v-for="(item, index) in bankList" :key="item.id" @click="handleClick(item)">
				<view class="phone">
					<view class="text">
						{{item.name}}
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		allinPayMccList
	} from "@/api/pay.js"
	export default {
		data() {
			return {
				statusBarHeight: 0,
				keyword: '',
				bankList: [
					{name: '零售店', code: '2222'},
					{name: '经销商', code: '1123'},
					{name: '工厂', code: '3344'},
					{name: '其他', code: '5566'}
				],
				Index: 0,
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
		},
		methods: {
			handleClick(item){
				if(item.name === '其他'){
					this.keyword = ''
					this.getBankList()
				}else{
					var pages = getCurrentPages();
					var prevPage = pages[pages.length - 2];
					prevPage.$vm.sendBusinessScope(item);
					uni.navigateBack()
				}
			},
			handleChange(e) {
				clearTimeout(this.timer)
				this.timer = setTimeout(() => {
					this.getBankList()
				}, 300)
			},
			handleSearch() {
				this.getBankList()
			},
			getBankList() {
				this.loadStatus = 'loading'
				allinPayMccList({keyword: this.keyword}).then(res => {
					if(res.length > 0){
						let newArr = [
							{name: '零售店', code: '2222'},
							{name: '经销商', code: '1123'},
							{name: '工厂', code: '3344'},
						]
						this.bankList = res.map(item => {
                            const [code, name] = Object.entries(item)[0]; // 获取对象的键值对
                            return { code: code, name }; // 返回新的对象
                        });
						
						this.bankList = [...newArr, ...this.bankList]
					}else{
						this.bankList = [
							{name: '零售店', code: '2222'},
							{name: '经销商', code: '1123'},
							{name: '工厂', code: '3344'},
							{name: '其他', code: '4555'},
						]
					}
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			load() {
				this.getBankList()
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