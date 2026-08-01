<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="销售商品" :text="ckName ? ('(' + ckName + ')') : ''" :showBack="true"></bc-title>
		<view class="test" :style="{'top': `calc(${statusBarHeight}px + 44px)`}">
			<view class="search">
				<view class="search_item">
					<u-search @focus="isFocus = true" @blur="isFocus = false" placeholder="请输入商品名称/条码" v-model="params.goods_keyword" height="60rpx" :clearabled="true"
						@change="handleChange" @search="handleSearch" @custom="handleSearch"></u-search>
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
		<view class="content" :style="{ 'paddingTop':`calc(88rpx + 88rpx + 20rpx)` }">
			<view class="item" v-for="(item, index) in goodsData" :key="item.goods_id" @click="handleClick(item)">
				<view class="title">
					<text class="bc-line-2">{{item.goods_name}}</text>
				</view>
				<view class="info">
					<view class="img">
						<image v-if="item.goods_image" :src="item.goods_image" :lazy-load="true" mode="aspectFill"></image>
						<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
					</view>
					<view class="info_content">
						<view class="info_item" v-if="item.goods_brand">
							<view>商品品牌：</view>
							<view>{{item.goods_brand}}</view>
						</view>
						<view class="info_item" v-if="item.goods_unit">
							<view>商品单位：</view>
							<view>{{item.goods_unit ? (item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods_unit_scale + item.goods_spec)) : ''}}</view>
						</view>
						<view class="info_item">
							<view>价&emsp;&emsp;格：</view>
							<view>{{item.goods_sale_price}}元</view>
						</view>
						<view class="info_item">
							<view>库&emsp;&emsp;存：</view>
							<view style="display: flex;align-items: center;flex-wrap: wrap;">
								<text :style="{color: (item.goods_stock_warning && item.goods_stock_warning >= item.goods_stock) ? 'red' : ''}">
								    {{item.goods_stock}}{{item.goods_unit_name ? item.goods_unit_name.slice(item.goods_unit_name.indexOf('/')+1) : ''}}
								</text>
								<view style="margin-left: 15rpx;" v-if="item.goods_unit_scale !== 0 && item.goods_unit_scale !== null">
									({{parseInt(Number(item.goods_stock) / Number(item.goods_unit_scale)) ? parseInt(Number(item.goods_stock) / Number(item.goods_unit_scale)) : 0}}{{item.goods_unit_scale || item.goods_unit_scale == '0' ? '件' : ''}}{{(item.goods_stock % item.goods_unit_scale) ? (item.goods_stock % item.goods_unit_scale + (item.goods_unit_name ? item.goods_unit_name.slice(item.goods_unit_name.indexOf('/')+1) : '')) : ''}})
								</view>
								<text v-if="(item.goods_stock_warning && item.goods_stock_warning >= item.goods_stock)" style="color: red;font-size: 22rpx;margin-left: 20rpx;">(库存告急)</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
		</view>
		
		<bc-picker v-if="isShowPop" :defaultIndex="pickerIndex" cancelText="取消" keyName="warehouse_name"
			@cancel="showpicker = false" @confirm="handleConfirm1" :show="showpicker" :columns="warehouseData"
			@close="showpicker = false"></bc-picker>
	</view>
</template>

