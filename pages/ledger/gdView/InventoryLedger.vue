<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" v-if="showGoods">
		<bc-title title="库存台账" :text="ckName ? ('(' + ckName + ')') : ''" :showBack="true" rightBtn="添加商品" @rightClick="handleGo"></bc-title>
		<view class="test">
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
		<view class="content" :style="{ 'paddingTop':`calc(88rpx + 108rpx)` }">
			<view class="item" v-for="item in goodsData" :key="item.goods_id" @click="handleClick(item)">
				<view class="title" :style="{backgroundColor: item.pesticide_cert_info && item.pesticide_cert_info.limit_status ? 'rgba(255, 0, 0, .3)' : '#fff'}">
					<view class="" v-if="item.pesticide_cert_info && item.pesticide_cert_info.limit_status">
						限制使用
					</view>
					<view class="" v-if="item.pesticide_cert_info && item.pesticide_cert_info.ban_status">
						禁止使用
					</view>
					<text class="bc-line-2" style="flex: 1;">{{item.goods_name}}</text>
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
						<view class="info_item" style="color: red;font-size: 28rpx;" v-if="item.goods_stock <= 0">
							<view>! 库存告急 请及时录入进货单</view>
						</view>
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
		</view>
		
		<!-- 提示轮盘 -->
		<bc-wheelDisc 
		    :ckId="params.warehouse_id" 
			:isTip="isTip" 
			@clickTip="handleClickTip" 
			@closeTip="handleCloseTip" 
			@searchTip="handleSearchTip"
		></bc-wheelDisc>
		
		<bc-picker v-if="isShowPop" :defaultIndex="pickerIndex" cancelText="新增仓库" keyName="warehouse_name"
			@cancel="handleAddData" @confirm="handleConfirm1" :show="showpicker" :columns="warehouseData"
			@close="showpicker = false"></bc-picker>
		
		<bc-popup :show="showScan" mode="bottom" :round="10"  @close="showScan = false">
			<view class="lately_title">选择商品</view>
			<scroll-view class="lately" :scroll-y="true">
			    <view class="item" v-for="item in scanList" :key="item.goods_id" @click="handleScanCommit(item)">
			    	<view class="img">
			    		<image :lazy-load="true" v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" mode="aspectFill"></image>
						<image :lazy-load="true" v-else src="/static/images/status/noimg.png" mode="aspectFill"></image>
			    	</view>
					<view class="info">
						<view class="info_item">
							<view class="view1">商品品牌:</view>
							<view class="view2">{{item.goods_brand}}</view>
						</view>
						<view class="info_item">
							<view class="view1">商品名称:</view>
							<view class="view2">{{item.goods_name}}</view>
						</view>
						<view class="info_item">
							<view class="view1">商品单位:</view>
							<view class="view2 bc-line-2">{{item.goods_unit ? (item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods_unit_scale + item.goods_spec)) : ''}}</view>
						</view>
						<view class="info_item">
							<view class="view1">价格:</view>
							<view class="view2">{{item.goods_sale_price}}</view>
						</view>
						<view class="info_item">
							<view class="view1">库存:</view>
							<view class="view2">{{item.goods_stock}}</view>
						</view>
					</view>
			    </view>
			</scroll-view>
		</bc-popup>
	</view>
	<view class="box" v-else>
		<bc-title title="商品" rightBtn="" :showBtn="false" @rightClick="handleSelect" :showBack="false"></bc-title>
		<view class="isEmployee">
			<view class="item">
				<image src="/static/images/status/list-null.png" mode=""></image>
				<text>抱歉，暂无权限查看</text>
			</view>
		</view>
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
				isTip: false,
				timer: null,
				isChange: false,
				ckName: '',
				showScan: false,
				scanList: [],
				showGoods: true
			};
		},
		onLoad() {
			this.getWarehouseList()
		},
		onReady() {
			this.isShowPop = true
		},
		onShow() {
			if(uni.getStorageSync('PermissionModuleList')){
				let data = uni.getStorageSync('PermissionModuleList').find(item => Number(item.id) === 1)
				if(data.allow){
					this.showGoods = true
				}else{
					this.showGoods = false
				}
			}else{
				this.showGoods = true
			}
			uni.$on('scancodedate', (data) => {
				this.code = data.code
				// 查看订单详情
				if (/^[a-zA-Z]*$/.test(this.code[0]) && this.code.trim().length === 20) {
					uni.showLoading({
						title: '加载中'
					});
					uni.$off('scancodedate')
					uni.navigateTo({
						url: `/pages/order/orderDetail?order_code=${this.code}`
					})
				} else {
					this.params.page = 1
					this.params.goods_keyword = this.code
					this.getList(1)
				}
			})
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
			this.isTip = false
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
			handleScanCommit(item){
				this.showScan = false
				uni.navigateTo({
					url: "/pages/goods/goodsInfo?id=" + item.goods_id
				})
			},
			handleSearchTip(item){
				console.log(item, '什么东西');
				this.params.page = 1
				this.params.goods_keyword = item
				this.isChange = true
				this.goodsData = []
				this.getList()
			},
			handleClickTip(){
				this.isTip = !this.isTip 
			},
			handleCloseTip(){
				this.isTip = false
			},
			sendValue(DATA) {
				this.params.page = 1
				this.params.goods_keyword = ''
				this.getList()
			},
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
				uni.showLoading({
					title: '加载中'
				});
				uni.navigateTo({
					url: "/pages/goods/goodsInfo?id=" + item.goods_id
				})
				this.params.goods_keyword = ''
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
				uni.setStorageSync('ckID', e.warehouse_id)
				this.showpicker = false
				this.params.page = 1
				this.goodsData = []
				this.params.goods_keyword = ''
				this.getList()
				this.setWarehouse(e.warehouse_id)
			},
			handleAddData() {
				this.showpicker = false
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse")
			},
			handleClickInput() {
				this.showpicker = true
			},
			handleGo() {
				uni.showLoading({
					title: '加载中'
				});
				uni.navigateTo({
					url: '/pages/goods/addGoods'
				})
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
				// 当没有仓库id时，重新调获取仓库id的接口
				if(this.params.warehouse_id === ''){
					this.getWarehouseList()
					return
				}
				goodsList(this.params).then(res => {
					if (item) {
						this.params.goods_keyword = ''
						if (res.list.length > 0) {
							uni.showLoading({
								title: '加载中'
							});
							if(res.list.length > 1){
								uni.hideLoading();
								this.showScan = true
								this.scanList = res.list
							}else{
								uni.hideLoading();
								uni.navigateTo({
									url: "/pages/goods/goodsInfo?id=" + res.list[0].goods_id
								})
							}
						} else {
							uni.showModal({
								title: '提示',
								content: '暂无该商品信息，是否前往添加',
								success: (res) => {
									if (res.confirm) {
										uni.showLoading({
											title: '加载中'
										});
										uni.navigateTo({
											url: `/pages/goods/addGoods?code=` + encodeURIComponent(this.code)
										})
									}
								}
							});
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
					this.getWarehouse()
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getWarehouse(){
				warehouseCurrent().then(res => {
					if(res.warehouse_id){
						let index = this.warehouseData.findIndex(item => item.warehouse_id === res.warehouse_id)
						if(index !== -1){
							console.log(1);
							if(res.warehouse_name.length > 5){
								this.ckName = res.warehouse_name.slice(0, 5) + '...'
							}else{
								this.ckName = res.warehouse_name
							}
							this.pickerIndex = [index]
							this.params.warehouse_id = res.warehouse_id
							this.getList()
						}else{
							console.log(2);
							if(this.warehouseData[0].warehouse_name.length > 5){
								this.ckName = this.warehouseData[0].warehouse_name.slice(0, 5) + '...'
							}else{
								this.ckName = this.warehouseData[0].warehouse_name
							}
							this.params.warehouse_id = this.warehouseData[0].warehouse_id
							this.getList()
							this.setWarehouse(this.warehouseData[0].warehouse_id)
						}
					}else{
						console.log(3);
						if(this.warehouseData[0].warehouse_name.length > 5){
							this.ckName = this.warehouseData[0].warehouse_name.slice(0, 5) + '...'
						}else{
							this.ckName = this.warehouseData[0].warehouse_name
						}
						this.params.warehouse_id = this.warehouseData[0].warehouse_id
						this.getList()
						this.setWarehouse(this.warehouseData[0].warehouse_id)
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			setWarehouse(id){
				warehouseSetCurrent({
					user_id: uni.getStorageSync('userInfo').user_id,
					warehouse_id: id
				}).then(res => {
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
			width: 100%;
		
			.item {
				margin-bottom: 20rpx;
				width: 100%;
				color: #333;
				background-color: #fff;
				border-radius: 20rpx;
				.title{
					padding: 15rpx 20rpx 0rpx;
					display: flex;
					align-items: center;
					margin-bottom: 15rpx;
					font-size: 26rpx;
					padding-bottom: 10rpx;
					border-bottom: 1rpx solid #f8f8f8;
					border-radius: 20rpx 20rpx 0rpx 0rpx;
					view{
						margin-right: 5rpx;
						padding: 0rpx 5rpx;
						background-color: red;
						color: #fff;
						font-size: 20rpx;
					}
				}
			
				.info {
					padding: 0rpx 20rpx 20rpx;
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
	    .lately_title{
	    	padding: 20rpx 0rpx;
	    	box-sizing: border-box;
	    	width: 100%;
	    	text-align: center;
	    	font-size: 25rpx;
	    	font-weight: bold;
	    	background-color: #fff;
	    	border-radius: 40rpx 40rpx 0rpx 0rpx;
	    }
	    .lately{
	    	display: flex;
	    	flex-direction: column;
	    	align-items: center;
	    	justify-content: center;
	    	padding: 10rpx 30rpx 20rpx;
	    	box-sizing: border-box;
	    	width: 100%;
	    	height: 750rpx;
	    	overflow-y: scroll;
	    	.item{
	    		margin-bottom: 20rpx;
	    		padding-bottom: 10rpx;
	    		box-sizing: border-box;
	    		display: flex;
	    		align-items: center;
	    		justify-content: space-between;
	    		border-bottom: 1rpx solid #d6d6d6;
	    		.img{
	    			margin-right: 20rpx;
	    			image{
	    				width: 120rpx;
	    				height: 120rpx;
	    				border-radius: 10rpx;
	    			}
	    		}
	    		.info{
	    			flex: 1;
	    			font-size: 26rpx;
	    			.info_item{
	    				width: 100%;
	    				display: flex;
	    				justify-content: space-between;
	    				font-size: 26rpx;
	    				.view2{
	    					margin-left: 20rpx;
	    					flex: 1;
	    				}
	    			}
	    		}
	    	}
	    }
	}
    
	.isEmployee{
		position: relative;
		width: 100%;
		height: 80vh;
		font-size: 26rpx;
		background-color: #f8f8f8;
		.item{
			position: absolute;
			left: 50%;
			top: 45%;
			transform: translate(-50%,-50%);
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			color: #333;
		}
	}
	
	.active {
		color: #6cd12d;
	}
</style>