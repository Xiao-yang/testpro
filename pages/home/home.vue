<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" v-if="!isWarehouseKeeper">
		<bc-title title="宝秤宝乡通" rightBtn="帮助" @rightClick="handleGo(4)"></bc-title>
		<view class="content" :style="{ 'paddingTop': `calc(20rpx)`}">
			<view class="imgs">
				<swiper
				    style="width: 100%;height: 150px;"
					autoplay
					indicator-dots
					circular
					indicator-color="rgba(255, 255, 255, .3)"
					indicator-active-color="#fff">
				    <swiper-item v-for="(item, index) in swiperlist" :key="index" class="spitem">
					   <image @click="handleClick(index)" :src="handleDetailImgUrl(item.ad_image)" mode=""></image>
				    </swiper-item>
				</swiper>
			</view>
			<view class="top" @click="handleGo(2)" v-if="isPDA">
				<view class="top_btn">
					<image style="transform: rotate(180deg);" src="@/static/next.png" mode=""></image>
					<view>
						<text>按</text>
						<text>键</text>
						<text>扫</text>
						<text>码</text>
					</view>
				</view>
				<view class="text">
					<view class="title">
						<view>入库出库</view>
						<view>销售记账</view>
						<view>收款</view>
					</view>
					<view class="img">
						<image src="@/static/test10.png" mode=""></image>
					</view>
				</view>
				<view class="top_btn">
					<view>
						<text>按</text>
						<text>键</text>
						<text>扫</text>
						<text>码</text>
					</view>
					<image src="@/static/next.png" mode=""></image>
				</view>
			</view>
			<view class="bottom" v-if="isPDA">
				<view class="item">
					<view class="item1" @click="handleGo(1)">
						<view class="img">
							<image src="@/static/images/xs.png" mode=""></image>
						</view>
						<view class="text">
							采购
						</view>
					</view>
					<view class="item1" @click="handleGo(6)">
						<view class="img">
							<image src="@/static/icons/tz.png" mode=""></image>
						</view>
						<view class="text">
							台账
						</view>
					</view>
					<view class="item1" @click="handleGo(8)">
						<view class="img">
							<image src="@/static/icons/xcxwd.png" mode=""></image>
						</view>
						<view class="text">
							小程序网店
						</view>
					</view>
				</view>
			</view>
			<view class="other">
				<view class="other_item" @click="handleGo(7)">
					<view class="img">
						<image src="/static/icons/mall.png" mode=""></image>
					</view>
					<view class="text">
						<view>宝乡通商城</view>
						<view>发现新品好物</view>
					</view>
					<view class="btn">
						<view>去逛逛</view>
					</view>
				</view>
			</view>
			<view class="mall_title" v-if="(promotionList.length > 0 || waterfallFlowList.length > 0) && (reviewStatus == 2 || isPDA )">
				<view class="mall_icon"></view>
				<view class="mall_text">商城活动</view>
			</view>
			<view class="promotion" v-if="promotionList.length > 0 && (reviewStatus == 2 || isPDA )">
				<view class="promotion_content">
					<view class="item" v-for="(item, index) in promotionList" :key="item.id" @click="handleActivity(item)">
						<view class="title bc-line-1" v-if="item.desc">
							{{item.desc}}
						</view>
						<view class="img">
							<image :src="handleDetailImgUrl(item.image)" mode="aspectFill"></image>
						</view>
					</view>
				</view>
			</view>
			<view class="waterfallFlow" v-if="waterfallFlowList.length > 0">
				<view class="waterfallFlow_content">
					<view class="item" v-for="(item, index) in waterfallFlowList" :key="item.id" @click="handleActivity(item)">
						<image :src="handleDetailImgUrl(item.image)" mode="aspectFill"></image>
					</view>
				</view>
			</view>
			<view class="mall_title" v-if="goodsList.length > 0">
				<view class="mall_icon"></view>
				<view class="mall_text">商城商品</view>
			</view>
			<view class="waterfallFlow" v-if="goodsList.length > 0">
		    	<view class="waterfallFlow_goods" style="margin-top: 20rpx;">
		    		<view class="item" v-for="item in goodsList" :key="item.goods_id" @click="handleGoods(item)">
		    			<view class="image">
		    				<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" :lazy-load="true" mode="aspectFill"></image>
		    				<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
		    			</view>
		    			<view class="info">
		    				<view class="name bc-line-2">
								<text class="self" v-if="item.goods_owner && item.goods_owner == 18">自营</text>
								<text class="self1" v-if="item.label_info && item.label_info.b == 1">次日达</text>
		    					{{item.goods_name}}
		    				</view>
		    				<view class="dis_price bc-line-1" v-if="Number(item.price) < Number(item.goods_web_price)">
		    					<text>￥{{item.goods_web_price}}</text><text>￥</text><text>{{item.price}}</text><text>折后价</text>
		    				</view>
		    				<view class="price bc-line-1" v-else>
		    					<text>￥</text><text>{{item.goods_web_price}}</text>
		    				</view>
		    				<view class="unit">
		    					<view class="">
		    						{{item.goods_unit ? (item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + '*' + (item.goods_unit_scale + item.goods_spec)) : ''}}
		    					</view>
		    				</view>
		    			</view>
		    		</view>
		    	</view>
				<bc-loadmore :status="loadStatus" v-if="goodsList.length > 0"></bc-loadmore>
		    </view>
		</view>
		<!-- PDA扫码组件 -->
		<scan-code v-if="isPDA"></scan-code>
		<Popover v-if="showPop" @close="handleClose" @handleGo="handleGoPage"></Popover>
		<view class="mask" v-if="showGuide">
			<image :src="`/static/zhidaoye/${guideIndex}.png`" mode=""></image>
			
			<view class="skip" @click="handleGuideClose">
				{{closename}}
			</view>
			<view class="btn">
			    <view @click="handleLast" v-show="guideIndex !== 0">
			    	上一步
			    </view>
				<view @click="handleNext">
					{{guideIndex === 8 ? '完成' : '下一步'}}
				</view>
			</view>
		</view>
		
		<!-- app更新组件 -->
		<!-- #ifdef APP-PLUS -->
		<bc-update-modal></bc-update-modal>
		<!-- #endif -->
		<bc-permission-tip :show="showTip" title="获取位置信息申请说明" content="我们将获取系统获取位置信息功能,为您匹配附近的可售商品"></bc-permission-tip>
	</view>
    <view class="box" v-else>
		<bc-title title="仓库管理"></bc-title>
		<view class="warehouse">
			<view class="warehouse_info">
				<view class="name">
					{{warehouseInfo.user_nickname}}
				</view>
				<view class="new" v-if="notifyList.length > 0 && notifyList[0].message_status !== 2" @click="handleNotify">
				    <u-icon name="bell-fill" color="red" size="35rpx"></u-icon>
					<view class="">{{notifyList[0].title}}</view>
					<view class="badge">
						<u-badge max="99" :value="notifyCount"></u-badge>
					</view>
				</view>
				<view class="new" v-else @click="handleNotify">
					暂无新消息
				</view>
			</view>
			<view class="warehouse_box" v-for="item in warehouseManage" :key="item.id">
				<view class="warehouse_title">
					<view class="icon"></view>
					<text>{{item.title}}</text>
				</view>
				<view class="warehouse_item" v-for="(it, i) in item.content" :key="i" @click="handleGoWarehouse(it.id)">
					<image :src="it.img" mode=""></image>
					<view class="">{{it.text}}</view>
				</view>
			</view>
		</view>
		<!-- PDA扫码组件 -->
		<scan-code></scan-code>
		<!-- app更新组件 -->
		<!-- #ifdef APP-PLUS -->
		<bc-update-modal></bc-update-modal>
		<!-- #endif -->
    </view>
