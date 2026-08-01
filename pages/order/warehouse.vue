<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="仓库详情" rightBtn="添加仓库" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="content">
			<view class="item" @click="handleGoDetail(item)" v-for="item in warehouseData" :key="item.warehouse_id">
				<view class="img">
					<image v-if="item.warehouse_image" :src="item.warehouse_image" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
					<image v-else src="/static/images/status/noimg.png" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
				</view>
				<view class="info">
					<view class="name">
						{{item.warehouse_name}}
					</view>
					<view class="phone">
						{{item.warehouse_phone}}
					</view>
				</view>
				<view class="icon">
					修改
				</view>
			</view>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus" @load="load"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import { warehouseList } from '@/api/warehouse.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				// 导航栏高度
				navBarHeight: 90,
				params: {
					desc: "string",
					order_by: "string",
					page: 1,
					size: 15
				},
				warehouseData:[]
			};
		},
		onLoad() {
			this.getList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getList()
			}, 100);
		},
		methods: {
			sendUpdate(){
				this.params.page = 1
				this.warehouseData = []
				this.getList()
			},
			goBack(){
				uni.navigateBack({data: 1})
			},
			handleGo(){
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse")
			},
			handleGoDetail(item){
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse?Data=", encodeURIComponent(JSON.stringify(item)))
			},
			getList(){
				warehouseList(this.params).then(res=>{
					if (this.params.page == 1) {
						this.warehouseData = res.list
					} else {
						this.warehouseData = [...this.warehouseData, ...res.list]
					}
					if (this.warehouseData.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.warehouseData.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getList()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100vh;
		background-color: #f8f8f8;
		.content{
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
						border-radius: 50%;
					}
				}
			
				.info {
					margin-left: 20rpx;
					flex: 1;
			
					.name {
						margin-bottom: 10rpx;
						font-size: 26rpx;
						font-weight: bold;
					}
			
					.phone {
						font-size: 26rpx;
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