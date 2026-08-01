<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="商家" :showBack="true"></bc-title>
		<view class="page">
			<template v-if="storeInfo">
				<view class="hearde">
					<view class="search" style="width: 100%;height: 50px;">
						<view class="search_click" @click="toSearch"></view>
						<u-search searchIconColor="#ff4040" placeholderColor="#ff4040" height="36px" placeholder="智能选药" :showAction="false" bgColor="#fff" borderColor="red"></u-search>
					</view>
					<view class="bc-row-start bc-align-center bc-p-row-24 bc-border-b" style="width: 100%;height: 40px;">
						<text class="bc-p-row-20 bc-fz-24" v-if='storeInfo.name' @click="handleGoInfo">{{storeInfo.name}}</text>
					</view>
				</view>
				
			    <view class="">
			    	<view v-if='classList.length > 0' class="list bc-row-start" :style="{top: `calc(${statusBarHeight + 134}px)`}">
			    		<view class="left-box ">
			    			<view class="left-item" @click="setIndex(item,index)"
			    				:class="{'active':classIndex == index}" v-for='(item,index) in classList' :key='index'>
			    				{{item}}
			    			</view>
			    		</view>
			    		<scroll-view :scroll-top="scrollTop" scroll-y="true" class="scroll-Y" @scrolltolower="lower">
			    			<view class="right-box bc-p-l-24">
			    				<view class="right-item bc-p-row-20 bc-p-col-20 bc-border-b" style="display: flex;align-items: center;"
			    					@click="jumpGoodsDetail(item)" v-for='(item,index) in productList' :key='index'>
			    					<view class="bc-m-r-16" style="width: 160rpx;height: 160rpx;">
			    						<image :lazy-load="true" v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" style="height: 160rpx;width:160rpx;" mode="aspectFill"></image>
			    						<image :lazy-load="true" v-else src="/static/images/status/noimg.png" style="height: 160rpx;width:160rpx;" mode="aspectFill"></image>
			    					</view>
			    					<view class="bc-flex-1 bc-col-between">
			    						<view class="bc-line-3 bc-m-b-10">
											<text class="self" v-if="item.goods_owner && item.goods_owner == 18">自营</text>
											<text class="self1" v-if="item.label_info && item.label_info.b == 1">次日达</text>
			    							{{item.goods_name}}
			    						</view>
			    						<view class="bc-row-start bc-m-t-10" v-if="item.goods_unit">
			    							<text class="desc">
												{{item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods_unit_scale + item.goods_spec)}}
											</text>
			    						</view>
										<view class="dis_price bc-line-1" v-if="Number(item.price) < Number(item.goods_web_price)">
											<text>￥{{item.goods_web_price}}</text><text>￥</text><text>{{item.price}}</text><text>折后价</text>
										</view>
										<view class="price bc-line-1" v-else>
											<text>￥</text><text>{{item.goods_web_price}}</text>
										</view>
										<!-- <view class="bc-line-2 " v-if="!isNaN(Number(item.goods_sale_count))">
											已售:<text style="margin-left: 10rpx;">{{item.goods_sale_count}}</text>
										</view> -->
			    					</view>
			    				</view>
			    				<bc-loadmore :status="loadStatus" />
			    			</view>
			    		</scroll-view>
			    	</view>
			    	<view v-else :style="{height: `calc(100vh - ${134}px)`}">
			    		<view class="bc-col-center bc-align-center" style="width: 100%;height: 100%;">
			    			<view class="bc-m-b-32">
			    				暂无数据，换一家吧!
			    			</view>
			    			<view style="padding: 0px 200rpx;width: 100%;">
			    				<u-button type="default" block color="#FF9B0D" @click="toPage">选择商家</u-button>
			    			</view>
			    		</view>
			    	</view>
			    </view>
				
			</template>
			<template v-else>
				<view class="bc-col-center bc-align-center" :style="{height: `calc(100vh - ${134}px)`}">
					<view class="bc-m-b-32" style="font-size: 26rpx;">
						点击可选择商家，进入商家主页
					</view>
					<view style="padding: 0px 200rpx;width: 100%;">
						<u-button type="default" block color="#FF9B0D" @click="toPage">选择商家</u-button>
					</view>
				</view>
			</template>
		</view>
	</view>
</template>

