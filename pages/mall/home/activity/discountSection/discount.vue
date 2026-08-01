<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<view class="search" :style="{ 'paddingTop':( statusBarHeight) + 'px', 'height':  `calc(${statusBarHeight}px + 90rpx)`}">
			<view class="back">
				<u-icon @click="$goBack()" name="arrow-left" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="item">
				<u-search height="60rpx" shape="square" placeholder="请输入搜索关键词"
					v-model="params.keyword" @custom="handleSearch" @search="handleSearch"></u-search>
			</view>
		</view>
		<view class="content" :style="{'paddingTop':  `calc(${statusBarHeight}px + 90rpx)`}">
			<view class="banner" v-if="banner">
				<image :src="banner" mode="widthFix"></image>
			</view>
			<view class="goods">
				<view class="item" v-for="item in resultsList" :key="item.goods_id" @click="handleGoods(item)">
					<view class="image">
						<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" :lazy-load="true" mode="aspectFill"></image>
						<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
					</view>
					<view class="info">
						<view class="name bc-line-2">
							<text class="self" v-if="item.goods_owner && item.goods_owner == 18">自营</text>
							<text class="self1" v-if="item.label_info && item.label_info.b == 1">次日达</text>
							<text v-if="item.discount_limit_count > 0">
							    {{(item.discount_limit_count - item.discount_sales_count) <= 0 ? '已售罄' : '库存:' + (item.discount_limit_count - item.discount_sales_count) + '件'}}
							</text>
							{{item.goods_name}}
						</view>
						<view class="dis_price bc-line-1" v-if="Number(item.use_card_price) < Number(item.discount_price)">
							<text>￥{{item.discount_price}}</text><text>￥</text><text>{{item.use_card_price}}</text><text>折后价</text>
						</view>
						<view class="price bc-line-1" v-else>
							<text>￥</text><text>{{item.discount_price}}</text><text>折后价</text>
						</view>
						<view class="unit">
							<view class="">
								{{item.goods_unit ? (item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + '*' + (item.goods_unit_scale + item.goods_spec)) : ''}}
							</view>
						</view>
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus"></bc-loadmore>
		</view>
	</view>
</template>

<script>
	import {
		mallDiscountGoodsSearch,
		dotLogListCreate,
		memberDayDetail
	} from "@/api/mall.js"
	export default {
		data() {
			return {
				loadStatus: 'loading',
				statusBarHeight: 0,
				resultsList: [],
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					keyword: "",
					employee_id: "",
					customer_id: "",
					province: "",
					city: "",
					district: "",
					longitude: "",
					latitude: ""
				},
				enterTime: '',
				outTime: '',
				stayTime: '',
				dotId: '',
				activityId: '',
				banner: ''
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			if(uni.getStorageSync('locationParams')){
				this.params.province = uni.getStorageSync('locationParams').province
				this.params.city = uni.getStorageSync('locationParams').city
				this.params.district = uni.getStorageSync('locationParams').district
			}
			this.activityId = options.id
			this.getActivityDetail()
			this.handleCreatedLog(1)
		},
		onShow(){
			this.enterTime = new Date();
		},
		onHide(){
			this.outTime = new Date();
			this.stayTime = this.outTime.getTime() - this.enterTime.getTime();
			this.handleCreatedLog((this.stayTime/1000).toFixed(2))
		},
		onUnload() {
			this.outTime = new Date();
			this.stayTime = this.outTime.getTime() - this.enterTime.getTime();
			this.handleCreatedLog((this.stayTime/1000).toFixed(2))
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getGoodsList()
			}, 100);
		},
		methods: {
			handleGoods(item) {
				if(Number(item.use_card_price) < Number(item.discount_price)){
					uni.navigateTo({
						url: `/pages/mall/home/goods/goodsDetail?id=${item.goods_id}&isDiscount=1&isCoupon=1&source=${3}&activityType=discount&disPrice=${item.use_card_price}`
					})
				}else{
					uni.navigateTo({
						url: `/pages/mall/home/goods/goodsDetail?id=${item.goods_id}&isDiscount=1&isCoupon=1&source=${3}&activityType=discount`
					})
				}
			},
			handleSearch() {
				this.params.page = 1
				this.resultsList = []
				this.getGoodsList()
			},
			getGoodsList() {
				this.loadStatus = 'loading'
				mallDiscountGoodsSearch(this.params).then(res => {
					if (this.params.page == 1) {
						this.resultsList = res.list
					} else {
						this.resultsList = [...this.resultsList, ...res.list]
					}
					if (this.resultsList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.resultsList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			handleCreatedLog(time){
				dotLogListCreate({
					dot_id: this.dotId,
					order_id: '',
					goods_id: '',
					activity_id: this.activityId,
					dot_type: 4,
					path: this.$mp.page.route,
					context: this.title ? (this.title + '活动') : '折扣专区页',
					hold_time: Number(time)
				}).then(res => {
					this.dotId = res.dot_id
				})
			},
			getActivityDetail(id) {
				memberDayDetail({id: this.activityId}).then(res => {
					this.banner = res.banner
				}).catch(err => {
					uni.$u.toast(err.msg);
				}).finally(() =>{
					this.getGoodsList()
				})
			}
		}
	}
</script>

<style>
	page {
		background-color: #f3f4f6;
	}
</style>
<style lang="scss" scoped>
	.box {
		.search {
			position: fixed;
			top: 0;
			left: 0;
			display: flex;
			align-items: center;
			padding: 0rpx 20rpx 0rpx 0rpx;
			width: 100%;
			background: #ffffff;
			z-index: 9;

			.back {
				padding: 0rpx 30rpx 0rpx 20rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				height: 100%;
			}

			.item {
				display: flex;
				align-items: center;
				height: 70rpx;
				flex: 1;
				font-size: 24rpx;
			}
		}
		.content{
			width: 100%;
			.banner{
				width: 100%;
				image{
					width: 100%;
				}
			}
			.goods{
				padding: 20rpx;
				display: flex;
				flex-wrap: wrap;
				justify-content: space-between;
				.item {
					width: 44.5vw;
					margin-bottom: 20rpx;
					border-radius: 10rpx;
									
					.image {
						width: 44.5vw;
						height: 44.5vw;
						image{
							width: 44.5vw;
							height: 44.5vw;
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
							text{
								padding: 0rpx 10rpx;
								color: #fff;
								font-size: 18rpx;
								margin-right: 10rpx;
								background-color: #9f9b9f;
								border-radius: 10rpx;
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
						.price{
							border-bottom: 1rpx dashed #dddddd;
							line-height: 45rpx;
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
						.dis_price{
							border-bottom: 1rpx dashed #dddddd;
							line-height: 45rpx;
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
</style>