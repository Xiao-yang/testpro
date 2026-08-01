<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="pageTitle" :showBack="true" bgColor="#00a0ac" color1="#fff" color2="#fff" :border="false"></bc-title>
		<view class="page" :style="{'height': `calc(100vh - ${statusBarHeight + 44 + 50}px)`}">
			<view class="" v-show="pageIndex === 0">
				<Home ref="mallHome" @sendTop="sendTop" :isFixed="isFixed"></Home>
			</view>
			<!-- <view v-if="isShow">
				<view class="" v-show="pageIndex === 1">
					<Classify ref="orderUpdate"></Classify>
				</view>
			</view> -->
			<view class="" v-if="pageIndex === 2">
				<Cart ref="update"></Cart>
			</view>
			<view class="" v-else-if="pageIndex === 3">
				<My></My>
			</view>
		</view>
		<u-tabbar
			:value="pageIndex"
			@change="handleChange"
			:fixed="true"
			:placeholder="true"
			:safeAreaInsetBottom="true"
			activeColor="#00a0ac"
		>
			<u-tabbar-item :name="0" text="首页" icon="home" ></u-tabbar-item>
			<!-- <u-tabbar-item :name="1" text="分类" icon="order" ></u-tabbar-item> -->
			<u-tabbar-item :name="2" text="购物车" icon="shopping-cart" ></u-tabbar-item>
			<u-tabbar-item :name="3" text="我的" icon="account" ></u-tabbar-item>
		</u-tabbar>
	</view>
</template>

<script>
	import Home from './home/home.vue'
	import Cart from './cart/cart.vue'
	import Classify from './classify/classify.vue'
	import My from './my/my.vue'
	import {
		codeSearch
	} from '@/api/goods.js'
	import {
		dotLogListCreate
	} from '@/api/mall.js'
	export default {
		components:{
			Home,
			Cart,
			Classify,
			My
		},
		data() {
			return {
				pageIndex: 0,
				pageTitle: '宝乡通商城',
				statusBarHeight: 0,
				screenWidth: 750,
				enterTime: '',
				outTime: '',
				stayTime: '',
				dotId: '',
				isShow: false,
				topDistance: 0,
				isFixed: false
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			if(options.pageIndex){
				this.pageIndex = Number(options.pageIndex)
				this.pageTitle = options.title
			}
			uni.getSystemInfo({
			    success: (res) => {
			        this.screenWidth = res.windowWidth; // 实际屏幕宽度
			    }
			});
			this.handleCreatedLog(1)
		},
		onShow() {
			uni.$on('scancodedate', (data) => {
				this.handleSkip(data.code)
			})
			if(this.pageIndex === 0){
				this.enterTime = new Date();
			}
			if(uni.getStorageSync('mallHome')){
				this.$refs.mallHome.handleGetBeforeAddress();
				uni.removeStorageSync('mallHome')
			}
		},
		onReady() {
			uni.hideLoading()
		},
		onHide() {
			uni.$off('scancodedate')
			if(this.pageIndex === 0){
				this.outTime = new Date();
				this.stayTime = this.outTime.getTime() - this.enterTime.getTime();
				this.handleCreatedLog((this.stayTime/1000).toFixed(2))
			}
		},
		onUnload() {
			uni.$off('scancodedate')
			if(this.pageIndex === 0){
				this.outTime = new Date();
				this.stayTime = this.outTime.getTime() - this.enterTime.getTime();
				this.handleCreatedLog((this.stayTime/1000).toFixed(2))
			}
		},
		onPageScroll(e) {
		    // 监听页面滚动
		    let scrollTop = e.scrollTop
		    
		    // 判断：滚动距离 >= 元素距离顶部的距离 → 吸顶
		    if (scrollTop >= this.topDistance) {
		      this.isFixed = true
		    } else {
		      this.isFixed = false
		    }
		  },
		  onReachBottom() {
			this.$refs.mallHome.handleMallHomeLoad()
		},
		watch:{
		    pageIndex:{
		        handler(Val, Old){
					if(Val === 0){
						this.enterTime = new Date();
					}
					if(Old === 0){
						this.outTime = new Date();
						this.stayTime = this.outTime.getTime() - (this.enterTime ? this.enterTime.getTime() : '');
						this.handleCreatedLog((this.stayTime/1000).toFixed(2))
					}
				}
		    }
		},
		methods: {
			sendTop(e){
				this.topDistance = e - 88
			},
			sendCartUpdate(){
				this.$refs.update.getMallCartList();
			},
			sendOrderUpdate(){
				this.$refs.orderUpdate.OrderUpdate();
			},
			handleChange(value){
				this.pageIndex = value
				if(value === 0){
					this.pageTitle = '宝乡通商城'
				}else if(value === 1){
					this.isShow = true
					this.pageTitle = '分类'
				}else if(value === 2){
					this.pageTitle = '购物车'
				}else if(value === 3){
					this.pageTitle = '我的'
				}
			},
			handleSkip(url, data){
				// 判断是否为https://erp.tevv.com.cn
				if(url.indexOf('erp.tevv.com.cn') !== -1){
					let str = this.getString(url, '/#/', '?')
					if(str === 'news'){
						console.log('新闻');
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
							// url: "/pages/mall/home/activity/index?data=" + encodeURIComponent(JSON.stringify(item))
							url: "/pages/mall/home/activity/index?id=" + id
						})
					} else{
						console.log('外链');
					}
				}else{
					this.getGoodsInfo(url)
				}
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
			getString(str, start, end) {
			    var parts = str.split(start);
			    if (parts.length === 2) {
			        return parts[1].split(end)[0];
			    }
			    return null;
			},
			handleCreatedLog(time){
				dotLogListCreate({
					dot_id: this.dotId,
					order_id: '',
					goods_id: '',
					dot_type: 1,
					path: this.$mp.page.route,
					context: '宝乡通商城首页',
					hold_time: Number(time)
				}).then(res => {
					this.dotId = res.dot_id
				})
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
	.box{
		.page{
			// overflow-y: scroll;
		}
		::v-deep .u-tabbar__placeholder{
			z-index: -1 !important;
		}
		::v-deep .u-tabbar-item__text{
			span{
				font-size: 14px !important;
			}
		}
	}
</style>
