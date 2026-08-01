<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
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
		<view style="height: 44px;width: 100%;"></view>
		<view class="tip" v-if="tipList.length > 0">
			<u-notice-bar color="#fff" bgColor="#00a0ac" :text="tipList[0].name"></u-notice-bar>
		</view>
		<view class="swiper" v-if="swiperList.length > 0">
			<swiper
			    style="width: 100%;height: 315rpx;"
				autoplay
				indicator-dots
				circular
				indicator-color="rgba(255, 255, 255, .3)"
				indicator-active-color="#fff">
			    <swiper-item v-for="(item, index) in swiperList" :key="item.id" class="spitem">
				   <image @click="handleActivity(item)" :src="handleDetailImgUrl(item.image)" mode="aspectFill"></image>
			    </swiper-item>
			</swiper>
		</view>
		<view :class="['classify', brandList.length > 4 && brandList.length < 8 ? 'classify1' : 'classify2']" v-if="brandList.length > 0">
			<view class="item" v-for="(item, index) in brandList" :key="item.id" @click="handleActivity(item)">
				<view class="img">
					<image :src="handleDetailImgUrl(item.image)" mode="aspectFill"></image>
				</view>
				{{item.name}}
			</view>
		</view>
		<view class="product">
			<view :class="['left', isFixed ? 'isFixed1' : '']" :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 44px)`, top: `calc(${statusBarHeight + 88}px )`}" v-show="classIndex === 0">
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
			<view :class="['left', isFixed ? 'isFixed1' : '']" :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 44px)`, top: `calc(${statusBarHeight + 88}px )`}" v-show="classIndex === 1">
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
			<view class="left" :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 44px)`}" v-if="isFixed"></view>
			<view class="right" :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 44px)`}">
				<view :class="['right_tab', isFixed ? 'isFixed2' : '']" :style="{top: `calc(${statusBarHeight + 88}px )`}">
					<view :class="[classIndex === 0 ? 'tab_active' : '']" @click="handleChangeClass(0)">
						商品
					</view>
					<view :class="[classIndex === 1 ? 'tab_active' : '']" @click="handleChangeClass(1)">
						厂商
					</view>
				</view>
				<!-- height: `calc(100vh - ${statusBarHeight + 44}px - 44px - 70rpx)`, -->
				<view
					class="right_product"
				    :style="{width: '75vw', 'box-sizing': 'border-box'}">
					<view class="right_item" :style="{borderBottom: item.adName ? '' : '1rpx solid #f3f4f6'}" v-for="(item, index) in myGoodsList" :key="item.goods ? item.goods.goods_id : item.goods_id" @click="handleGoods(item)">
						<view class="ad" v-if="item.adName" v-show="item.isShow">
							<view class="ad_img">
								<image :src="item.adImage" mode="aspectFill"></image>
							</view>
							<view class="ad_content">
								<view class="ad_name bc-line-1">
									{{item.adName}}
								</view>
								<view class="ad_info">
									<view class="text bc-line-2">
										{{item.adInfo}}
									</view>
								</view>
							</view>
							<view class="close" @click.stop="item.isShow = false">
								<image src="/static/icon-close.png" mode=""></image>
							</view>
						</view>
						<view class="info" v-else>
							<view class="img">
								<image v-if="item.goods ? item.goods.goods_image : item.goods_image" :src="handleImgUrl(item.goods ? item.goods.goods_image : item.goods_image)" mode=""></image>
								<image v-else src="/static/images/status/noimg.png" mode=""></image>
							</view>
							<view class="info_content">
								<view class="name bc-line-3">
									<text class="self" v-if="item.goods_owner && item.goods_owner == 18">自营</text>
									<text class="self1" v-if="item.label_info && item.label_info.b == 1">次日达</text>
									{{item.goods ? item.goods.goods_name : item.goods_name}}
								</view>
								<view class="unit" v-if="item.goods ? item.goods.goods_unit : item.goods_unit">
									{{(item.goods ? item.goods.goods_unit  : item.goods_unit )? ((item.goods ? item.goods.goods_unit  : item.goods_unit )+ ((item.goods ? item.goods.goods_unit_name  : item.goods_unit_name )&& (item.goods ? item.goods.goods_unit_name : item.goods_unit_name).length > 2 ? (item.goods ? item.goods.goods_unit_name : item.goods_unit_name).slice(0,(item.goods ? item.goods.goods_unit_name : item.goods_unit_name).indexOf('/')) : '') + ' x ' + ((item.goods ? item.goods.goods_unit_scale  : item.goods_unit_scale )+ (item.goods ? item.goods.goods_spec : item.goods_spec))) : ''}}
								</view>
								<view class="dis_price bc-line-1" v-if="Number(item.price) < Number(item.goods_web_price)">
									<text>￥{{item.goods_web_price}}</text><text>￥</text><text>{{item.price}}</text><text>折后价</text>
								</view>
								<view class="price bc-line-1" v-else>
									<text>￥</text><text>{{item.goods_web_price}}</text>
								</view>
							</view>
						</view>
					</view>
					<bc-loadmore :status="loadStatus" @handleClick="handleGoSearch"></bc-loadmore>
				</view>
			</view>
		</view>
		<view class="pop" v-if="popShow">
			<view class="pop_content">
				<view class="pop_swiper">
					<image @click="handleActivity(popData, 'pop')" :src="handleDetailImgUrl(popData.image)" mode="aspectFill"></image>
				</view>
				<view class="pop_close" @click="popShow = false">
					<image src="/static/icons/closepop.png" mode=""></image>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mallHomeV3,
		wxLocation,
		userCompanyDeliverAddressList,
		merchantMallFactoryListDetail,
		memberDayList,
		mallSearch,
		mallActivityPage,
		adminBxtAdList
	} from '@/api/mall.js'
	import {
		codeSearch
	} from '@/api/goods.js'
	export default {
		props:{
			isFixed:{
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				statusBarHeight: 0,
				tipList: [],
				swiperList: [],
				brandList: [],
				popList: [],
				popData: {},
				popShow: false,
				params: {
					province: "",
					city: "",
					district: "",
					town: "",
					longitude: "",
					latitude: "",
					version: 1,
					goods_page: 1,
					goods_size: 1,
				},
				timer: null,
				loadStatus: 'loading',
				myGoodsList: [],
				classIndex: 0,
				classifyIndex: 0,
				tabList: [],
				firmTabList: [],
				goodsParams: {
					desc: "123",
					order_by: "",
					page: 1,
					size: 20,
					keyword: "",
					search_type: 1,
					province: "",
					city: "",
					district: "",
					town: "",
					longitude: "",
					latitude: "",
					goods_brand: "",
					activity_id: ""
				},
				firmParams: {
					desc: "yes",
					order_by: "priority",
					page: 1,
					size: 10000,
					keyword: ""
				},
				adList: []
			}
		},
		created() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.handleGetBeforeAddress()
			
		},
		destroyed(){
			clearTimeout(this.timer)
		},
		methods: {
			handleGetBeforeAddress(){
				// #ifdef APP-PLUS
				// 判断app首页有无locationParams存储
				if(uni.getStorageSync('locationParams')){
					let res = uni.getStorageSync('locationParams')
					this.params.province = res.province ? res.province : ''
					this.params.city = res.city ? res.city : ''
					this.params.district = res.district ? res.district : ''
					this.params.town = res.town ? res.town : ''
					this.params.longitude = res.longitude
					this.params.latitude = res.latitude
					this.getHomeInfo()
				}else{
					this.handelGetAddress()
				}
				//#endif
				// #ifdef H5
				this.getHomeInfo()
				//#endif
			},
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
			handleActivity(item, type){
				this.handleSkip(item.link, item)
				if(type && type === 'pop'){
					this.popShow = false
				}
			},
			handleGoods(item){
				// 判断是否为广告内容
				if(item.adId){
					// 判断是网站还是视频还是图文
					if(item.jumpType == 6){ // 视频
						uni.navigateTo({
							url: '/pages/advertisement/adVideo?res=' + encodeURIComponent(JSON.stringify(item))
						})
					}else if(item.jumpType == 7){ // 图文
						uni.navigateTo({
							url: '/pages/advertisement/adImage?res=' + encodeURIComponent(JSON.stringify(item))
						})
					}else{
						const wv = plus.webview.open(item.adUrl);
					}
					return
				}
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
					} else if(str === 'homeActivity'){
						let id = this.getString(url, '?id=')
						uni.navigateTo({
							url: "/pages/mall/home/homeActivity/index?id=" + id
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
							if(item.id === 15){
								this.swiperList = item.data
							}else if(item.id === 16){
								this.brandList = item.data
							}else if(item.id === 18){
								this.popList = item.data
								if(this.popList.length > 0){
									this.getPopList()
								}
							}else if(item.id === 20){
								this.tipList = item.data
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
					// this.goodsParams.goods_brand = this.tabList[0].name
					this.goodsParams.activity_id = this.tabList[0].classifyId
					this.goodsParams.province = this.params.province
					this.goodsParams.city = this.params.city
					this.goodsParams.district = this.params.district
					this.goodsParams.town = this.params.town
					this.handleGetAdList()
					this.$nextTick(() =>{
						this.getPlaceholderTop()
					})
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleGetAdList(){
				adminBxtAdList({
					place_id: '5',
					page: 1,
					size: 100,
					desc: "yes",
					order_by: "id"
				}).then((res) => {
					this.adList = res.list
				}).finally(err =>{
					this.getGoods()
				})
			},
			getGoods(){
				this.loadStatus = 'loading';
				let apiName = this.classIndex === 0 ? mallActivityPage : mallSearch
				apiName(this.goodsParams).then((res) => {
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
					
					if(this.myGoodsList.length > 0 && this.adList.length > 0 && this.adList[this.goodsParams.page -1]){
						this.myGoodsList.push({
							goods_id: 'ad' + Date.now(),
							isShow: true,
							adId: this.adList[this.goodsParams.page -1].ad_id,
							adName: this.adList[this.goodsParams.page -1].ad_name,
							adImage: this.adList[this.goodsParams.page -1].ad_image,
							adVideo: this.adList[this.goodsParams.page -1].ad_video,
							adInfo: this.adList[this.goodsParams.page -1].ad_info,
							adUrl: this.adList[this.goodsParams.page -1].ad_url,
							jumpType: this.adList[this.goodsParams.page -1].jump_type,
							jumpInfo: this.adList[this.goodsParams.page -1].jump_info,
							jumpTypeInfo: this.adList[this.goodsParams.page -1].jump_type_info
						})
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			handleMallHomeLoad(){
 				if (this.loadStatus != 'loadmore') {
 					return false
 				}
 				this.loadStatus = 'loading'
 				this.goodsParams.page += 1
 				setTimeout(() => {
 					this.getGoods()
 				}, 100);
 			},
			getPlaceholderTop() {
			      const query = uni.createSelectorQuery().in(this)
			      query.select('.product')
			        .boundingClientRect(res => {
					  this.$emit('sendTop', res.top)
			        }).exec()
			    },
			handleChangeClass(index){
				if(index === this.classIndex) return
				this.classIndex = index
				this.classifyIndex = 0
				if(this.classIndex === 0){ // 商品
				    this.goodsParams.keyword = ""
					this.myGoodsList = []
					// this.goodsParams.goods_brand = this.tabList[0].name
					this.goodsParams.activity_id = this.tabList[0].classifyId
					this.goodsParams.page = 1
					this.getGoods()
				}else{ // 厂商
				    this.goodsParams.goods_brand = ""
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
					// this.goodsParams.goods_brand = item.name
					this.goodsParams.activity_id = item.classifyId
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
			handleGoSearch(){
				let name = this.tabList[this.classifyIndex].name
				uni.navigateTo({
					url: "/pages/mall/home/search/index?id=" + (name === '植物调节剂' ? '植物生长调节剂' : name)
				})
			},
			getPopList(){
				memberDayList({
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 100,
					id: "",
					is_always: 1,
					is_going: 4
				}).then(res => {
					// 如果首页活动列表为空，就判断popList弹窗列表里面是否有储值弹窗，有就直接展示储值弹窗
					if(res.list.length <= 0) {
						let hasPop = this.popList.find(item => item.name === '储值弹窗活动')
						if(hasPop){
							this.popData = hasPop
							this.popShow = true
						}
					}else{
					// 如果首页活动列表不为空，则判断popList弹窗列表在首页活动列表是否存在，判断有无周月活动，优先显示，再显示储值活动，最后再是常驻活动
						const newArr = this.popList.map(item => this.getString(item.link, '?id='))
						const newData = this.findPriorityIndex(res.list, newArr)
						if(newData !== -1){ // 周月活动，优先显示
							if(newData.dayType === 2 || newData.dayType === 1){
								this.popData = this.popList[newData.dayIndex]
								this.popShow = true
							}else{
								let hasPop = this.popList.find(item => item.name === '储值弹窗活动')
								if(hasPop){ // 再显示储值活动
									this.popData = hasPop
									this.popShow = true
								}else{ //最后再是常驻活动
									this.popData = this.popList[newData.dayIndex]
									this.popShow = true
								}
							}
						}
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			findPriorityIndex(activities, ids) {
			    if (!ids || ids.length === 0) return -1; // 如果没有ids，返回-1
			    // 1. 遍历第二个数组，找到第一个匹配的id，并按优先级返回
			    for (let i = 0; i < ids.length; i++) {
			        const id = ids[i];
			        // 在第一个数组中找到对应的活动
			        const activity = activities.find(act => String(act.id) === String(id));
			        if (activity) {
			            // 检查day_type是否符合优先级
			            if (activity.day_type === 2) return {dayType: 2, dayIndex: i}; // 最高优先级，直接返回当前索引
			        }
			    }
			    // 2. 如果没有day_type=2，再找day_type=1
			    for (let i = 0; i < ids.length; i++) {
			        const id = ids[i];
			        const activity = activities.find(act => String(act.id) === String(id));
			        if (activity && activity.day_type === 1) return {dayType: 1, dayIndex: i};
			    }
			    // 3. 最后找day_type=3
			    for (let i = 0; i < ids.length; i++) {
			        const id = ids[i];
			        const activity = activities.find(act => String(act.id) === String(id));
			        if (activity && activity.day_type === 3) return {dayType: 3, dayIndex: i};
			    }
			    // 4. 如果没有任何匹配，返回-1
			    return -1;
			},
			getString(str, start, end) {
			    var parts = str.split(start);
			    if (parts.length === 2) {
			        return parts[1].split(end)[0];
			    }
			    return null;
			}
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
		.search {
			position: fixed;
			left: 0;
			top: 0;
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
		.tip{
			::v-deep .u-notice-bar{
				padding: 5rpx 20rpx 10rpx !important;
			}
		}	
		.swiper{
			margin-bottom: 20rpx;
			width: 100%;
			height: 315rpx;
			image{
				width: 100%;
				height: 315rpx;
			}
		}
		.classify {
			margin-bottom: 20rpx;
			padding: 10rpx;
			display: flex;
			background-color: #fff;

			.item {
				margin: 15rpx 0rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				width: 25%;
				font-size: 22rpx;
				color: #7c7d7f;
				flex-shrink: 0;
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
		.classify1{
			flex-wrap: nowrap;
			overflow-x: scroll;
			.item{
				width: 22%;
			}
		}
		.classify2{
			flex-wrap: wrap;
			.item{
				width: 25%;
			}
		}
		.product{
			display: flex;
			background-color: #fff;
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
					width: 75vw;
					height: 70rpx;
					border-bottom: 1rpx solid #f0f3f8;
					font-size: 24rpx;
					background-color: #fff;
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
					background-color: #fff;
					.right_item{
						.info{
							padding: 20rpx 0rpx 10rpx;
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
								.unit{
									display: inline-block;
									padding: 2rpx 10rpx;
									font-size: 22rpx;
									background-color: #f3f4f6;
									color: #666;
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
							}
						}
						.ad{
							padding: 20rpx 0rpx 10rpx;
							position: relative;
							display: flex;
							.ad_img{
								margin-right: 10rpx;
								image{
									width: 200rpx;
									height: 130rpx;
									border-radius: 10rpx;
									vertical-align: bottom;
								}
							}
							.ad_content{
								flex: 1;
								.ad_name{
									margin-bottom: rpx;
									font-size: 26rpx;
									color: #333;
								}
								.ad_info{
									padding-right: 50rpx;
									font-size: 20rpx;
									color: #909090;
								}
							}
							.close{
								position: absolute;
								right: 10rpx;
								bottom: 10rpx;
								image{
									width: 38rpx;
									height: 38rpx;
									vertical-align: bottom;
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
			.isFixed1{
				position: fixed;
				top: 88px;
				left: 0;
				z-index: 1;
			}
			.isFixed2{
				position: fixed;
				top: 88px;
				left: 25vw;
				z-index: 1;
			}
		}
	    .pop{
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background-color: rgba(0,0,0, .4);
			z-index: 999;
			.pop_content{
				position: absolute;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				width: 70vw;
				.pop_swiper{
					height: 625rpx;
					image{
						width: 100%;
						height: 625rpx;
					}
				}
				.pop_close{
					margin-top: 35rpx;
					display: flex;
					justify-content: center;
					image{
						width: 65rpx;
						height: 62rpx;
					}
				}
			}
		}
	}
</style>