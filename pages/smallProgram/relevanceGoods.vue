<template>
	<view class="box">
		<bc-title :title="title" rightBtn="关联商品" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="content">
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
		<view class="btns" v-if="selectId.length > 0">
			<view class="" @click="handleDel">
				取消关联已选商品
			</view>
		</view>
	</view>
</template>

<script>
	import {
		miniShopCategoryGoodsList,
		miniShopCategoryGoodsRelationDelete
	} from '@/api/smallProgram.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				navBarHeight: 90,
				params: {
                    category_id: "",					
					page: 1,
					size: 15,
					desc: "123",
					order_by: ""
				},
				relevanceList:[],
				ID: '',
				relevanceData: {
					goods_list: [],
					category_list: [],
					update_depend: "goods"
				},
				title: '关联商品列表',
				selectId: []
			}
		},
		onLoad(options) {
			this.params.category_id = options.id
			this.title = options.title
			if(this.title.length > 7){
				this.title = this.title.slice(0, 7) + '...'
			}
			this.ID = options.id
			this.relevanceData.category_list = [this.ID.toString()]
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
			sendValue(DATA){
				this.params.page = 1
				this.relevanceList = []
				this.getMiniShopCategoryGoodsListt()
			},
			goBack() {
				uni.navigateBack()
			},
			handleGo(){
				uni.navigateTo({
					url: "/pages/smallProgram/goodsList?id=" + this.ID
				})
			},
			checkboxChange(e){
				this.selectId = e.detail.value
			},
			handleDel() {
				this.relevanceData.goods_list = this.selectId
				uni.showModal({
					title: '提示',
					content: '确定要取消关联已选商品吗',
					success: (res) => {
						if (res.confirm) {
							miniShopCategoryGoodsRelationDelete(this.relevanceData).then(res => {
								this.selectId = []
								uni.$u.toast('消关成功!');
								this.params.page = 1
								this.relevanceList = []
								this.getMiniShopCategoryGoodsListt()
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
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
				}).catch(err => {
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
		.btns {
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
				background-color: #f56c6c;
				color: #fff;
				font-size: 26rpx;
			}
		}
	}
</style>