<script>
	import {
		mallCategoryList,
		mallGoodsList,
		shopGoodsInfo
	} from "@/api/mall.js"
	export default {
		data() {
			return {
				statusBarHeight: 0,
				scrollTop: 0,
				emptyImg: '',
				classList: [],
				productList: [],
				classIndex: 0,
				storeInfo: null,
				isCode: false,
				params: {
					shop_id: "",
					company_id: "",
					customer_id: "",
					employee_id: "",
					category_name: "",
					page: 1,
					size: 20,
					desc: "123",
					order_by: "",
					keyword: "",
					role_template: 7,
					province: "",
					city: "",
					district: "",
					town: ""
				},
				loadStatus: 'loading',
				isOnline: true,
				showVoucher: false,
				category_id: ''
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			if(uni.getStorageSync('locationParams')){
				this.params.province = uni.getStorageSync('locationParams').province
				this.params.city = uni.getStorageSync('locationParams').city
				this.params.district = uni.getStorageSync('locationParams').district
				this.params.town = uni.getStorageSync('locationParams').town
			}
			this.getShopInfo(options.id)
		},
		methods: {
			handleClose(){
				this.showVoucher = false
			},
			handleGoInfo(){
				uni.navigateTo({
					url: "/pages/home/product/merchants/merchantsInfo?id=" + this.storeInfo.id
				})
			},
			lower() {
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				this.params.page += 1
				setTimeout(() => {
					this.getProductList()
				}, 100);
			},
			toPage() {
				uni.navigateTo({
					url: "/pages/mall/home/search/index"
				})
			},
			toSearch() {
				uni.navigateTo({
					url: `/pages/mall/home/shop/search?shop_id=${this.storeInfo.id}`
				})
			},
			jumpGoodsDetail(item) {
				if(Number(item.price) < Number(item.goods_web_price)){
					uni.navigateTo({
						url: `/pages/mall/home/goods/goodsDetail?id=${item.goods_id}&disPrice=${item.price}`
					})
				}else{
					uni.navigateTo({
						url: `/pages/mall/home/goods/goodsDetail?id=${item.goods_id}`
					})
				}
			},
			setIndex(name, index) {
				this.classIndex = index
				this.params.page = 1
				this.productList = []
				if(name === '全部'){
					this.params.category_name = ''
				}else{
					this.params.category_name = name
				}
				this.getProductList()
			},
			getClassifyList(id) {
				let data = uni.getStorageSync('locationParams') ? uni.getStorageSync('locationParams') : {}
				mallCategoryList({
					customer_id: "",
					company_id: id,
					province: data ? data.province : '',
					city: data ? data.city : '',
					district: data ? data.district : ''
				}).then(res => {
					this.classList = ["全部", ...res]
					this.classIndex = 0
					this.getProductList()
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			getProductList() {
				this.loadStatus = 'loading'
				mallGoodsList(this.params).then(res => {
					if (this.params.page == 1) {
						this.productList = res.list
					} else {
						this.productList = [...this.productList, ...res.list]
					}
					if (this.productList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.productList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					let reg1 = RegExp(/x-image-process=style/)
					let reg2 = RegExp(/bcmarket.obs.cn-south-1/)
					this.productList.forEach(item =>{
						if(item.goods_image && reg2.test(item.goods_image) && !reg1.test(item.goods_image)){
							item.goods_image = item.goods_image + '?x-image-process=style/gnsl'
						}
					})
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			getShopInfo(id) {
				this.isOnline = true
				shopGoodsInfo({
					shop_id: id
				}).then(res => {
					// 关闭店铺
					if(res.shop_info.shop_status !== 1){
						this.isOnline = false
					}
					uni.setStorageSync('storeInfo', res.shop_info)
					this.storeInfo = res.shop_info
					this.params.shop_id = this.storeInfo.id
					this.getClassifyList(this.storeInfo.company_id)
				}).catch(err => {
					this.$toast(err.msg)
					this.storeInfo = null
				})
			}
		}
	}
</script>
<style>
	page{
		background-color: #fff;
	}
</style>
<style lang="scss" scoped>
.page {
		width: 100%;
		height: 100%;
	}
	.hearde{
		.search{
			position: relative;
			display: flex;
			align-items: center;
			padding: 0rpx 25rpx;
			box-sizing: border-box;
			.search_click{
				position: absolute;
				left: 0;
				top: 0;
				width: 100%;
				height: 100%;
				z-index: 999;
			}
		}
	}
	.store-img {
		width: 50rpx;
		height: 50rpx;
	}

	.active {
		background: #fff;
		color: #FCA835;
	}

	.list {
		position: fixed;
		width: 100%;
		left: 0px;
		bottom: 0rpx;
		right: 0px;

		.left-box {
			width: 25vw;
			// height: 100%;
			background: #F3F4F6;
			overflow-y: scroll;

			.left-item {
				width: 100%;
				display: flex;
				align-items: center;
				justify-content: center;
				padding: 20px 5px;
				font-size: 24rpx;
			}
		}
        
		.scroll-Y{
			width: 75vw;
		}
		
		.right-box {
			padding-bottom: 100px;
			// flex: 1;
			width: 75vw;
			// height: 100%;
			font-size: 25rpx;
			.desc {
				display: inline-block;
				padding: 0px 8px;
				height: 20px;
				line-height: 20px;
				text-align: center;
				background: #f1f1f1;
				border-radius: 2px;
				font-size: 22rpx;
				color: #808388
			}

			.dis_price{
				color: #ff5301;
				text:nth-child(1){
					margin-right: 5rpx;
					font-size: 20rpx;
					color: #626262;
					text-decoration: line-through;
				}
				text:nth-child(2){
					font-size: 20rpx;
					font-weight: 500;
				}
				text:nth-child(3){
					font-size: 26rpx;
					font-weight: 500;
				}
				text:nth-child(4){
					margin-left: 5rpx;
					font-size: 20rpx;
				}
			}
			.price{
				color: #ff5301;
				text:nth-child(1){
					font-size: 20rpx;
				}
				text:nth-child(2){
					font-size: 26rpx;
					font-weight: 500;
				}
				text:nth-child(3){
					margin-left: 5rpx;
					font-size: 20rpx;
				}
			}
			.self{
				padding: 0rpx 10rpx;
				color: #fff;
				font-size: 18rpx;
				margin-right: 10rpx;
				background-color: #ff5301;
				border-radius: 10rpx;
			}
			.self1{
				padding: 0rpx 10rpx;
				color: #fff;
				font-size: 18rpx;
				margin-right: 10rpx;
				background-color: #4ebf78;
				border-radius: 10rpx;
			}
		}

	}
</style>
