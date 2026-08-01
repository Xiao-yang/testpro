<template>
	<view class="box">
		<bc-title title="商品" rightBtn="选择商品" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="test" :style="{ 'top':( statusBarHeight + 44 ) + 'px' }">
			<view class="search">
				<view class="search_item">
					<u-search placeholder="请输入商品名称/条码" v-model="params.goods_keyword" height="60rpx" :clearabled="true"
						@blur="handleBlur" @search="handleSearch"></u-search>
				</view>
				<view class="search_qr" @click="handleQr">
					<u-icon name="scan" color="#d9857d" size="44rpx"></u-icon>
				</view>
				<view class="search_calss" @click="handleClickInput">
					仓库
				</view>
			</view>
			<view class="tab">
				<u-tabs :list="list1" @click="handleClickTab" lineHeight="4rpx" lineWidth="160rpx"></u-tabs>
			</view>
		</view>
		<view class="content" :style="{ 'paddingTop':(90) + 'px' }">
			<view class="item" v-for="(item,index) in goodsData" :key="item.goods_id">
				<view class="img">
					<!-- <bc-image width="120rpx" height="120rpx" :src="item.goods_image" mode=""></bc-image> -->
					<image v-if="item.goods_image" :src="item.goods_image" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
					<image v-else src="/static/images/status/noimg.png" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
				</view>
				<view class="info">
					<view class="name">
						商品名称：{{item.goods_name}}
					</view>
					<view class="">
						价格：{{item.goods_sale_price}}
					</view>
					<view class="">
						库存：{{item.goods_stock}}{{item.goods_spec}}
					</view>
				</view>
				<view class="">
					<u-checkbox-group @change="checkboxChange">
						<u-checkbox label="" :name="index"></u-checkbox>
					</u-checkbox-group>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
		</view>
		<Popover v-if="showPop" @close="handleClose" @handleGo="handleGoPage"></Popover>
		<u-picker cancelText="新增仓库" keyName="warehouse_name" @cancel="handleAddData" @confirm="handleConfirm1"
			:show="showpicker" :columns="[warehouseData]" :closeOnClickOverlay="true"
			@close="showpicker = false"></u-picker>
	</view>
</template>