<script defer>
	import {
		goodsList
	} from '@/api/goods.js'
	import {
		warehouseList,
		warehouseSetCurrent,
		warehouseCurrent
	} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				isFocus: false,
				loadStatus: 'loading',
				showpicker: false,
				statusBarHeight: 0,
				// 导航栏高度
				navBarHeight: 90,
				qrValue: '',
				code: '',
				params: {
					goods_keyword: "",
					desc: "123",
					order_by: "id",
					page: 1,
					size: 15,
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
				Index: 0,
				pickerIndex: [0],
				isShowPop: false,
				timer: null,
				isChange: false,
				ckName: '',
				showScan: false,
				scanList: [],
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getWarehouseList()
		},
		onReady() {
			this.isShowPop = true
		},
		onShow() {
			uni.$on('scancodedate', (data) => {
				this.code = data.code
				this.params.page = 1
				this.params.goods_keyword = this.code
				this.getList(1)
			})
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
			this.showScan = false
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
			this.goodsData = []
			setTimeout(() => {
				this.getList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			handleClickTab(item) {
				if (item.index === 0) {
					this.params.order_by = 'id'
					if (item.index === this.Index) {
						if (item.name === '时间从近到远') {
							this.params.desc = ''
							this.list1[0].name = '时间从远到近'
						} else {
							this.params.desc = '123'
							this.list1[0].name = '时间从近到远'
						}
					} else {
						this.params.desc = '123'
						this.list1[0].name = '时间从近到远'
					}
				} else if (item.index === 1) {
					this.params.order_by = 'goods_stock'
					if (item.index === this.Index) {
						if (item.name === '库存从多到少') {
							this.params.desc = ''
							this.list1[1].name = '库存从少到多'
						} else {
							this.params.desc = '123'
							this.list1[1].name = '库存从多到少'
						}
					} else {
						this.params.desc = '123'
						this.list1[1].name = '库存从多到少'
					}
				} else if (item.index === 2) {
					this.params.order_by = 'goods_sale_price'
					if (item.index === this.Index) {
						if (item.name === '价格从低到高') {
							this.params.desc = '123'
							this.list1[2].name = '价格从高到低'
						} else {
							this.params.desc = ''
							this.list1[2].name = '价格从低到高'
						}
					} else {
						this.params.desc = ''
						this.list1[2].name = '价格从低到高'
					}
				}
				this.Index = item.index
				this.params.page = 1
				this.goodsData = []
				uni.pageScrollTo({
                    scrollTop: 0,//滚动到页面的目标位置
                    duration: 0
                });
				this.getList()
			},
			handleClick(item) {
				uni.navigateTo({
					url: "/pages/statistics/relevanceCustomerList?data=" + encodeURIComponent(JSON.stringify(item))
				})
			},
			handleConfirm1(e,index) {
				this.pickerIndex = [index]
				this.params.warehouse_id = e.warehouse_id
				if(e.warehouse_name){
					if(e.warehouse_name.length > 5){
						this.ckName = e.warehouse_name.slice(0, 5) + '...'
					}else{
						this.ckName = e.warehouse_name
					}
				}
				this.showpicker = false
				this.params.page = 1
				this.goodsData = []
				this.params.goods_keyword = ''
				this.getList()
			},
			handleClickInput() {
				this.showpicker = true
			},
			handleQr() {
				uni.scanCode({
					success: (res) => {
						this.code = res.result
						this.params.page = 1
						this.params.goods_keyword = res.result
						this.getList(1)
					},
					catch: (e) => {
						uni.$u.toast('暂无该商品信息');
					}
				});
			},
			handleChange(e){
				if(this.isChange){
					this.isChange = false
					return
				}
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.params.page = 1
					this.getList()
				},300)
			},
			handleSearch() {
				this.params.page = 1
				this.goodsData = []
				this.getList()
			},
			getList(item) {
				if(!item){
					this.loadStatus = 'loading';
				}
				goodsList(this.params).then(res => {
					if (item) {
						this.params.goods_keyword = ''
						if (res.list.length > 0) {
							uni.navigateTo({
								url: "/pages/statistics/relevanceCustomerList?data=" + encodeURIComponent(JSON.stringify(res.list[0]))
							})
						} else {
							uni.$u.toast('暂无信息');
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
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
					this.loadStatus = 'empty';
				})
			},
			load() {
				this.getList()
			},
			getWarehouseList() {
				warehouseList().then(res => {
					this.warehouseData = res.list
					if(this.warehouseData.length <= 0){
						uni.$u.toast('暂无仓库，请创建仓库');
						return
					}
					this.params.warehouse_id = this.warehouseData[0].warehouse_id
					this.getList()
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
		width: 100%;

		/deep/ .u-tabs__wrapper__nav__item {
			width: 40% !important;
			height: 88rpx !important;
			background-color: #fff;
		}

		/deep/ .u-tabs__wrapper__nav__item__text {
			font-size: 24rpx !important;
		}

		/deep/ .u-tabs {
			width: 100% !important;
		}

		.test {
			position: fixed;
			left: 0;
			width: 100%;
			z-index: 999;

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
                /deep/ .uicon-scan{
                	font-size: 36rpx !important;
                }
				.search_qr {
					margin: 0rpx 10rpx;
				}

				.search_calss {
					font-size: 26rpx;
				}
			}

			.tab {
				height: 88rpx;
			}
		}

		.content {
			padding: 0rpx 20rpx;
			padding-bottom: 100rpx;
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
		}
	}
</style>