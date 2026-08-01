<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="商品列表" rightBtn="新增商品" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="test" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<view class="search">
				<view class="search_item">
					<u-search placeholder="请输入商品名称/条码" v-model="params.goods_keyword" height="60rpx" :clearabled="true"
						 @change="handleChange" @custom="handleSearch" @search="handleSearch"></u-search>
				</view>
			</view>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(${type === 'purchase' ? '176rpx' : '88rpx'})`}">
			<view style="border-bottom: 1rpx solid #f8f8f8;" v-for="(item,index) in goodsData" :key="item.goods_id" @click="handleClick(item,index)">
				<view class="item">
					<view class="img">
						<image v-if="item.goods_image" :src="item.goods_image" :lazy-load="true" mode="aspectFill"></image>
						<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
					</view>
					<view class="info">
						<view class="info_item">
							<view class="view1">商品名称:</view>
							<view class="view2">{{item.goods_name}}</view>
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
				<view class="check" v-if="item.checked" @click.stop="handleDel(item, index)">
					<u-icon name="checkmark-circle-fill" color="#6cd12d" size="36rpx"></u-icon>
					<u-icon name="trash-fill" color="#92959b" size="36rpx"></u-icon>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
		</view>
		<view class="btn1" @click="handleCommit" v-show="this.goodsList.length > 0">
			选好了
		</view>
		<bc-popup :show="popupShow" mode="bottom" @close="popupClose">
			<view class="pop">
				<view class="name">
					{{goods.name}}
				</view>
				<view class="cell">
					<view class="must">
						商品价格(元):
					</view>
					<view class="item">
						<u--input type="number" placeholder="请输入商品价格" border="none" v-model="goods.price"></u--input>
					</view>
				</view>
				<view class="cell">
					<view class="must">
						商品数量:
					</view>
					<view class="item">
						<u--input type="number" placeholder="请输入商品数量" border="none" v-model="goods.count"></u--input>
					</view>
				</view>
				<view class="btn">
					<view class="" style="background-color: #e44d44;" @click="popupShow = false">
						取消
					</view>
					<view class="" @click="handleAdd">
						添加
					</view>
				</view>
			</view>
		</bc-popup>
	</view>
</template>

<script defer>
	import {
		goodsList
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
				showPop: false,
				popupShow: false,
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
				goodsData: [],
				goods: {
					goods_image: '',
					goods_name: '',
					goods_id: '',
					count: '',
					price_type: 1,
					price: '',
					main_goods: 0,
					note: '',
					original_price: '',
					expired: false
				},
				goodsList:[],
				Index: '',
				goodsId:[],
				type: '',
				supplier_id: '',
				tabIndex: 0,
				warehouse_name: '',
				goods_unit: '',
				timer: null,
				goodsId:[],
			};
		},
		onLoad(options) {
			this.params.warehouse_id = options.ckId
			if(options.goodId){
				this.goodsId = JSON.parse(decodeURIComponent(options.goodId))
			}
			this.getList()
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
		},
		onShow() {
			uni.$on('scancodedate', (data) => {
				this.showPop = true
				this.code = data.code
			})
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
			this.showPop = false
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
			sendValue(DATA){
				this.params.page = 1
				this.params.goods_keyword = ''
				this.getList()
			},
			handleGo() {
				if(this.type === 'sales'){
					uni.navigateTo({
						url: `/pages/goods/addGoods?warehouse_id=${this.params.warehouse_id}&warehouse_name=${this.warehouse_name}`
					})
				}else{
					uni.navigateTo({
						url: '/pages/goods/addGoods'
					})
				}
			},
			
			handleCommit(){
				if(this.goodsList.length <= 0){
					uni.$u.toast('请选择要添加的商品');
					return
				}
				uni.setStorageSync('packageGoods', this.goodsList)
				uni.navigateBack()
			},
			handleAdd(){
				if(Number(this.goods.goods_price) < 0){
					uni.$u.toast('商品价格需大于零');
					return
				}
				if(Number(this.goods.goods_count) <= 0){
					uni.$u.toast('商品数量需大于零');
					return
				}
				this.popupShow = false
				if(this.goodsData[this.Index].goods_sale_price != this.goods.price){
					this.goods.price_type = 2
				}
				if(this.goodsList.length >0){
					let Index = this.goodsList.findIndex(item => item.goods_id === this.goods.goods_id)
					if(Index !== -1){
						this.goodsList.splice(Index,1,JSON.parse(JSON.stringify(this.goods)))
					}else{
						this.goodsList.push(JSON.parse(JSON.stringify(this.goods)))
					}
				}else{
					this.goodsList.push(JSON.parse(JSON.stringify(this.goods)))
				}
				this.goodsData[this.Index].checked = true
				this.goodsData[this.Index].num = this.goods.goods_count
				this.goodsData[this.Index].price = this.goods.goods_price
			},
			handleDel(item,index){
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							this.goodsData[index].checked = false
							this.$forceUpdate()
							this.goodsData[index].num = 0
							this.goodsData[index].price = 0
							let i = this.goodsList.findIndex(item1 => item1.goods_id == item.goods_id)
							this.goodsList.splice(i, 1)
							uni.showToast({
								title: '删除成功',
								duration: 2000
							});
						}
					}
				});
				
			},
			handleClick(item,index) {
				this.Index = index
				this.popupShow = true
				this.params.goods_keyword = ''
				this.goods.goods_image = item.goods_image
				this.goods.goods_name = item.goods_name
				this.goods.goods_id = item.goods_id
				this.goods.count = 1
				this.goods.price = item.goods_sale_price
				this.goods.original_price = item.goods_sale_price,
				this.goods.expired = false
			},
			handleConfirm1(e) {
				this.params.warehouse_id = e.value[0].warehouse_id
				this.getList()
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
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.params.page = 1
					this.getList()
				},300)
			},
			handleSearch() {
				this.goodsData = []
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
					this.goodsId.forEach(item =>{
						let Index = this.goodsData.findIndex(item1 => item1.goods_id === item)
						if(Index !== -1){
							this.goodsData.splice(Index,1)
						}
					})
				}).catch(err => {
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
		width: 100%;
		background-color: #f8f8f8;

		/deep/ .u-tabs__wrapper__nav__item {
			width: 50% !important;
			background-color: #fff;
		}
		
		/deep/ .u-tabs__wrapper__nav__item__text{
			// font-size: 26rpx !important;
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
			.tab{
				display: flex;
				justify-content: space-around;
				align-items: center;
				width: 100%;
				height: 88rpx;
				background-color: #fff;
				view{
					width: 250rpx;
					height: 80rpx;
					line-height: 80rpx;
					text-align: center;
					font-size: 26rpx;
				}
				.actives{
					border-bottom: 4rpx solid #6cd12d;
					transition: 0.01s;
				}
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

				.img {
					margin-right: 20rpx;
					image{
						border-radius: 10rpx;
						width: 120rpx;
						height: 120rpx;
					}
				}

				.info {
					font-size: 26rpx;
					flex: 1;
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
			.check{
				padding: 10rpx;
				margin-bottom: 20rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				background-color: #f8f8f8;
				border-radius: 20rpx;
				box-sizing: border-box;
				.text{
					margin-left: 20rpx;
					font-size: 24rpx;
					flex: 1;
				}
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
	    
		.btn1{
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
		/deep/.uni-input-input{
			font-size: 26rpx;
		}
	}

	.active {
		color: #6cd12d;
	}
	
</style>