</template>

<script defer>
	import { requestAndroidPermission, gotoAppPermissionSetting } from '@/util/permission.js'
	import scanCode from "../../components/scan-code.vue";
	import { pushDeviceBind } from '@/api/user.js'
	import { detailCompany, loginWithPassword } from '@/api/company.js'
	import { merchantMyNotifyMessageList } from '@/api/warehouse.js'
	import { adList } from '@/api/advertisement.js'
	import { EventBus } from '@/util/eventBus.js';
	import {
		mallHomeV3,
		wxLocation,
		userCompanyDeliverAddressList
	} from '@/api/mall.js'
	export default {
		components: {
			scanCode
		},
		data() {
			return {
				showPop: false,
				showGuide: false,
				// 导航栏高度
				navBarHeight: 90,
				value: '',
				disabled: false,
				qrValue: '',
				code: '',
				swiperlist: [],
				params:{
				    desc: "",
					order_by: "",
					page: 1,
					size: 20,
					place_id: "1",
					ad_type: "",
					device_id: ""
				},
				guideIndex: 0,
				closename: '跳过',
				isWarehouseKeeper: false,
				warehouseManage: [
					{id: 3, title: '宝乡通销售出库管理', content: [
						{id: 2, img: '/static/icons/chuku.png', text: '按销售单出库'},
						{id: 11, img: '/static/icons/chuku2.png', text: '线下销售单出库'},
						{id: 7, img: '/static/icons/spck.png', text: '商品出库'},
						{id: 8, img: '/static/icons/chuku1.png', text: '销售订单商品列表'},
						{id: 12, img: '/static/icons/wuliu.png', text: '物流线路列表'},
					]},
					{id: 6, title: '小程序销售出库管理', content: [
						{id: 9, img: '/static/icons/xcxck.png', text: '小程序销售单出库'},
						{id: 10, img: '/static/icons/xcxsp.png', text: '小程序销售单商品列表'}
					]},
					{id: 2, title: '采购入库管理', content: [
						{id: 1, img: '/static/icons/ruku.png', text: '按进货单入库'},
						{id: 6, img: '/static/icons/sprk.png', text: '商品入库'},
					]},
					{id: 1, title: '库存管理', content: [
						{id: 3, img: '/static/icons/Inventory.png', text: '库存盘点'}
					]},
					{id: 4, title: '退货管理', content: [
						{id: 5, img: '/static/icons/thd.png', text: '销售退货列表'}
					]},
					{id: 5, title: '调拨管理', content: [
						{id: 4, img: '/static/icons/db.png', text: '仓库调拨'}
					]}
				],
				warehouseInfo: {},
				notifyList: [],
				timer: null,
				notifyCount: 0,
				promotionList: [],
				waterfallFlowList: [],
				params1: {
					province: "",
					city: "",
					district: "",
					town: "",
					longitude: "",
					latitude: "",
					version: 1,
					goods_page: 1,
					goods_size: 0,
				},
				goodsList: [],
				goodsParams: {
					province: "",
					city: "",
					district: "",
					town: "",
					longitude: "",
					latitude: "",
					version: 1,
					goods_page: 1,
					goods_size: 10,
					goods_words: ''
				},
				loadStatus: 'loading',
				showTip: false,
				reviewStatus: 0
			};
		},
		onLoad() {
			// 判断是否为仓管身份
			if(uni.getStorageSync('warehouseKeeper')){
				this.isWarehouseKeeper = true
				this.warehouseInfo = uni.getStorageSync('userInfo')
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
				this.getNotifyMessageList()
				this.getNewNotify()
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
				
				if(uni.getStorageSync('auth_token')){
					// 商城首页接口复制到app首页
					// #ifdef APP-PLUS
					this.handelGetAddress()
					//#endif
					// #ifdef H5
					this.getHomeInfo()
					//#endif
					this.getAdList()
				}
			}
			
			if(this.isLogin){
				if(!uni.getStorageSync('showGuide')){
					uni.hideTabBar()
					this.guideIndex = 0
					this.showGuide = true
				}
			}
		},
		onShow() {
			this.handleGetCompanyInfo()
			if(!this.isLogin && this.platform === 'android'){
				uni.$u.toast('未登录，请前往登录');
				setTimeout(() =>{
					uni.redirectTo({
						url: '/pages/login/phoneLogin'
					})
				},500)
			} else if (!this.isLogin && this.platform === 'ios'){
				uni.showLoading({
				  title: "游客登录中..",
				  mask: true
				})
				loginWithPassword({
					phone: "18011111113",
					password: "Xt78un#Gj"
				}).then(res =>{
					this.$store.commit('user/login', res);
					uni.setStorageSync('auth_token',res.token)
					uni.setStorageSync('userInfo',res)
					uni.setStorageSync('tourist', res.user_id)
					this.isLogin = true
					uni.reLaunch({
						url: "/pages/home/home"
					})
				}).catch(err =>{
					uni.$u.toast('游客登录失败，即将跳转登录页面');
					setTimeout(() =>{
						uni.redirectTo({
							url: '/pages/login/phoneLogin'
						})
					},500)
				}).finally(() =>{
					uni.hideLoading()
				})
			} else {
				//#ifdef APP-PLUS
				if(!uni.getStorageSync("CID")){
					this.bindCID()
				}
				//#endif
			}
			// uni.$off('scancodedate') // 每次进来先 移除全局自定义事件监听器
			uni.$on('scancodedate', (data) => {
				this.code = data.code
				// 查看订单详情
				if(/^[a-zA-Z]*$/.test(this.code[0]) && this.code.trim().length === 20){
					uni.showLoading({
						title: '加载中'
					});
					uni.$off('scancodedate')
					uni.navigateTo({
						url: `/pages/order/orderDetail?order_code=${this.code}`
					})
				}else{
					this.showPop = true
					this.showGuide = false
					setTimeout(() =>{
						uni.showTabBar()
					},50)
				}
			})
			
			// 接收消息通知
			EventBus.$once('notify', (msg) =>{
				this.getNotifyMessageList()
			})
			EventBus.$once('notifyUpdate', (msg) =>{
				this.getNotifyMessageList()
			})
			
			// 当收货地址修改时，刷新页面
			if(uni.getStorageSync('homeHome')){
				if(uni.getStorageSync('locationParams')){
					let res = uni.getStorageSync('locationParams')
					this.params1.province = res.province ? res.province : ''
					this.params1.city = res.city ? res.city : ''
					this.params1.district = res.district ? res.district : ''
					this.params1.town = res.town ? res.town : ''
					this.params1.longitude = res.longitude
					this.params1.latitude = res.latitude
					this.getHomeInfo()
				}else{
					this.handleGetLocationAddress()
				}
				uni.removeStorageSync('homeHome')
			}
		},
		onPullDownRefresh() {
			if(!uni.getStorageSync('warehouseKeeper')){ // 判断是不是仓管身份
			    this.goodsParams.goods_page = 1
				// 商城首页接口复制到app首页
				// #ifdef APP-PLUS
				this.handelGetAddress()
				//#endif
				// #ifdef H5
				this.getHomeInfo()
				//#endif
				this.handleGetCompanyInfo()
			}
			uni.stopPullDownRefresh(); //停止刷新
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
			this.showPop = false
		},
		onUnload(){
			clearInterval(this.timer)
			EventBus.$off('notify');
			EventBus.$off('notifyUpdate');
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.goodsParams.goods_page += 1
			setTimeout(() => {
				this.getGoodsList()
			}, 100);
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
						this.params1.province = res.list[0].province ? res.list[0].province : ''
						this.params1.city = res.list[0].city ? res.list[0].city : ''
						this.params1.district = res.list[0].district ? res.list[0].district : ''
						this.params1.town = res.list[0].town ? res.list[0].town : ''
						this.params1.longitude = res.list[0].longitude
						this.params1.latitude = res.list[0].latitude
						this.getHomeInfo()
						uni.setStorageSync('locationParams', this.params1)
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
						this.params1.province = res.province ? res.province : ''
						this.params1.city = res.city ? res.city : ''
						this.params1.district = res.area ? res.area : ''
						this.params1.town = res.town ? res.town : ''
						this.params1.longitude = res.longitude
						this.params1.latitude = res.latitude
						uni.setStorageSync('locationParams', this.params1)
						this.getHomeInfo()
					}).catch(err => {
						this.getHomeInfo()
					})
				}else{
					if(this.isPDA){
						this.getLocationInfo()
					}else{
						// 判断是否为安卓移动端
						//#ifdef APP-PLUS
						const systemInfo = uni.getSystemInfoSync();
						if(systemInfo.platform === 'android'){
							this.showTip = true
							requestAndroidPermission('location').then(res =>{
								if(res.data === 1){ //已有权限
									this.getLocationInfo()
								}else{
									this.getHomeInfo()
								}
							}).catch(err =>{
								uni.$u.toast(err.data);
								this.getHomeInfo()
							}).finally(() =>{
								this.showTip = false
							})
						}else{
							this.getLocationInfo()
						}
						//#endif
						
						//#ifdef H5
						this.getLocationInfo()
						//#endif
					}
				}
			},
			getLocationInfo(){
				uni.showLoading({
					title: '加载中'
				});
				uni.getLocation({
					type: 'wgs84',
					highAccuracyExpireTime: 15000,
					isHighAccuracy: true,
					success: (location) => {
						let obj = {
							longitude: location.longitude,
							latitude: location.latitude,
						}
						uni.setStorageSync('location',obj)
						
						wxLocation({
							latitude: location.latitude,
							longitude: location.longitude
						}).then(res => {
							uni.hideLoading()
							this.params1.province = res.province ? res.province : ''
							this.params1.city = res.city ? res.city : ''
							this.params1.district = res.area ? res.area : ''
							this.params1.town = res.town ? res.town : ''
							this.params1.longitude = res.longitude
							this.params1.latitude = res.latitude
							uni.setStorageSync('locationParams', this.params1)
							this.getHomeInfo()
						}).catch(err => {
							uni.hideLoading()
							this.getHomeInfo()
						})
					},
					fail: (err) => {
						uni.hideLoading()
						this.getHomeInfo()
					}
				});
			},
			getHomeInfo() {
				uni.showLoading({
					title: '加载中'
				});
				mallHomeV3(this.params1).then(res => {
					if(res.ad_list.length > 0){
						res.ad_list.forEach(item =>{
							if(item.id === 17){
								this.promotionList = item.data
							}else if(item.id === 19){
								this.waterfallFlowList = item.data
							}
						})
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				}).finally(() =>{
					uni.hideLoading()
				})
				this.goodsParams.province = this.params1.province
				this.goodsParams.city = this.params1.city
				this.goodsParams.district = this.params1.district
				this.goodsParams.town = this.params1.town
				this.getGoodsList()
			},
			getGoodsList(){
				this.loadStatus = 'loading';
				mallHomeV3(this.goodsParams).then((res) => {
					if (this.goodsParams.goods_page == 1) {
						this.goodsList = res.goods_list
					} else {
						this.goodsList = [...this.goodsList, ...res.goods_list]
					}
					if (this.goodsList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.goods_list.length < this.goodsParams.goods_size) {
						this.loadStatus = 'nomore';
					} else if (res.goods_count === this.goodsList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			handleGoods(item){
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
			handleActivity(item, type){
				let url = item.link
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
				}
			},
			getString(str, start, end) {
			    var parts = str.split(start);
			    if (parts.length === 2) {
			        return parts[1].split(end)[0];
			    }
			    return null;
			},
			handleStreamAd(){
				uni.navigateTo({
					url: "/pages/advertisement/streamList"
				})
			},
			handleNext(){
				if(this.guideIndex === 8) {
					if(uni.getStorageSync('showGuide')){
						this.showGuide = false
						setTimeout(() =>{
							uni.showTabBar()
						},50)
						return
					}
					uni.showModal({
						title: '提示',
						content: '是否不再提示',
						cancelText: '关闭',
						confirmText: '不再提示',
						success: res => {
							if (res.confirm) {
								this.showGuide = false
								setTimeout(() =>{
									uni.showTabBar()
								},50)
								uni.setStorageSync('showGuide', true)
							}else{
								this.showGuide = false
								setTimeout(() =>{
									uni.showTabBar()
								},50)
							}
						}
					})
					return
				}
				this.guideIndex += 1
			},
			handleLast(){
				if(this.guideIndex === 0) return
				this.guideIndex -= 1
			},
			handleGuide(){
				uni.hideTabBar()
				this.guideIndex = 0
				this.showGuide = true
				this.closename = '关闭'
			},
			handleGuideClose(){
				this.showGuide = false
				setTimeout(() =>{
					uni.showTabBar()
				},50)
				if(this.closename = '跳过'){
					uni.setStorageSync('showGuide', true)
				}
			},
			handleClick(e){
				if(!this.swiperlist[e].jump_info) return
				if(this.swiperlist[e].jump_type === 5){
					uni.navigateTo({
						url: this.swiperlist[e].jump_info
					})
				}else if(this.swiperlist[e].jump_type === 1){
					uni.navigateTo({
						url: "/pages/advertisement/webview?url=" + item.jump_info
					})
				}
			},
			handleGoPage(index){
				this.showPop = false
				if (index === 1) {
					this.pageSkipCheck(7, false, "/pages/home/purchase?code=", encodeURIComponent(this.code))
				} else if (index === 2) {
					this.pageSkipCheck(10, false, "/pages/home/sales?code=", encodeURIComponent(this.code))
				} else if (index === 3) {
					this.pageSkipCheck(2, false, "/pages/home/inventory?code=", encodeURIComponent(this.code))
				}
			},
			handleClose(){
				this.showPop = false
			},
			handleGo(index) {
				if (index === 1) {
					this.pageSkipCheck(7, true, "/pages/home/purchase?btn=123")
				} else if (index === 2) {
					this.pageSkipCheck(10, true, "/pages/home/sales?btn=123")
				} else if (index === 3) {
					this.pageSkipCheck(2, false, "/pages/home/inventory")
				} else if (index === 4) {
			        uni.navigateTo({
			        	url: "/pages/home/useTutorial"
			        })
			    }else if (index === 5) {
				    uni.navigateTo({
				    	url: "/pages/home/addGoods"
				    })
				}else if (index === 6) {
					if(uni.getStorageSync('isEmployee')) {
						uni.$u.toast("暂无此权限");
						return
					}
				    uni.navigateTo({
				    	url: "/pages/ledger/index"
				    })
				}else if(index === 7){
					if(this.isPDA || uni.getStorageSync('tourist') || this.reviewStatus == 1 || this.reviewStatus == 2){
						uni.showLoading({
							title: '加载中',
							mask: true
						});
						uni.navigateTo({
							url: "/pages/mall/index"
						})
					}else{
						uni.showModal({
							title: this.reviewStatus === 0 ? '认证提示' : '认证失败',
							content: '平台活动仅对认证用户展示，认证后即可查看全部商品并参与活动',
							cancelText: '再想想',
							confirmText: this.reviewStatus === 0 ? '前往认证' : '重新认证',
							success: data => {
								if (data.confirm) {
									uni.navigateTo({
										url: `/pages/my/merchantCertification`
									})
								}else{
									uni.$u.toast("可前往 '我的' 页面找到 '商户认证' 进行认证");
									uni.showLoading({
										title: '加载中',
										mask: true
									});
									uni.navigateTo({
										url: "/pages/mall/index"
									})
								}
							}
						})
					}
				}else if(index === 8){
					if(uni.getStorageSync('isEmployee')) {
						uni.$u.toast("暂无此权限");
						return
					}
					uni.navigateTo({
						url: "/pages/smallProgram/index"
					})
				}else if(index === 9){
					uni.navigateTo({
						url: "/pages/xueTianYan/index"
					})
				}
			},
			handleGoWarehouse(id){
				if (id === 1) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/restock/index"
				    })
				}else if (id === 2) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/sell/index"
				    })
				}else if (id === 3) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/takeStock/index"
				    })
				}else if (id === 4) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/allot/index"
				    })
				}else if (id === 5) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/return/index"
				    })
				}else if (id === 6) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/inventory/index?type=1"
				    })
				}else if (id === 7) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/inventory/index?type=2"
				    })
				}else if (id === 8) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/sell/orderGoods"
				    })
				}else if (id === 9) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/applet/index"
				    })
				}else if (id === 10) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/applet/orderGoods"
				    })
				}else if (id === 11) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/offline/index"
				    })
				}else if (id === 12) {
				    uni.navigateTo({
				    	url: "/pages/warehouse/logistics/index"
				    })
				}
			},
			handleNotify(){
				uni.navigateTo({
					url: "/pages/warehouse/notify/index"
				})
			},
			bindCID(){
				pushDeviceBind({
					phone: uni.getStorageSync('userInfo').user_mobile,
					device_id: plus.push.getClientInfo().clientid || ''
				}).then(res => {
					uni.setStorageSync('CID', plus.push.getClientInfo().clientid)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getAdList(){
				adList(this.params).then(res => {
					this.swiperlist = res.list
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getNotifyMessageList(){
				merchantMyNotifyMessageList({
				    desc: "yes",
				    order_by: "id",
				    page: 1,
				    size: 1,
				    keyword: "",
				    read_status: 1,
				    notify_type: 0,
				    sender: ""
				}).then((res) => {
					this.notifyList = res.list
					this.notifyCount = res.count
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			// 五分钟获取一次消息
			getNewNotify(){
				this.timer = setInterval(() =>{
					this.getNotifyMessageList()
				}, 300000)
			},
			handleGetCompanyInfo(){
				if(uni.getStorageSync('auth_token') && !this.isPDA){
					detailCompany({
						company_id: uni.getStorageSync('userInfo').user_company_id
					}).then(res => {
						// 0未申请 1未处理 2通过 3未通过
						this.reviewStatus = res.review_status
						uni.setStorageSync('reviewStatus', this.reviewStatus)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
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
		padding-bottom: 50px;

		.content {
			padding: 20rpx;
			width: 100%;
			box-sizing: border-box;
            
			.imgs{
				.spitem{
					width: 100%;
					height: 150px;
					image{
						width: 100%;
						height: 150px;
						border-radius: 20rpx;
					}
				}
			}
			.top{
				padding: 0rpx 10rpx;
				margin-top: 20rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				border-radius: 20rpx;
				box-shadow: 0rpx 0rpx 24rpx -14rpx;
				// background: linear-gradient(90deg, #bfe7f8 6%, #8cd8f6 25%, #57c9f4 45%, #2dbdf2 55%, #00b0f0 94%);
				background-color: #00b0f0;
				box-sizing: border-box;
				color: #fff;
				.top_btn{
					display: flex;
					align-items: center;
					justify-content: space-between;
					view{
						padding: 0rpx 5rpx;
						display: flex;
						flex-direction: column;
						align-items: center;
						justify-content: center;
						font-size: 24rpx;
					}
					image{
						width: 40rpx;
						height: 60rpx;
					}
				}
				.text{
					padding: 20rpx;
					margin: 0rpx 30rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					background-color: #2dbdf2;
					border-radius: 50rpx;
					flex: 1;
					.title{
						margin-right: 10rpx;
						line-height: 45rpx;
						font-size: 28rpx;
 						font-weight: bold;
					}
					.img{
						image{
							width: 180rpx;
							height: 180rpx;
						}
					}
				}
			}
			.bottom{
				margin-top: 20rpx;
				padding: 20rpx 0rpx;
				width: 100%;
				border-radius: 20rpx;
				// box-shadow: 0rpx 0rpx 24rpx -14rpx;
				background-color: #fff;
				box-sizing: border-box;
				.item{
					margin-top: 10rpx;
					display: flex;
					justify-content: space-around;
					align-items: center;
					width: 100%;
					
					.item1{
						display: flex;
						flex-direction: column;
						align-items: center;
						width: 33%;
						.img {
							width: 85rpx;
							height: 85rpx;
							image {
								width: 85rpx;
								height: 85rpx;
							}
						}
						.text{
							margin-top: 5rpx;
							font-size: 24rpx;
						}
					}
				}
			}
			.other{
				margin-top: 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				width: 100%;
				.other_item{
					padding: 38rpx 25rpx 46rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					width: 100%;
					background-color: #d0e3ed;
					border-radius: 20rpx;
					.img{
						margin-right: 20rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						width: 100rpx;
						height: 100rpx;
						background-color: #fff;
						border-radius: 50%;
						image{
							width: 60rpx;
							height: 60rpx;
						}
					}
					.text{
						flex: 1;
						view:nth-child(1){
							margin-bottom: 5rpx;
							font-size: 28rpx;
							color: #333;
						}
						view:nth-child(2){
							font-size: 22rpx;
							color: #666;
						}
					}
					.btn{
						view{
							padding: 15rpx 35rpx;
							font-size: 24rpx;
							background-color: #a3bfd0;
							color: #fff;
							border-radius: 20rpx;
						}
					}
				}
			}
			.mall_title{
				margin: 40rpx 0rpx 30rpx;
				display: flex;
				align-items: center;
				.mall_icon{
					width: 12rpx;
					height: 50rpx;
					background-color: #00a0ac;
				}
				.mall_text{
					margin-left: 15rpx;
					font-size: 26rpx;
					font-weight: 500;
				}
			}
			.promotion{
				padding: 0rpx 10rpx;
				margin-top: 20rpx;
				width: 100%;
				.promotion_content{
					// padding: 40rpx 30rpx 0rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					flex-wrap: wrap;
					width: 100%;
					font-size: 26rpx;
					.item{
						margin-bottom: 30rpx;
						width: 44vw;
						.title{
							margin-bottom: 5rpx;
							padding-right: 20rpx;
						}
						.img{
							image{
								width: 100%;
								height: 240rpx;
								border-radius: 10rpx;
								vertical-align: bottom;
							}
						}
					}
				}
			}
			.waterfallFlow{
				width: 100%;
				.waterfallFlow_content{
					display: flex;
					align-items: center;
					justify-content: space-between;
					flex-wrap: wrap;
					width: 100%;
					.item{
						padding: 15rpx;
						width: 46vw;
						background-color: #fff;
						border-radius: 15rpx;
						image{
							width: 100%;
							height: 405rpx;
							vertical-align: bottom;
						}
					}
				}
				.waterfallFlow_goods{
			    	display: flex;
			    	flex-wrap: wrap;
			    	justify-content: space-between;
			    	.item {
			    		margin-bottom: 20rpx;
			    		width: 45.5vw;
			    		border-radius: 10rpx;
			    						
			    		.image {
			    			width: 45.5vw;
			    			height: 45.5vw;
			    			image{
			    				width: 45.5vw;
			    				height: 45.5vw;
			    				border-radius: 10rpx 10rpx 0rpx 0rpx;
			    			}
			    		}
			    					
			    		.info {
			    			padding: 10rpx;
			    			display: flex;
			    			flex-direction: column;
			    			justify-content: space-between;
			    			height: 175rpx;
			    			background-color: #fff;
			    			border-radius: 0rpx 0rpx 10rpx 10rpx;
			    			.name {
			    				font-size: 24rpx;
			    				line-height: 35rpx;
			    				height: 70rpx;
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
			    			.dis_price{
			    				border-bottom: 1rpx dashed #dddddd;
			    				line-height: 45rpx;
								height: 45rpx;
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
			    				border-bottom: 1rpx dashed #dddddd;
			    				line-height: 45rpx;
								height: 45rpx;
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
			    			.unit{
			    				margin-top: 5rpx;
			    				display: flex;
			    				align-items: center;
			    				justify-content: space-between;
			    				font-size: 20rpx;
			    				color: #626262;
			    				line-height: 24rpx;
			    				height: 24rpx;
			    			}
			    		}
			    	}
			    }
			}
		}
	    
		// 指引功能待定
		.mask {
			position: fixed;
			top: 0rpx;
			left: 0rpx;
			bottom: 0rpx;
			right: 0rpx;
			width: 100%;
			height: 100%;
			z-index: 999;
			background-size: 100% 100%;
			image{
				width: 100%;
				height: 100%;
			}
			.skip{
				padding: 6rpx 30rpx;
				position: absolute;
				top: 140rpx;
				right: 40rpx;
				border: 4rpx solid #fff;
				color: #fff;
				font-size: 28rpx;
				font-weight: bold;
				border-radius: 20rpx;
			}
			.btn{
				display: flex;
				align-items: center;
				position: absolute;
				bottom: 120rpx;
				right: 40rpx;
				color: #fff;
				font-size: 28rpx;
				font-weight: bold;
				view{
					padding: 6rpx 30rpx;
					border: 4rpx solid #fff;
					border-radius: 20rpx;
				}
				view:nth-child(2){
					margin-left: 20rpx;
				}
			}
		}
	
	    .warehouse{
			width: 100%;
			font-size: 26rpx;
			.warehouse_info{
				padding: 60rpx 30rpx 20rpx;
				width: 100%;
				background-color: #6cd12d;
				.name{
					font-size: 28rpx;
					color: #fff;
				}
				.new{
					position: relative;
					margin-top: 20rpx;
					padding: 20rpx;
					display: flex;
					align-items: center;
					font-size: 24rpx;
					background-color: #fff;
					border-radius: 20rpx;
					
					view{
						margin-right: 15rpx;
					}
					.badge{
						position: absolute;
						top: -10rpx;
						right: -10rpx;
					}
				}
			}
			.warehouse_box{
				padding: 0rpx 20rpx;
				width: 100%;
				.warehouse_title{
					margin: 20rpx 0rpx 20rpx;
					display: flex;
					align-items: center;
					.icon{
						margin-right: 12rpx;
						width: 13rpx;
						height: 40rpx;
						background-color: #6cd12d;
					}
					text{
						color: #333;
						font-weight: 500;
						line-height: 40rpx;
					}
				}
				.warehouse_item{
					margin-bottom: 20rpx;
					padding: 20rpx 30rpx;
					display: flex;
					align-items: center;
					background-color: #fff;
					image{
						margin-right: 20rpx;
						width: 100rpx;
						height: 100rpx;
					}
					view{
						color: #333;
						font-size: 25rpx;
					}
				}
			}
		}
	}
</style>