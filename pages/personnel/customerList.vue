<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="客户列表" rightBtn="添加客户" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search v-model="params.keyword" @change="handleChange" @custom="handleSearch" @search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(90rpx)`}">
			<view class="item" v-for="item in customerList" :key="item.customer_id">
				<view class="img" @click="handleClick(1,item.customer_id)">
					<image v-if="item.image[0]" :src="item.image[0]" :lazy-load="true" mode="aspectFill"></image>
					<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
				</view>
				<view class="info" @click="handleClick(1,item.customer_id)">
					<view class="name">
						<view>客户名称：</view>
						<view>{{item.name}}</view>
					</view>
					<view class="phone bc-line-2">
						<view>客户电话：</view>
						<view>{{item.phone}}</view>
					</view>
					<view class="phone bc-line-2">
						<view>客户积分：</view>
						<view style="color: #6cd12d;">{{item.credit}}</view>
					</view>
				</view>
				<view class="icon" @click="handleClick(2,item.customer_id)">
					修改
				</view>
			</view>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus" @load="load"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import {
		getCustomer
	} from '@/api/user.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				statusBarHeight: 0,
				// 导航栏高度
				navBarHeight: 90,
				params: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					desc: "123",
					order_by: "id",
					page: 1,
					size: 15
				},
				customerList:[],
				timer: null
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getCustomerList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getCustomerList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getCustomerList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			sendValue(){
				this.params.page = 1
				this.customerList = []
				this.getCustomerList()
			},
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.params.page = 1
					this.getCustomerList()
				},300)
			},
			handleSearch(){
				this.getCustomerList()
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleGo() {
				this.pageSkipCheck(3, false, "/pages/personnel/addCustomer")
			},
			handleClick(index, id){
				if(index === 1){
					uni.navigateTo({
						url: "/pages/personnel/customerCreditList?id=" + id
					})
				}else{
					this.pageSkipCheck(3, false, "/pages/personnel/addCustomer?id=", id)
				}
			},
			getCustomerList() {
				this.loadStatus = 'loading'
				getCustomer(this.params).then(res => {
					if (this.params.page == 1) {
						this.customerList = res.list
					} else {
						this.customerList = [...this.customerList, ...res.list]
					}
					if (this.customerList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.customerList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				})
			},
			load() {
				this.getCustomerList()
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
			width: 100%;
			background-color: #fff;
            
			.item {
				padding: 20rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;
				color: #333;
				border-bottom: 1rpx solid #f8f8f8;

				.img {
					image {
						width: 120rpx;
						height: 120rpx;
						border-radius: 5rpx;
					}
				}

				.info {
					margin-left: 20rpx;
					font-size: 26rpx;
					flex: 1;

					.name {
						margin-bottom: 10rpx;
						display: flex;
						justify-content: space-between;
						view:nth-child(2){
							flex: 1;
						}
					}
					.phone {
						display: flex;
						justify-content: space-between;
						view:nth-child(2){
							flex: 1;
						}
					}
				}

				.icon {
					width: 100rpx;
					text-align: right;
					font-size: 26rpx;
				}
			}
		}
	}
</style>