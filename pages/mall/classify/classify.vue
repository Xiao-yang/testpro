<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<view class="activity" v-if="brandList.length > 0">
			<view class="item" v-for="(item, index) in brandList" :key="index" @click="handleActivity(item)">
				<view class="img">
					<image :src="item.image" mode=""></image>
				</view>
				{{item.name}}
			</view>
		</view>
		<view class="content">
			<view class="search" :style="{ 'top':( statusBarHeight + 44) + 'px'}">
				<view class="item" @click="handleSearch">
					<u-icon name="search" color="#999" size="45rpx"></u-icon>
					<text>请输入关键字</text>
				</view>
				<view class="icon" @click="handleScan">
					<u-icon name="scan" color="#fff" size="45rpx"></u-icon>
					扫一扫
				</view>
			</view>
			<view class="product">
				<view class="left" :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 44px)`}" v-show="classIndex === 0">
					<view class="left_tab">
						<view>
							品类
						</view>
					</view>
					<view class="left_class" :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 44px - 70rpx)`}">
						<view :class="['left_item', classifyIndex === index ? 'left_active' : '']" v-for="(item, index) in tabList" :key="item.classifyId" @click="handleClickClassify(item, index)">
							{{item.name}}
						</view>
					</view>
				</view>
				<view class="left" :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 44px)`}" v-show="classIndex === 1">
					<view class="left_tab">
						<view>
							<!-- 厂家 -->
						</view>
					</view>
					<view class="left_class" :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 44px - 70rpx)`}">
						<view :class="['left_item', classifyIndex === index ? 'left_active' : '']" v-for="(item, index) in firmTabList" :key="item.id" @click="handleClickFirm(item, index)">
							{{item.name}}
						</view>
					</view>
				</view>
				<view class="right" :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 44px)`}">
					<view class="right_tab">
						<view :class="[classIndex === 0 ? 'tab_active' : '']" @click="handleChangeClass(0)">
							商品
						</view>
						<view :class="[classIndex === 1 ? 'tab_active' : '']" @click="handleChangeClass(1)">
							厂商
						</view>
					</view>
					<scroll-view
					    @scrolltolower="handleLoad"
					    :scroll-y="true"
						class="right_product"
					    :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 44px - 70rpx)`, width: '75vw', 'box-sizing': 'border-box'}">
						<view class="right_item" v-for="(item, index) in myGoodsList" :key="item.goods ? item.goods.goods_id : item.goods_id" @click="handleGoods(item.goods ? item.goods.goods_id : item.goods_id)">
							<view class="info">
								<view class="img">
									<image v-if="item.goods ? item.goods.goods_image : item.goods_image" :src="handleImgUrl(item.goods ? item.goods.goods_image : item.goods_image)" mode=""></image>
									<image v-else src="/static/images/status/noimg.png" mode=""></image>
								</view>
								<view class="info_content">
									<view class="name bc-line-3">
										{{item.goods ? item.goods.goods_name : item.goods_name}}
									</view>
									<view class="unit" v-if="item.goods ? item.goods.goods_unit : item.goods_unit">
										{{(item.goods ? item.goods.goods_unit  : item.goods_unit )? ((item.goods ? item.goods.goods_unit  : item.goods_unit )+ ((item.goods ? item.goods.goods_unit_name  : item.goods_unit_name )&& (item.goods ? item.goods.goods_unit_name : item.goods_unit_name).length > 2 ? (item.goods ? item.goods.goods_unit_name : item.goods_unit_name).slice(0,(item.goods ? item.goods.goods_unit_name : item.goods_unit_name).indexOf('/')) : '') + ' x ' + ((item.goods ? item.goods.goods_unit_scale  : item.goods_unit_scale )+ (item.goods ? item.goods.goods_spec : item.goods_spec))) : ''}}
									</view>
									<view class="price">
										￥{{item.goods ? item.goods.goods_sale_price : item.goods_sale_price}}
									</view>
								</view>
							</view>
						</view>
						<bc-loadmore :status="loadStatus" @handleClick="handleGoSearch"></bc-loadmore>
					</scroll-view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mallHomeV3,
		mallSearch,
		merchantMallFactoryListDetail,
		merchantMallFactoryProductList,
		wxLocation,
		userCompanyDeliverAddressList
	} from '@/api/mall.js'
	import {
		codeSearch
	} from '@/api/goods.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				swiperList: [],
				brandList: [],
				activityList: [],
				params: {
					province: "",
					city: "",
					district: "",
					town: "",
					longitude: "",
					latitude: "",
					version: 1
				},
				tabList: [],
				firmTabList: [],
				loadStatus: 'loading',
				classifyIndex: 0,
				myGoodsList: [],
				classIndex: 0,
				goodsParams: {
					desc: "123",
					order_by: "-id",
					page: 1,
					size: 20,
					keyword: "",
					search_type: 1,
					province: "",
					city: "",
					district: "",
					town: "",
					longitude: "",
					latitude: ""
				},
				timer: null,
				firmParams: {
					desc: "yes",
					order_by: "priority",
					page: 1,
					size: 10000,
					keyword: ""
				},
				firmGoodsParams: {
				    desc: "yes",
				    order_by: "id",
				    page: 1,
				    size: 20,
				    factory_id: ""
				}
			}
		},
		created() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			
			// #ifdef APP-PLUS
			this.handelGetAddress()
			//#endif
			// #ifdef H5
			this.getHomeInfo()
			//#endif
		},
		destroyed(){
			clearTimeout(this.timer)
		},
		methods: {
			handelGetAddress(){
				userCompanyDeliverAddressList({
					desc: "123",
					order_by: "priority",
					page: 1,
					size: 1,
					status: 1,
					keyword: ""
				}).then(res => {
					if(res.list.length > 0){
						this.params.province = res.list[0].province ? res.list[0].province : ''
						this.params.city = res.list[0].city ? res.list[0].city : ''
						this.params.district = res.list[0].district ? res.list[0].district : ''
						this.params.town = res.list[0].town ? res.list[0].town : ''
						this.goodsParams.province = this.params.province
						this.goodsParams.city = this.params.city
						this.goodsParams.district = this.params.district
						this.goodsParams.town = this.params.town
						this.params.longitude = res.list[0].longitude
						this.params.latitude = res.list[0].latitude
						this.getHomeInfo()
						uni.setStorageSync('locationParams', this.params)
					}else{
						this.handleGetLocationAddress()
					}
				}).catch(err => {
					this.handleGetLocationAddress()
				})
			},
			handleGetLocationAddress(){
				if(uni.getStorageSync('location')){
					wxLocation({
						latitude: uni.getStorageSync('location').latitude,
						longitude: uni.getStorageSync('location').longitude
					}).then(res => {
						this.params.province = res.province ? res.province : ''
						this.params.city = res.city ? res.city : ''
						this.params.district = res.area ? res.area : ''
						this.params.town = res.town ? res.town : ''
						this.goodsParams.province = this.params.province
						this.goodsParams.city = this.params.city
						this.goodsParams.district = this.params.district
						this.goodsParams.town = this.params.town
						this.params.longitude = res.longitude
						this.params.latitude = res.latitude
						uni.setStorageSync('locationParams', this.params)
						this.getHomeInfo()
					}).catch(err => {
						this.getHomeInfo()
					})
				}else{
					uni.getLocation({
						type: 'wgs84',
						highAccuracyExpireTime: 6000,
						isHighAccuracy: true,
						success: (location) => {
							wxLocation({
								latitude: location.latitude,
								longitude: location.longitude
							}).then(res => {
								this.params.province = res.province ? res.province : ''
								this.params.city = res.city ? res.city : ''
								this.params.district = res.area ? res.area : ''
								this.params.town = res.town ? res.town : ''
								this.goodsParams.province = this.params.province
								this.goodsParams.city = this.params.city
								this.goodsParams.district = this.params.district
								this.goodsParams.town = this.params.town
								this.params.longitude = res.longitude
								this.params.latitude = res.latitude
								uni.setStorageSync('locationParams', this.params)
								this.getHomeInfo()
							}).catch(err => {
								this.getHomeInfo()
							})
						},
						fail: (err) => {
							this.getHomeInfo()
						}
					});
				}
			},
			handleClickClassify(item, index){
				if(item.name === '作物圈'){
					uni.navigateTo({
						url: "/pages/mall/home/cropCircle/index?id=" + item.classifyId
					})
					return
				}
				if(this.classifyIndex === index) return
				this.classifyIndex = index
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.myGoodsList = []
					this.goodsParams.keyword = item.name
					this.goodsParams.page = 1
					this.getGoods()
				}, 300)
			},
			handleClickFirm(item, index){
				if(this.classifyIndex === index) return
				this.classifyIndex = index
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.myGoodsList = []
					this.goodsParams.keyword = item.name
					this.goodsParams.page = 1
					this.getGoods()
				}, 300)
			},
			handleScan(){
				uni.scanCode({
					success: (res) => {
						this.handleSkip(res.result)
					},
					catch (e) {
						uni.$u.toast('扫码失败,请重新扫描');
					}
				});
			},
			handleActivity(item){
				this.handleSkip(item.link, item)
			},
			handleSkip(url, data){
				// 判断是否为https://erp.tevv.com.cn
				if(url.indexOf('erp.tevv.com.cn') !== -1){
					let str = this.getString(url, '/#/', '?')
					if(str === 'news'){
						console.log('新闻');
					} else if(str === 'coupon'){
						uni.navigateTo({
							url: "/pages/mall/home/coupon/index"
						})
					} else if(str === 'goods'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/goods/goodsDetail?id=" + id
						})
					} else if(str === 'contact'){
						// uni.navigateTo({
						// 	url: "/pages/mall/home/activity/index?id=" + 36
						// })
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/contact/index?id=" + id
						})
					} else if(str === 'shops'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/shop/index?id=" + id
						})
					} else if(str === 'activity'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/activity/index?id=" + id
						})
					} else if(str === 'search'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/search/index?id=" + id
						})
					} else if(str === 'extend'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/activity/extend?id=" + id
						})
					} else if(str === 'discount'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/activity/discountSection/discount?id=" + id
						})
					} else{
						console.log('外链');
					}
				}else{
					this.getGoodsInfo(url)
				}
			},
			handleSearch() {
                uni.navigateTo({
					url: "/pages/mall/home/search/index"
				})
			},
			handleGoods(id){
				uni.navigateTo({
					url: "/pages/mall/home/goods/goodsDetail?id=" + id
				})
			},
			getGoodsInfo(CODE){
				codeSearch({
					goods_keyword: CODE
				}).then(res => {
					if(res.length > 0 && !res[0].goods_name){
						return uni.$u.toast('暂无信息');
					}
					uni.navigateTo({
						url: "/pages/mall/home/search/index?id=" + res[0].goods_name
					})
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			getHomeInfo() {
				mallHomeV3(this.params).then(res => {
					if(res.ad_list.length > 0){
						res.ad_list.forEach(item =>{
							if(item.id === 4){
								this.swiperList = item.data
							}else if(item.id === 9){
								this.brandList = item.data
							}
						})
					}
					if(res.activity_list.length > 0){
						this.tabList = res.activity_list.map((item, index) => {
							return {
								name: item.name,
								classifyId: item.id
							}
						})
					}
					this.goodsParams.keyword = this.tabList[0].name
					this.getGoods()
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getGoods(){
				this.loadStatus = 'loading';
				mallSearch(this.goodsParams).then((res) => {
					if (this.goodsParams.page == 1) {
						this.myGoodsList = res.list
					} else {
						this.myGoodsList = [...this.myGoodsList, ...res.list]
					}
					if (this.myGoodsList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.goodsParams.size) {
						this.loadStatus = 'viewmore';
					} else if (res.count === this.myGoodsList.length) {
						this.loadStatus = 'viewmore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			handleLoad(){
				if(this.classIndex === 0){
					if (this.loadStatus != 'loadmore') {
						return false
					}
					this.loadStatus = 'loading'
					this.goodsParams.page += 1
					setTimeout(() => {
						this.getGoods()
					}, 100);
				}else{
					if (this.loadStatus != 'loadmore') {
						return false
					}
					this.loadStatus = 'loading'
					this.goodsParams.page += 1
					setTimeout(() => {
						this.getGoods()
					}, 100);
				}
			},
			handleGoSearch(){
				let name = this.tabList[this.classifyIndex].name
				uni.navigateTo({
					url: "/pages/mall/home/search/index?id=" + (name === '植物调节剂' ? '植物生长调节剂' : name)
				})
			},
			getString(str, start, end) {
			    var parts = str.split(start);
			    if (parts.length === 2) {
			        return parts[1].split(end)[0];
			    }
			    return null;
			},
			handleChangeClass(index){
				if(index === this.classIndex) return
				this.classIndex = index
				this.classifyIndex = 0
				if(this.classIndex === 0){ // 商品
					this.myGoodsList = []
					this.goodsParams.keyword = this.tabList[0].name
					this.goodsParams.page = 1
					this.getGoods()
				}else{ // 厂商
				    if(this.firmTabList.length <= 0){ // 当厂家列表为空的时候，也是第一次才去获取厂家列表
						this.getMerchantMallFactoryList('first')
					}else{
						this.goodsParams.keyword = this.firmTabList[0].name
						this.goodsParams.page = 1
						this.myGoodsList = []
						this.getGoods()
					}
				}
			},
			getMerchantMallFactoryList(first){
				merchantMallFactoryListDetail(this.firmParams).then((res) => {
					this.firmTabList = res.list
					
					if(first){// 当厂家列表为空的时候，也是第一次才去获取厂家列表
						this.goodsParams.keyword = this.firmTabList[0].name
						this.myGoodsList = []
						this.getGoods()
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			getMerchantMallFactoryProductList(){
				this.loadStatus = 'loading';
				merchantMallFactoryProductList(this.firmGoodsParams).then((res) => {
					if (this.firmGoodsParams.page == 1) {
						this.myGoodsList = res.list
					} else {
						this.myGoodsList = [...this.myGoodsList, ...res.list]
					}
					if (this.myGoodsList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.firmGoodsParams.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.myGoodsList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
		}
	}
</script>

<style>
	page {
		background-color: #f0f3f8;
	}
</style>
<style lang="scss" scoped>
	.box {
		width: 100%;
		font-size: 26rpx;

		
		.swiper{
			width: 100%;
			height: 350rpx;
			image{
				width: 100%;
				height: 350rpx;
			}
		}

		.activity {
			padding: 10rpx;
			display: flex;
			flex-wrap: wrap;
			background-color: #fff;

			.item {
				margin: 15rpx 0rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				width: 25%;
				font-size: 22rpx;
				color: #7c7d7f;
				.img{
					width: 70rpx;
					height: 70rpx;
					border-radius: 50%;
					image {
						width: 70rpx;
						height: 70rpx;
						border-radius: 50%;
					}
				}
			}
		}
		.content{
			background-color: #fff;
			.search {
				padding: 10rpx 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				width: 100%;
				height: 44px;
				background-color: #00a0ac;
				color: #fff;
				z-index: 9;
			
				.icon {
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					font-size: 18rpx;
				}
			
				.item {
					padding: 0rpx 20rpx;
					margin: 0rpx 20rpx;
					display: flex;
					align-items: center;
					height: 100%;
					background-color: #fff;
					border-radius: 10rpx;
					color: #999;
					font-size: 24rpx;
					flex: 1;
				}
			}
		    .product{
				display: flex;
				.left{
					width: 25vw;
					background-color: #f3f4f6;
					
					.left_tab{
						width: 100%;
						height: 70rpx;
						text-align: center;
						line-height: 70rpx;
						border-bottom: 1rpx solid #f0f3f8;
						background-color: #fff;
						font-size: 24rpx;
					}
					.left_class{
						overflow-y: scroll;
						padding-bottom: 50px;
						.left_item{
							padding: 10rpx 10rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							min-height: 120rpx;
							width: 100%;
							text-align: center;
							font-size: 22rpx;
						}
						.left_active{
							color: #00a0ac;
							background-color: #fff;
						}
					}
				}
				.right{
					width: 75vw;
					.right_tab{
						display: flex;
						align-items: center;
						width: 100%;
						height: 70rpx;
						border-bottom: 1rpx solid #f0f3f8;
						font-size: 24rpx;
						view{
							width: 100%;
							text-align: center;
							line-height: 70rpx;
						}
						.tab_active{
							color: #00a0ac;
						}
					}
					.right_product{
						padding: 0rpx 20rpx;
						padding-bottom: 50px;
						width: 75vw;
						.right_item{
							padding: 20rpx 0rpx 10rpx;
							border-bottom: 1rpx solid #f3f4f6;
							.info{
								display: flex;
								.img{
									margin-right: 10rpx;
									image{
										width: 160rpx;
										height: 160rpx;
									}
								}
								.info_content{
									.name{
										font-size: 25rpx;
									}
									.unit{
										display: inline-block;
										padding: 2rpx 10rpx;
										font-size: 22rpx;
										background-color: #f3f4f6;
										color: #666;
									}
									.price{
										font-size: 26rpx;
										color: orangered;
									}
								}
							}
							.btn{
								padding: 0rpx 10rpx;
								display: flex;
								justify-content: flex-end;
								view{
									padding-left: 20rpx;
								}
							}
						}
					}
				}
			}
		}
	}
</style>