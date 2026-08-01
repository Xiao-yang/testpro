<template>
	<view class="box">
		<bc-title title="关联商品列表" :showBack="true" :rightBtn="!isAll ? '全选' : '全不选'" @rightClick="handleAllCheck"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search v-model="params.keyword" @change="handleChange" @custom="handleSearch" @search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(110rpx)`}">
		    <view class="item" v-for="(item, index) in relevanceList" :key="item.id">
				<view class="title">
					<text class="bc-line-2">{{item.goods_name}}</text>
					<checkbox-group @change="checkboxChange($event ,item.goods_id, index)">
						<checkbox :name="item.goods_id" :checked="item.show_in_shop === 1 ? true : false"></checkbox >
					</checkbox-group>
				</view>
				<view class="info">
					<view class="img">
						<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" :lazy-load="true" mode="aspectFill"></image>
						<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
					</view>
					<view class="info_content">
						<view class="info_item" v-if="item.goods_brand">
							<view>商品品牌：</view>
							<view>{{item.goods_brand}}</view>
						</view>
						<view class="info_item">
							<view>价&emsp;&emsp;格：</view>
							<view>{{item.goods_web_price}}元</view>
						</view>
					</view>
				</view>
		    </view>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus" @load="load"></bc-loadmore>
		</view>
	</view>
</template>

<script>
	import {
		miniShopAllGoodsList,
		miniShopAllGoodsUpdate
	} from '@/api/smallProgram.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				statusBarHeight: 0,
				navBarHeight: 90,
				params: {
                    keyword: "",
                    show_in_shop: 0,
                    desc: "123",
                    order_by: "",
                    page: 1,
                    size: 20
				},
				relevanceList:[],
				ID: '',
				relevanceData: {
					goods_list: [],
					category_list: [],
					update_depend: "goods"
				},
				timer: null,
				isAll: false
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getMiniShopAllGoodsList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getMiniShopAllGoodsList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getMiniShopAllGoodsList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			sendValue(DATA){
				this.params.page = 1
				this.getMiniShopAllGoodsList()
			},
			goBack() {
				uni.navigateBack()
			},
			handleGo(){
				uni.navigateTo({
					url: "/pages/smallProgram/goodsList?id=" + this.ID
				})
			},
			handleDel(id) {
				this.relevanceData.goods_list = [id.toString()]
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							miniShopCategoryGoodsRelationDelete(this.relevanceData).then(res => {
								uni.$u.toast('删除成功!');
								this.params.page = 1
								this.getMiniShopAllGoodsList()
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.params.page = 1
					this.getMiniShopAllGoodsList()
				},300)
			},
			handleSearch(){
				this.params.page = 1
				this.relevanceList = []
				this.getMiniShopAllGoodsList()
			},
			checkboxChange(item, id, index){
				if(item.detail.value.length > 0){ //选中
					miniShopAllGoodsUpdate({show_in_shop_list: [`${id}`], not_show_in_shop_list: []}).then(res => {
						this.relevanceList[index].show_in_shop = 1
						uni.$u.toast('操作成功');
						this.isAll = this.relevanceList.every(item => item.show_in_shop === 1)
				    }).catch(err => {
					    uni.$u.toast(err.msg);
				    })
				}else{ //取消选中
					miniShopAllGoodsUpdate({show_in_shop_list: [], not_show_in_shop_list: [`${id}`]}).then(res => {
						this.relevanceList[index].show_in_shop = 0
						uni.$u.toast('操作成功');
						this.isAll = this.relevanceList.every(item => item.show_in_shop === 1)
					}).catch(err => {
					    uni.$u.toast(err.msg);
					})
				}
			},
			handleAllCheck(){
				let newArr = this.relevanceList.map(item => item.goods_id)
				uni.showLoading({
					title: '操作中',
					mask: true
				});
				if(this.isAll){
					miniShopAllGoodsUpdate({show_in_shop_list: [], not_show_in_shop_list: newArr}).then(res => {
						uni.$u.toast('操作成功');
						this.handleSearch()
					}).catch(err => {
					    uni.$u.toast(err.msg);
					}).finally(() =>{
						uni.hideLoading()
					})
				}else{
					miniShopAllGoodsUpdate({show_in_shop_list: newArr, not_show_in_shop_list: []}).then(res => {
						uni.$u.toast('操作成功');
						this.handleSearch()
					}).catch(err => {
					    uni.$u.toast(err.msg);
					}).finally(() =>{
						uni.hideLoading()
					})
				}
			},
			getMiniShopAllGoodsList() {
				this.loadStatus = 'loading';
				miniShopAllGoodsList(this.params).then(res => {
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
					
					this.isAll = this.relevanceList.every(item => item.show_in_shop === 1)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getMiniShopAllGoodsList()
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
			padding: 0rpx 20rpx;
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
	}
</style>