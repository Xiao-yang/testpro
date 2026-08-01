<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" v-if="showGoods">
		<bc-title title="盘点" :text="ckName ? ('(' + ckName + ')') : ''" :showBtn="false" :showBack="false"></bc-title>
		<view class="test">
			<view class="search">
				<view class="search_item">
					<u-search placeholder="请输入商品名称/条码" v-model="params.goods_keyword" height="60rpx" :clearabled="true"
						@change="handleChange" @search="handleSearch"></u-search>
				</view>
				<view class="search_calss" @click="handleClickInput">
					仓库
				</view>
			</view>
		</view>
		<view class="content" :style="{ 'paddingTop': '108rpx'}">
			<view style="border-bottom: 1rpx solid #f8f8f8;" v-for="(item,index) in goodsData" :key="item.goods_id"
				@click="handleClick(item,index)">
				<view class="item">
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
									<text>{{item.goods_stock}}</text>
									<view style="margin-left: 15rpx;" v-if="item.goods_unit_scale !== 0 && item.goods_unit_scale !== null">
										({{parseInt(Number(item.goods_stock) / Number(item.goods_unit_scale)) ? parseInt(Number(item.goods_stock) / Number(item.goods_unit_scale)) : 0}}{{item.goods_unit_scale || item.goods_unit_scale == '0' ? '件' : ''}}{{(item.goods_stock % item.goods_unit_scale) ? (item.goods_stock % item.goods_unit_scale + (item.goods_unit_name ? item.goods_unit_name.slice(item.goods_unit_name.indexOf('/')+1) : '')) : ''}})
									</view>
								</view>
							</view>
							<view class="info_item" v-if="item.goods_inventory_time">
								<view>上次盘点：</view>
								<view>{{item.goods_inventory_time}}</view>
							</view>
							<view class="info_item" v-if="item.inventory_check === '已盘点'">
								<view>今日已盘点：</view>
								<view><u-icon name="checkmark-circle-fill" color="#6cd12d" size="36rpx"></u-icon></view>
							</view>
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
		<bc-popup :show="popupShow" mode="bottom" @close="popupClose">
			<view class="pop">
				<view class="name">
					{{goods.goods_brand ? goods.goods_brand + '-' : ''}}
					{{goods.goods_name}}
					{{goods.goods_unit ? ('-' + goods.goods_unit + (goods.goods_unit_name.length > 2 ? goods.goods_unit_name.slice(0,goods.goods_unit_name.indexOf('/')) : '') + ' x ' + (goods.goods_unit_scale + goods.goods_spec)) : ''}}
				</view>
				<view class="cell">
					<view class="must">
						库存数量:
					</view>
					<view class="item">
						{{goods.count}}
					</view>
				</view>
				<view class="cell">
					<view class="must">
						实际数量:
					</view>
					<view class="item">
						<u--input type="number" placeholder="请输入实际数量" border="none"
							v-model="goods.goods_count"></u--input>
					</view>
				</view>
				<view class="cell">
					<view class="must">
						备注:
					</view>
					<view class="item">
						<u--input placeholder="请输入备注" border="none" v-model="goods.note"></u--input>
					</view>
				</view>
				<view class="cell" v-if="goodsData && goodsData.length > 0">
					<view class="must">
						最近盘点时间:
					</view>
					<view class="item">
						{{goods.goods_inventory_time}}
					</view>
				</view>
				<view class="btn">
					<view class="" style="background-color: #e44d44;" @click="popupShow = false">
						取消
					</view>
					<view class="" @click="handleAdd">
						确认盘点
					</view>
				</view>
			</view>
		</bc-popup>
		<bc-picker :defaultIndex="defaultIndex" keyName="warehouse_name" @cancel="showpicker = false" @confirm="handleConfirm1" :show="showpicker"
			:columns="warehouseData" :closeOnClickOverlay="true" @close="showpicker = false"></bc-picker>
		<bc-popup :show="showScan" mode="bottom" :round="10"  @close="showScan = false">
			<view class="lately_title">选择商品</view>
			<scroll-view class="lately" :scroll-y="true">
			    <view class="item" v-for="item in scanList" :key="item.goods_id" @click="handleScanCommit(item)">
			    	<view class="img">
			    		<image :lazy-load="true" v-if="item.goods_image" :src="item.goods_image" mode="aspectFill"></image>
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
						<view class="info_item">
							<view class="view1" style="font-size: 25rpx;color: #333;">最近盘点时间:</view>
							<view class="view2" style="font-size: 25rpx;color: #333;">{{item.goods_inventory_time}}</view>
						</view>
					</view>
			    </view>
			</scroll-view>
		</bc-popup>
	</view>
	<view class="box" v-else>
		<bc-title title="盘点" :showBack="false"></bc-title>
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
		goodsList,
		searchGoods
	} from '@/api/goods.js'
	import {
		warehouseList,
		goodsInventory
	} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				defaultIndex: [0],
				loadStatus: 'loading',
				statusBarHeight: 0,
				// 导航栏高度
				navBarHeight: 90,
				showPop: false,
				popupShow: false,
				qrValue: '',
				code: '',
				params: {
					goods_keyword: "",
					desc: "",
					order_by: "goods_inventory_time",
					page: 1,
					size: 20,
					warehouse_id: ""
				},
				goodsData: [],
				goods: {
					goods_name: '',
					goods_id: '',
					goods_count: '',
					note: '',
					goods_inventory_time: '',
					count: '',
					goods_brand: '',
					goods_unit: '',
					goods_unit_name: '',
					goods_unit_scale: '',
					goods_spec: ''
				},
				goodsList: [],
				Index: '',
				showpicker: false,
				warehouseData: [],
				showScan: false,
				scanList: [],
				isTip: false,
				timer: null,
				isChange: false,
				ckName: '',
				showGoods: true
			};
		},
		onLoad(options) {
			// 判断是否为仓管身份
			if(uni.getStorageSync('warehouseKeeper')){
				uni.setTabBarItem({
				    index: 1,
					visible: false
				})
				uni.setTabBarItem({
				    index: 2,
					visible: false
				})
				uni.setTabBarItem({
				    index: 3,
					visible: false
				})
			}else{
				uni.setTabBarItem({
				    index: 1,
					visible: this.isPDA ? true : false
				})
				uni.setTabBarItem({
				    index: 2,
					visible: true
				})
				uni.setTabBarItem({
				    index: 3,
					visible: this.isPDA ? true : false
				})
			}
			
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			if (options.code) { // 扫码进来
				uni.showLoading({
					title: '加载中'
				});
				this.getWarehouseList(options.code)
			} else {
				this.getWarehouseList()
			}
		},
		onShow() {
			if(uni.getStorageSync('PermissionModuleList')){
				let data = uni.getStorageSync('PermissionModuleList').find(item => Number(item.id) === 2)
				if(data.allow){
					this.showGoods = true
				}else{
					this.showGoods = false
				}
			}else{
				this.showGoods = true
			}
			if(!this.isLogin){
				uni.$u.toast('未登录，请前往登录');
				setTimeout(() =>{
					uni.redirectTo({
						url: '/pages/login/phoneLogin'
					})
				},500)
			}
			
			uni.$on('scancodedate', (data) => {
				uni.showLoading({
					title: '加载中'
				});
				if (data.code) {
					searchGoods({
						goods_keyword: data.code,
						warehouse_id: this.params.warehouse_id
					}).then(res1 => {
						if (res1.list.length > 0) {
							if(res1.list.length > 1){
								this.$nextTick(() => {
									uni.hideLoading();
								})
								this.showScan = true
								this.popupShow = false
								this.scanList = res1.list
							}else{
								this.goods.goods_id = res1.list[0].goods_id
								this.goods.goods_count = ''
								this.goods.count = res1.list[0].goods_stock
								this.goods.goods_inventory_time = res1.list[0].goods_inventory_time
								this.goods.goods_name = res1.list[0].goods_name
								this.goods.goods_brand = res1.list[0].goods_brand
								this.goods.goods_unit = res1.list[0].goods_unit  
								this.goods.goods_unit_name = res1.list[0].goods_unit_name  
								this.goods.goods_unit_scale = res1.list[0].goods_unit_scale  
								this.goods.goods_spec = res1.list[0].goods_spec
								this.popupShow = true
								this.showScan = false
							}
						} else {
							uni.$u.toast('暂无该商品信息，请重新添加');
						}
						this.$nextTick(() =>{
							uni.hideLoading();
						})
					}).catch(err1 => {
						uni.$u.toast(err1.msg);
						this.$nextTick(() =>{
							uni.hideLoading();
						})
					})
				} else {
					uni.$u.toast('扫码失败,请重新扫描');
					this.$nextTick(() =>{
						uni.hideLoading();
					})
				}
			})
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
			this.showPop = false
			// this.goodsData = []
			// this.params.page = 1
			this.isTip = false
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
			handleSearchTip(item){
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
			handleClickInput() {
				this.showpicker = true
			},
			handleCommit() {
				if (this.goodsList.length <= 0) {
					uni.$u.toast('请选择要添加的商品');
					return
				}
				uni.setStorageSync('goodsData', this.goodsList)
				uni.navigateBack({
					data: 1
				})
			},
			handleAdd() {
				// if (!this.goods.goods_count || Number(this.goods.goods_count) < 0) {
				// 	uni.$u.toast('实际数量不能小于零');
				// 	return
				// }
				if(!this.goods.goods_count){
					this.goods.goods_count = this.goods.count
				}
				this.popupShow = false
				let obj = {
					goods_id: this.goods.goods_id,
					goods_count: this.goods.goods_count,
					note: this.goods.note
				}
				goodsInventory(obj).then(res => {
					uni.$u.toast('盘点成功');
					this.goods.note = ''
					this.params.page = 1
					this.getList()
					uni.setStorageSync('isUpdate',true)
				}).catch(err => {
					uni.$u.toast(err.msg);
					this.goods.note = ''
				})
			},
			handleClick(item, index) {
				this.Index = index
				this.popupShow = true
				// this.params.goods_keyword = ''
				this.goods.goods_name = item.goods_name
				this.goods.goods_id = item.goods_id
				this.goods.goods_count = ''
				this.goods.count = item.goods_stock
				this.goods.goods_inventory_time = item.goods_inventory_time
				this.goods.goods_brand = item.goods_brand
				this.goods.goods_unit = item.goods_unit  
				this.goods.goods_unit_name = item.goods_unit_name  
				this.goods.goods_unit_scale = item.goods_unit_scale  
				this.goods.goods_spec = item.goods_spec
			},
			handleScanCommit(item){
				this.showScan = false
				setTimeout(() =>{
					this.goods.goods_id = item.goods_id
					this.goods.goods_count = ''
					this.goods.count = item.goods_stock
					this.goods.goods_inventory_time = item.goods_inventory_time
					this.goods.goods_name = item.goods_name
					this.goods.goods_brand = item.goods_brand
					this.goods.goods_unit = item.goods_unit  
					this.goods.goods_unit_name = item.goods_unit_name  
					this.goods.goods_unit_scale = item.goods_unit_scale  
					this.goods.goods_spec = item.goods_spec
					this.popupShow = true
				})
			},
			handleConfirm1(e,index) {
				this.defaultIndex = [index]
				this.params.warehouse_id = e.warehouse_id
				this.showpicker = false
				this.params.page = 1
				this.goodsData = []
				this.getList()
				if(e.warehouse_name){
					if(e.warehouse_name.length > 5){
						this.ckName = e.warehouse_name.slice(0, 5) + '...'
					}else{
						this.ckName = e.warehouse_name
					}
				}
			},
			handleClose() {
				this.showPop = false
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			popupClose() {
				this.popupShow = false
			},
			handleQr() {
				uni.scanCode({
					success: (res) => {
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
							this.goodsData = res.list
						} else {
							uni.$u.toast('暂无该商品信息');
						}
					} else {
						if (this.params.page == 1) {
							uni.pageScrollTo({
							    scrollTop: 0,//滚动到页面的目标位置
							    duration: 0
							});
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
					console.log(err, 'dasd');
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getList()
			},
			getWarehouseList(code) {
				warehouseList().then(res => {
					// 扫码进来
					if (code) {
						searchGoods({
							goods_keyword: code,
							warehouse_id: res.list[0].warehouse_id
						}).then(res1 => {
							if (res1.list.length > 0) {
								if(res1.list.length > 1){
									this.$nextTick(() => {
										uni.hideLoading();
									})
									this.showScan = true
									this.scanList = res1.list
								}else{
									this.goods.goods_id = res1.list[0].goods_id
									this.goods.goods_count = ''
									this.goods.count = res1.list[0].goods_stock
									this.goods.goods_inventory_time = res1.list[0].goods_inventory_time
									this.goods.goods_name = res1.list[0].goods_name
									this.goods.goods_brand = res1.list[0].goods_brand  
									this.goods.goods_unit = res1.list[0].goods_unit  
									this.goods.goods_unit_name = res1.list[0].goods_unit_name  
									this.goods.goods_unit_scale = res1.list[0].goods_unit_scale  
									this.goods.goods_spec = res1.list[0].goods_spec  
									this.popupShow = true
								}
							} else {
								uni.$u.toast('暂无该商品信息，请重新添加');
							}
							this.$nextTick(() =>{
								uni.hideLoading();
							})
						}).catch(err1 => {
							uni.$u.toast(err1.msg);
							this.$nextTick(() =>{
								uni.hideLoading();
							})
						})
					}
					this.warehouseData = res.list
					this.params.warehouse_id = this.warehouseData[0].warehouse_id
					this.getList()
					
					if(this.warehouseData[0].warehouse_name){
						if(this.warehouseData[0].warehouse_name.length > 5){
							this.ckName = this.warehouseData[0].warehouse_name.slice(0, 5) + '...'
						}else{
							this.ckName = this.warehouseData[0].warehouse_name
						}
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
		width: 100%;
		background-color: #f8f8f8;

		/deep/ .u-tabs__wrapper__nav__item {
			width: 33% !important;
			background-color: #fff;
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

				.search_qr {
					margin: 0rpx 10rpx;
				}

				.search_calss {
					font-size: 26rpx;
				}
			}
		}

		.content {
			padding: 0rpx 20rpx;
			padding-top: 88rpx;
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

			.check {
				padding: 10rpx;
				margin-bottom: 20rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				background-color: #f8f8f8;
				border-radius: 20rpx;
				box-sizing: border-box;

				.text {
					margin-left: 20rpx;
					font-size: 24rpx;
				}
			}

			.time {
				margin-bottom: 20rpx;
				font-size: 24rpx;
				color: #666;
			}
		}

		.pop {
			padding: 20rpx 20rpx 40rpx;
			box-sizing: border-box;
			color: #333;

			.name {
				margin: 0 auto;
				margin-bottom: 20rpx;
				width: 600rpx;
				font-size: 32rpx;
				font-weight: bold;
				text-align: center;
			}

			.cell {
				padding: 25rpx 0rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				width: 100%;
				font-size: 26rpx;
				box-sizing: border-box;
				border-bottom: 1rpx solid #f8f8f8;

				.must::before {
					content: '*';
					color: #f00;
					padding-right: 6rpx;
				}

				.must {
					width: 250rpx;
				}

				.item {
					flex: 1;
				}
			}

			.btn {
				width: 100%;
				display: flex;
				justify-content: space-around;
				align-items: center;

				view {
					margin: 30rpx 0rpx;
					padding: 20rpx 40rpx;
					box-sizing: border-box;
					text-align: center;
					background-color: #6cd12d;
					color: #fff;
					font-size: 26rpx;
					border-radius: 10rpx;
				}
			}
		}

		.btn1 {
			padding: 10rpx 30rpx;
			position: fixed;
			right: 40rpx;
			bottom: 100rpx;
			background-color: #6cd12d;
			color: #fff;
			font-size: 26rpx;
			box-sizing: border-box;
			border-radius: 10rpx;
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
	}

	.active {
		color: #6cd12d;
	}
</style>