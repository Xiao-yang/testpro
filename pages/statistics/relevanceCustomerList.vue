<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="产品销售关联客户列表" :showBack="true"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<!-- <u-search shape="square" v-model="params.keyword" @change="handleChange" @custom="handleSearch" @search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search> -->
		    <view class="goods_name">
		    	 <view class="">商品:</view>
				 <view class="text bc-line-2">{{goodsData.goods_name}}</view>
		    </view>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(110rpx)`}">
			<view class="item" v-for="(item, index) in statisticsGoodsRelationVustomerList" :key="item.customer_id" @click="handleGo(item.customer_id)">
				<view class="title">
					<text class="bc-line-2">{{item.name}}</text>
				</view>
				<view class="info">
					<view class="info_item">
						<view>客户电话：</view>
						<view>{{item.phone}}</view>
					</view>
					<view class="info_item">
						<view>证件号码：</view>
						<view>{{item.id_card_no}}</view>
					</view>
					<view class="info_item">
						<view>客户类型：</view>
						<view>{{item.category_info}}</view>
					</view>
					<view class="info_item">
						<view>客户积分：</view>
						<view>{{item.credit}} 分</view>
					</view>
				</view>
			</view>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus" @load="load"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import {
		statisticsGoodsRelationVustomerList
	} from '@/api/user.js'
	export default {
		data() {
			return {
				showPop: false,
				loadStatus: 'loading',
				statusBarHeight: 0,
				params: {
					keyword: "",
					desc: "",
					order_by: "",
					page: 1,
					size: 15,
					goods_id: ""
				},
				statisticsGoodsRelationVustomerList:[],
				timer: null,
				goodsData: {}
			};
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.goodsData = JSON.parse(decodeURIComponent(options.data.replace(/%/g, '%25')))
			this.params.goods_id = this.goodsData.goods_id
			this.getStatisticsGoodsRelationVustomerList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getStatisticsGoodsRelationVustomerList()
			}, 100);
		},
		methods: {
			handleGo(id) {
				let obj = {
					goods_name: this.goodsData.goods_name,
					ID: id,
					end_date: '',
					start_date: ''
				}
				let url = uni.$u.queryParams(obj)
				uni.navigateTo({
					url: `/pages/order/salesRecord?${url}`
				})
			},
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.params.page = 1
					this.getStatisticsGoodsRelationVustomerList()
				},300)
			},
			handleSearch(){
				this.getStatisticsGoodsRelationVustomerList()
			},
			getStatisticsGoodsRelationVustomerList() {
				this.loadStatus = 'loading'
				statisticsGoodsRelationVustomerList(this.params).then(res => {
					if (this.params.page == 1) {
						this.statisticsGoodsRelationVustomerList = res.list
					} else {
						this.statisticsGoodsRelationVustomerList = [...this.statisticsGoodsRelationVustomerList, ...res.list]
					}
					if (this.statisticsGoodsRelationVustomerList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.statisticsGoodsRelationVustomerList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getStatisticsGoodsRelationVustomerList()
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
		height: 100vh;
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
			.goods_name{
				display: flex;
				width: 100%;
				font-size: 24rpx;
				.text{
					margin-left: 10rpx;
					flex: 1;
				}
			}
        }
		.content {
			padding: 20rpx;
			width: 100%;
			.item {
				margin-bottom: 20rpx;
				padding: 20rpx 25rpx;
				width: 100%;
				color: #333;
				background-color: #fff;
				border-radius: 20rpx;
				// border: 1rpx solid #a8a7a8;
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
					view{
						margin-left: 50rpx;
						display: flex;
						align-items: center;
						font-size: 25rpx;
						color: #92959b;
						/deep/ .u-icon{
							margin-top: 8rpx;
							margin-left: 5rpx;
						}
					}
				}
			
				.info {
					padding: 0rpx 10rpx;
					width: 100%;
					font-size: 24rpx;
					color: #92959b;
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
			}
		}
		.btns {
			display: flex;
			align-items: center;
			justify-content: center;
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 120rpx;
			
			view:nth-child(1) {
				padding-left: 30rpx;
				width: 70%;
				height: 90rpx;
				line-height: 90rpx;
				background-color: #000;
				color: #fff;
				font-size: 26rpx;
				border-radius: 45rpx 0rpx 0rpx 45rpx;
			}
		
			view:nth-child(2) {
				width: 25%;
				height: 90rpx;
				line-height: 90rpx;
				text-align: center;
				background-color: #eead1a;
				color: #fff;
				font-size: 26rpx;
				border-radius: 0rpx 45rpx 45rpx 0rpx;
			}
		}
	    .pop_btn {
	    	display: flex;
	    	align-items: center;
	    	justify-content: space-around;
	    	padding: 10rpx 30rpx 30rpx;
	    	box-sizing: border-box;
	    	width: 100%;
	    
	    	// height: 200rpx;
	    	.pop_btn_item {
	    		padding: 20rpx;
	    		box-sizing: border-box;
	    		display: flex;
	    		align-items: center;
	    		justify-content: center;
	    		flex-direction: column;
	    		font-size: 26rpx;
	    
	    		.img {
	    			width: 100rpx;
	    			height: 100rpx;
	    
	    			image {
	    				width: 100rpx;
	    				height: 100rpx;
	    			}
	    		}
	    	}
	    }
	}
</style>