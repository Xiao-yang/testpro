<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="套餐列表" :text="ckName ? ('(' + ckName + ')') : ''" rightBtn="选择仓库" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search v-model="params.keyword" @change="handleChange" @custom="handleSearch" @search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(90rpx)`}">
			<view class="item" v-for="item in PackageList" :key="item.package_id">
				<view class="lose" v-if="item.expired">
					<view class="text" @click="handleClick(item.package_id)">
						套餐不可用
						<u-icon style="margin-left: 20rpx;" name="edit-pen" color="red" size="50rpx"></u-icon>
					</view>
				</view>
				<view class="info">
					<view class="name">
						<view>套餐名称：</view>
						<view>{{item.package_name}}</view>
					</view>
					<view class="phone bc-line-2">
						<view>套餐编码：</view>
						<view>{{item.package_code}}</view>
					</view>
					<view class="phone bc-line-2">
						<view>套餐数量：</view>
						<view style="color: #6cd12d;">{{item.package_count}}</view>
					</view>
					<view class="phone bc-line-2">
						<view>套餐总价：</view>
						<view style="color: #6cd12d;">{{item.total_price}}</view>
					</view>
					<!-- <view class="phone bc-line-2">
						<view>套餐备注：</view>
						<view style="color: #6cd12d;">{{item.note}}</view>
					</view> -->
				</view>
				<view class="icon" @click="handleClick(item.package_id)">
					修改
				</view>
			</view>
		</view>
		<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
		<!-- 新增按钮 -->
		<view class="btn">
			<view class="" @click="handleAdd">
				新增套餐
			</view>
		</view>
		<bc-picker :defaultIndex="defaultIndex" keyName="warehouse_name" @cancel="showpicker = false" @confirm="handleConfirm3"
			:show="showpicker" :columns="warehouseData" @close="showpicker = false"></bc-picker>
	</view>
</template>

<script defer>
	import {
		goodsPackageList
	} from '@/api/goods.js'
	import {
		warehouseList
	} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				statusBarHeight: 0,
				// 导航栏高度
				navBarHeight: 90,
				params: {
					keyword: "",
					desc: "123",
					order_by: "",
					page: 1,
					size: 20,
					company_id: uni.getStorageSync('userInfo').user_company_id,
					warehouse_id: '',
					status: 1,
				},
				PackageList:[],
				timer: null,
				defaultIndex: [0],
				showpicker: false,
				warehouseData: [],
				ckName: ''
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getWarehouseList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getGoodsPackageList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getGoodsPackageList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			sendSuccess(){
				this.params.page = 1
				this.PackageList = []
				this.getGoodsPackageList()
			},
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.params.page = 1
					this.getGoodsPackageList()
				},300)
			},
			handleSearch(){
				this.getGoodsPackageList()
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleGo() {
				this.showpicker = true
			},
			handleAdd(){
				uni.navigateTo({
					url: `/pages/package/addPackage?ckId=${this.params.warehouse_id}&ckName=${this.ckName}`
				})
			},
			handleConfirm3(e,index) {
				this.defaultIndex = [index]
				if(e.warehouse_name){
					if(e.warehouse_name.length > 5){
						this.ckName = e.warehouse_name.slice(0, 5) + '...'
					}else{
						this.ckName = e.warehouse_name
					}
				}
				this.params.warehouse_id = e.warehouse_id
				this.showpicker = false
				this.getGoodsPackageList()
			},
			handleClick(id){
				uni.navigateTo({
					url: `/pages/package/addPackage?ckId=${this.params.warehouse_id}&ckName=${this.ckName}&id=${id}`
				})
			},
			getGoodsPackageList() {
				this.loadStatus = 'loading'
				goodsPackageList(this.params).then(res => {
					if (this.params.page == 1) {
						this.PackageList = res.list
					} else {
						this.PackageList = [...this.PackageList, ...res.list]
					}
					if (this.PackageList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.PackageList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				})
			},
			load() {
				this.getGoodsPackageList()
			},
			getWarehouseList() {
				warehouseList().then(res => {
					this.warehouseData = res.list
					this.params.warehouse_id = res.list[0].warehouse_id
					if(res.list[0].warehouse_name){
						if(res.list[0].warehouse_name.length > 5){
							this.ckName = res.list[0].warehouse_name.slice(0, 5) + '...'
						}else{
							this.ckName = res.list[0].warehouse_name
						}
					}
					this.getGoodsPackageList()
				}).catch(err => {
					uni.$u.toast(err.msg);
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
			padding: 0rpx 20rpx;
			box-sizing: border-box;
            
			.item {
				position: relative;
				padding: 20rpx 10rpx;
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
						margin-bottom: 5rpx;
						display: flex;
						justify-content: space-between;
						view:nth-child(2){
							flex: 1;
						}
					}
				}

				.icon {
					width: 100rpx;
					font-size: 26rpx;
					display: flex;
					align-items: center;
					justify-content: flex-end;
				}
				.lose{
					display: flex;
				    align-items: center;
					justify-content: center;
					position: absolute;
					top: 0;
					left: 0;
					width: 100%;
					height: 100%;
					background: rgba(0,0,0,.2);
					color: red;
					font-size: 26rpx;
					z-index: 9;
					border-radius: 20rpx;
					.text{
						padding: 20rpx 40rpx;
						box-sizing: border-box;
						background-color: #fff;
						border-radius: 20rpx;
						display: flex;
						align-items: center;
						justify-content: center;
					}
				}
			}
		}
	
	    .btn{
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 120rpx;
			background-color: #fff;
			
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