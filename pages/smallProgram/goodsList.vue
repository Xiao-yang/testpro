<template>
	<view class="box">
		<bc-title title="商品列表" :showBtn="false" :showBack="true"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search v-model="params.keyword" @change="handleChange" @custom="handleSearch" @search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(110rpx)`}">
			<checkbox-group @change="checkboxChange">
		        <view class="item" v-for="item in relevanceList" :key="item.goods_id">
		        	<view class="title">
		        		<text class="bc-line-2">{{item.goods_name}}</text>
		        		<checkbox :name="item.goods_id" :value="item.goods_id.toString()"></checkbox >
		        	</view>
		        	<view class="info">
		        		<view class="img">
		        			<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" :lazy-load="true" mode="aspectFill"></image>
		        			<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
		        		</view>
		        		<view class="info_content">
		        			<view class="info_item">
		        				<view>价&emsp;&emsp;格：</view>
		        				<view>{{item.goods_web_price}}元</view>
		        			</view>
		        		</view>
		        	</view>
		        </view>
			</checkbox-group>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus"></bc-loadmore>
		</view>
		<view class="btnss" v-if="selectId.length > 0">
			<view class="" @click="handleCommit">
				关联已选商品
			</view>
		</view>
	</view>
</template>

<script>
	import {
		miniShopCategoryGoodsList,
		miniShopCategoryGoodsRelationCreate
	} from '@/api/smallProgram.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				statusBarHeight: 0,
				navBarHeight: 90,
				params: {
					keyword: "",
					category_id: "",
					page: 1,
					size: 15,
					desc: "123",
					order_by: ""
				},
				relevanceList: [],
				relevanceData: {
					goods_list: [],
					category_list: [],
					update_depend: "goods"
				},
				timer: null,
				isChange: false,
				selectId: []
			}
		},
		onLoad(options) {
			this.relevanceData.category_list.push(options.id)
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
		},
		onShow() {
			this.getMiniShopCategoryGoodsListt()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getMiniShopCategoryGoodsListt()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getMiniShopCategoryGoodsListt()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			handleChange(e){
				if(this.isChange){
					this.isChange = false
					return
				}
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.selectId = []
					this.params.page = 1
					this.relevanceList = []
					this.getMiniShopCategoryGoodsListt()
				},300)
			},
			handleSearch(){
				this.selectId = []
				this.params.page = 1
				this.relevanceList = []
				this.getMiniShopCategoryGoodsListt()
			},
			handleCommit() {
				this.relevanceData.goods_list = this.selectId
				miniShopCategoryGoodsRelationCreate(this.relevanceData).then(res => {
					uni.$u.toast('关联成功');
					
					var pages = getCurrentPages();
					var prevPage = pages[pages.length - 2]; //上一个页面
					prevPage.$vm.sendValue('123'); // sendValue是A页面自定义的方法
					setTimeout(()=>{
						uni.navigateBack()
					},500)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			checkboxChange(e) {
				this.selectId = e.detail.value
			},
			goBack() {
				uni.navigateBack()
			},
			getMiniShopCategoryGoodsListt() {
				this.loadStatus = 'loading';
				miniShopCategoryGoodsList(this.params).then(res => {
					if (this.params.page == 1) {
						this.relevanceList = res.list
					} else {
						this.relevanceList = [...this.relevanceList, ...res.list]
					}
					if (this.relevanceList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.relevanceList.length) {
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
<style>
	page{
		background-color: #f8f8f8;
	}
</style>
<style lang="scss" scoped>
	.box {
		height: 100%;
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
			padding: 20rpx;
			padding-bottom: 120rpx;
			width: 100%;
			
			.item {
				margin-bottom: 20rpx;
				padding: 15rpx 20rpx;
				width: 100%;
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
							border-radius: 10rpx;
						}
					}
					.info_content{
						margin-left: 20rpx;
						flex: 1;
						.info_item{
							margin-bottom: 2rpx;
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
			}
		}

		.btnss {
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
				background-color: #6cd12d;
				color: #fff;
				font-size: 26rpx;
			}
		}
	}
</style>