<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="雪天盐" :showBack="true"></bc-title>
		<view class="content">
			<view class="activity_img">
				<swiper
				    style="width: 100%;height: 150px;"
					autoplay
					indicator-dots
					circular
					indicator-color="rgba(255, 255, 255, .3)"
					indicator-active-color="#fff">
				    <swiper-item v-for="(item, index) in swiperlist" :key="index" class="spitem">
					   <image @click="handleClick(index)" :src="item" mode="widthFix"></image>
				    </swiper-item>
				</swiper>
			</view>
			<view class="activity_list" v-if="goodsList.length > 0">
				<view class="content">
					<view class="item" v-for="item in goodsList" :key="item.goods_id" @click="handleGoods(item.goods_id)">
						<view class="image">
							<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" :lazy-load="true" mode="aspectFill"></image>
							<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
						</view>
						<view class="info">
							<view class="name bc-line-2">
								{{item.goods_name}}
							</view>
							<view class="price">
								￥{{item.goods_web_price}}
							</view>
							<view class="unit">
								<view class="">
									{{item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods_unit_scale + item.goods_spec)}}
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" />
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
		mallGoodsList,
		mallHomeV3
	} from "@/api/mall.js"
	export default {
		data() {
			return {
				popShow: false,
				popData: {},
				swiperlist: [
					'https://static.suzi.com.cn/files/0fb1f367218a4eac97a6440f6b613035.jpg',
					'https://static.suzi.com.cn/files/0c2a86abdd8743cd838de6517c0a123d.jpg'
				],
				goodsList: [],
				params: {
					shop_id: "578",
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
			}
		},
		onLoad() {
			this.getProductList()
			this.getHomeInfo()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getProductList()
			}, 100);
		},
		methods: {
			handleClick(index){
				if(index === 1){
					uni.navigateTo({
						url: "/pages/xueTianYan/certificate"
					})
				}
			},
			handleGoods(id){
				uni.navigateTo({
					url: "/pages/xueTianYan/detail?id=" + id
				})
			},
			getProductList() {
				this.loadStatus = 'loading'
				mallGoodsList(this.params).then(res => {
					if (this.params.page == 1) {
						this.goodsList = res.list
					} else {
						this.goodsList = [...this.goodsList, ...res.list]
					}
					if (this.goodsList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.goodsList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			handleActivity(item, type){
				this.handleSkip(item.link, item)
				if(type && type === 'pop'){
					this.popShow = false
				}
			},
			getHomeInfo() {
				mallHomeV3({
					province: "",
					city: "",
					district: "",
					town: "",
					longitude: "",
					latitude: "",
					version: 1
				}).then(res => {
					if(res.ad_list.length > 0){
						res.ad_list.forEach(item =>{
							if(item.id === 21 && item.data.length > 0){
								this.popData = item.data[0]
								this.popShow = true
							}
						})
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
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
					console.log('外链');
				}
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

		.content {
			font-size: 26rpx;
			.activity_img{
				image{
					width: 100%;
					vertical-align: bottom;
				}
			}
			.activity_list{
				padding: 10rpx 20rpx;
				.title {
					padding: 30rpx 0rpx 20rpx;
					display: flex;
					justify-content: center;
					align-items: center;
				
					.icon {
						width: 50rpx;
						height: 2rpx;
						background-color: #d9d9d9;
					}
				
					.text {
						margin: 0rpx 20rpx;
						font-size: 24rpx;
					}
				}
				
				.content:after { 
				  content: ''; 
				  width: 31.5%;
				}
				.content {
					padding: 0rpx 0rpx;
					display: flex;
					flex-wrap: wrap;
					justify-content: space-between;
				
					.item {
						width: 45vw;
						margin-bottom: 20rpx;
						border-radius: 10rpx;
										
						.image {
							width: 45vw;
							height: 45vw;
							image{
								width: 45vw;
								height: 45vw;
								border-radius: 10rpx 10rpx 0rpx 0rpx;
							}
						}
				
						.info {
							padding: 10rpx;
							display: flex;
							flex-direction: column;
							justify-content: space-between;
							height: 180rpx;
							background-color: #fff;
							border-radius: 0rpx 0rpx 10rpx 10rpx;
							.name {
								font-size: 24rpx;
								line-height: 35rpx;
								height: 70rpx;
							}
							.price{
								padding-bottom: 5rpx;
								border-bottom: 1rpx dashed #dddddd;
								font-size: 28rpx;
								line-height: 35rpx;
								color: #FF4A3D;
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
					background-color: #fff;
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