<script defer>
	import {
		goodsList,
		searchGoods
	} from '@/api/goods.js'
	import {
		warehouseList
	} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				checkedData: [],
				loadStatus: 'loading',
				showpicker: false,
				statusBarHeight: 0,
				// 导航栏高度
				navBarHeight: 90,
				showPop: false,
				qrValue: '',
				code: '',
				params: {
					goods_keyword: "",
					desc: "123",
					order_by: "",
					page: 1,
					size: 15,
					warehouse_id: ""
				},
				searchParams: {
					goods_keyword: "",
					warehouse_id: ""
				},
				warehouseData: [],
				goodsData: [],
				list1: [{
					name: '时间从近到远',
				}, {
					name: '库存从多到少'
				}, {
					name: '价格从低到高'
				}],
				Index: 0
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
		},
		onShow() {
			if (!uni.getStorageSync('auth_token')) {
				uni.$u.toast('未登录，请前往登录');
				setTimeout(() => {
					uni.redirectTo({
						url: '/pages/login/phoneLogin'
					})
				}, 500)
			}
			uni.$on('scancodedate', (data) => {
				this.showPop = true
				this.code = data.code
			})
			this.getWarehouseList()
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
			this.showPop = false
			this.goodsData = []
			this.params.page = 1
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
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			this.params.goods_keyword = ''
			setTimeout(() => {
				this.getList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			checkboxChange(item){
				console.log(item);
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleClickTab(item){
				console.log(this.Index);
				if(item.index === 0){
					this.params.order_by = ''
					if(item.index === this.Index){
						console.log('点击自己');
						if(item.name === '时间从近到远'){
							this.params.desc = ''
							this.list1[0].name = '时间从远到近'
						}else{
							this.params.desc = '123'
							this.list1[0].name = '时间从近到远'
						}
					}else{
						console.log('切换过来');
						this.params.desc = '123'
						this.list1[0].name = '时间从近到远'
					}
				}else if(item.index === 1){
					this.params.order_by = 'goods_stock'
					if(item.index === this.Index){
						console.log('点击自己1');
						if(item.name === '库存从多到少'){
							this.params.desc = ''
							this.list1[1].name = '库存从少到多'
						}else{
							this.params.desc = '123'
							this.list1[1].name = '库存从多到少'
						}
					}else{
						console.log('切换过来1');
						this.params.desc = '123'
						this.list1[1].name = '库存从多到少'
					}
				}else if(item.index === 2){
					this.params.order_by = 'goods_sale_price'
					if(item.index === this.Index){
						console.log('点击自己2');
						if(item.name === '价格从低到高'){
							this.params.desc = '123'
							this.list1[2].name = '价格从高到低'
						}else{
							this.params.desc = ''
							this.list1[2].name = '价格从低到高'
						}
					}else{
						console.log('切换过来2');
						this.params.desc = ''
						this.list1[2].name = '价格从低到高'
					}
				}
				this.Index = item.index
				this.getList()
			},
			// handleClick(item) {
			// 	uni.navigateTo({
			// 		url: "/pages/goods/goodsInfo?id=" + item.goods_id
			// 	})
			// 	this.params.goods_keyword = ''
			// },
			handleGoPage(index) {
				this.showPop = false
				if (index === 1) {
					this.pageSkipCheck(7, false, "/pages/home/purchase?code=", this.code)
				} else if (index === 2) {
					this.pageSkipCheck(10, false, "/pages/home/sales?code=", this.code)
				} else if (index === 3) {
					this.pageSkipCheck(2, false, "/pages/home/inventory?code=", this.code)
				}
			},
			handleConfirm1(e) {
				this.params.warehouse_id = e.value[0].warehouse_id
				this.searchParams.warehouse_id = e.value[0].warehouse_id
				this.showpicker = false
				this.getList()
			},
			handleAddData() {
				this.showpicker = false
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse")
			},
			handleClose() {
				this.showPop = false
			},
			handleClickInput() {
				this.showpicker = true
			},
			click(item) {
				console.log('item', item);
			},
			handleGo() {
				uni.navigateTo({
					url: '/pages/goods/addGoods'
				})
			},
			handleQr() {
				uni.scanCode({
					success: (res) => {
						console.log('条码类型：' + res.scanType);
						console.log('条码内容：' + res.result);
						this.params.page == 1
						this.params.goods_keyword = res.result
						this.getList(1)
					},
					catch: (e) => {
						uni.$u.toast('暂无该商品信息');
					}
				});
			},
			handleSearch() {
				this.params.page == 1
				this.getList()
			},
			handleBlur() {
				this.params.page == 1
				this.getList()
			},
			getList(item) {
				this.loadStatus = 'loading';
				goodsList(this.params).then(res => {
					if (item) {
						if (res.list.length > 0) {
							uni.navigateTo({
								url: "/pages/goods/goodsInfo?id=" + res.list[0].goods_id
							})
							this.params.goods_keyword = ''
						} else {
							uni.$u.toast('暂无该商品信息');
						}
					} else {
						if (this.params.page == 1) {
							this.goodsData = res.list
						} else {
							this.goodsData = [...this.goodsData, ...res.list]
						}
						if (this.goodsData.length === 0) {
							this.loadStatus = 'empty';
						} else if (res.list.length < this.params.size) {
							this.loadStatus = 'nomore';
						} else if (res.count === this.goodsData.length) {
							this.loadStatus = 'nomore';
						} else {
							this.loadStatus = 'loadmore';
						}
						this.goodsData.forEach(item => item.checked = false)
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getList()
			},
			getWarehouseList() {
				warehouseList().then(res => {
					this.warehouseData = res.list
					this.params.warehouse_id = this.warehouseData[0].warehouse_id
					this.searchParams.warehouse_id = this.warehouseData[0].warehouse_id
					this.getList()
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		width: 100%;
		background-color: #f8f8f8;

		/deep/ .u-tabs__wrapper__nav__item {
			width: 33% !important;
			background-color: #fff;
		}
		
		/deep/ .u-tabs__wrapper__nav__item__text{
			font-size: 26rpx !important;
		}

		/deep/ .u-tabs {
			width: 100% !important;
		}

		.test {
			position: fixed;
			left: 0;
			width: 100%;
			z-index: 99999999;

			.tabs {
				padding: 0rpx 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				width: 100%;
				height: 88rpx;
				font-size: 26rpx;
				box-sizing: border-box;
				border-top: 1rpx solid #f8f8f8;
				border-bottom: 1rpx solid #f8f8f8;
				background-color: #fff;

			}

			.search {
				padding: 10rpx 30rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				height: 88rpx;
				color: #6cd12d;
				background-color: #fff;
				box-sizing: border-box;
				border-bottom: 1rpx solid #f8f8f8;

				.search_item {
					flex: 1;
				}

				.search_qr {
					margin: 0rpx 10rpx;
				}

				.search_calss {
					font-size: 26rpx;
				}
			}
			.tab{
				height: 88rpx;
			}
		}

		.content {
			padding: 0rpx 30rpx;
			padding-bottom: 100rpx;
			width: 100%;
			background-color: #fff;

			.item {
				padding: 20rpx 0rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;
				border-bottom: 1rpx solid #f8f8f8;

				.img {
					margin-right: 20rpx;
				}

				.info {
					font-size: 26rpx;
					flex: 1;
				}
			}
		}
	}

	.active {
		color: #6cd12d;
	}
</style>