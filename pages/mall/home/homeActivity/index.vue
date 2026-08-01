<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="title" :showBack="true"></bc-title>
		<view class="search" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search placeholder="请输入商品名称" shape="square" v-model="goodsParams.key_word" @custom="handleSearch"
				@search="handleSearch" @clear="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view style="width: 100%;height: 90rpx;"></view>
		<view class="content">
			<view class="activity_img">
				<image :src="banner" mode="widthFix" @click="handleBanner"></image>
			</view>
			<view class="activity_content" v-if="relationContent">
				<view class="">
					<uni-collapse>
						<uni-collapse-item title-border="none" title="活动说明" :open="true">
							<mp-html :content="relationContent" />
						</uni-collapse-item>
					</uni-collapse>
				</view>
			</view>
			<view class="activity_reduction" v-if="reductionInfo">
				<view>满减：{{reductionInfo}}</view>
			</view>
			<view class="activity_list">
				<view class="content">
					<view :class="[item.adName ? 'adClass' : 'item']" v-for="item in relationGoods" :key="item.goods_id" @click="handleGoods(item)">
						<view v-if="item.adName">
							<ad style="margin-bottom: 20rpx;" adpid="1411740958" @load="onload" @close="onclose" @error="onerror"></ad>
						</view>
						<view class="" v-else>
							<view class="image">
								<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" :lazy-load="true" mode="aspectFill"></image>
								<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
							</view>
							<view class="info">
								<view class="name bc-line-2">
									<text class="self" v-if="item.goods_owner && item.goods_owner == 18">自营</text>
									<text class="self1" v-if="item.label_info && item.label_info.b == 1">次日达</text>
									<text v-if="item.member_day_limit_count > 0">
									    {{(item.member_day_limit_count - item.member_day_sales_count) <= 0 ? '已售罄' : '库存:' + (item.member_day_limit_count - item.member_day_sales_count) + '件'}}
									</text>
									{{item.goods_name}}
								</view>
								<view class="dis_price bc-line-1" v-if="Number(item.member_day_price) < Number(item.goods_web_price)">
									<text>￥{{item.goods_web_price}}</text><text>￥</text><text>{{item.member_day_price}}</text><text>折后价</text>
								</view>
								<view class="price bc-line-1" v-else>
									<text>￥</text><text>{{item.goods_web_price}}</text><text>{{cardList.length > 0 ? '一口价' : '折后价'}}</text>
								</view>
								<view class="unit">
									<view class="">
										{{item.goods_unit ? (item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + '*' + (item.goods_unit_scale + item.goods_spec)) : ''}}
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
				<bc-loadmore :status="loadStatus"></bc-loadmore>
			</view>
			<!-- <view class="AD">
				<ad adpid="1411740958" @load="onload" @close="onclose" @error="onerror"></ad>
			</view> -->
		</view>
	</view>
</template>

<script>
	import {
		memberDayDetail,
		dotLogListCreate,
		merchantMemberDayGoodsList
	} from '@/api/mall.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				title: '',
				relationContent: '',
				banner: '',
				relationGoods: [],
				relationShop: [],
				reductionInfo: '',
				enterTime: '',
				outTime: '',
				stayTime: '',
				dotId: '',
				activityId: '',
				goodsParams: {
					desc: "123",
					order_by: "",
					page: 1,
					size: 10,
					key_word: "",
					day_id: "",
					province: "",
					city: "",
					district: "",
					town: "",
					longitude: "",
					latitude: "",
				},
				loadStatus: 'loading',
				couponStatus: '',
				couponAmountStatus: '',
				cardStatus: '',
				activityStatus: 1,
				cardList: []
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.activityId = options.id
			this.goodsParams.day_id = options.id
			if(uni.getStorageSync('locationParams')){
				this.goodsParams.province = uni.getStorageSync('locationParams').province
				this.goodsParams.city = uni.getStorageSync('locationParams').city
				this.goodsParams.district = uni.getStorageSync('locationParams').district
				this.goodsParams.town = uni.getStorageSync('locationParams').town
			}
			this.getActivityDetail(options.id)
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
			this.goodsParams.page += 1
			setTimeout(() => {
				this.getGoods()
			}, 100);
		},
		methods: {
			onload(e) {
			  console.log(e,"onload");
			},
			onclose(e) {
			  console.log("onclose: " + e.detail);
			},
			onerror(e) {
			  console.log("onerror: " + e.detail.errCode + " message:: " + e.detail.errMsg);
			},
			sendRechargeSuccess(){ // 充值成功后返回
				console.log('充值成功后返回');
			},
			handleBanner(){
				// 后端要求前端写死不让充值,活动没过期但是不能充值可以购买商品
				// if(this.cardList && this.cardList.length > 0){
				// 	uni.navigateTo({
				// 		url: "/pages/mall/order/recharge?card_id=" + this.cardList[0]
				// 	})
				// }
			},
			handleSearch() {
				this.relationGoods = []
				this.goodsParams.page = 1
				this.getGoods()
			},
			handleGoods(item){
				if(Number(item.member_day_price) < Number(item.goods_web_price)){
					uni.navigateTo({
						url: `/pages/mall/home/goods/goodsDetail?id=${item.goods_id}&isOver=${this.activityStatus}&activityType=homeActivity&source=${2}&disPrice=${item.member_day_price}&activityId=${this.activityId}&isCoupon=${this.couponStatus}&isCradAmount=${this.couponAmountStatus}&isCrad=${this.cardStatus}` + (this.cardList.length > 0 ? `&card_id=${this.cardList[0]}` : '')
					})
 				}else{
					uni.navigateTo({
						url: `/pages/mall/home/goods/goodsDetail?id=${item.goods_id}&isOver=${this.activityStatus}&activityType=homeActivity&source=${2}&activityId=${this.activityId}&isCoupon=${this.couponStatus}&isCradAmount=${this.couponAmountStatus}&isCrad=${this.cardStatus}` + (this.cardList.length > 0 ? `&card_id=${this.cardList[0]}` : '')
					})
 				}
			},
			getActivityDetail(id) {
				memberDayDetail({id}).then(res => {
					this.title = res.name
					this.banner = res.banner
					this.relationContent = res.content
					this.couponStatus = res.coupon_status
					this.couponAmountStatus = res.coupon_amount_status
					this.cardStatus = res.card_status
					this.relationShop = res.relation_shop_info
					this.reductionInfo = res.full_reduction_setting_info
					this.activityStatus = res.activity_status
					this.cardList = res.card_list

					this.getGoods()
				}).catch(err => {
					uni.$u.toast(err.msg);
					uni.$u.toast(err.msg);
				})
			},
			getGoods(){
				this.loadStatus = 'loading';
				merchantMemberDayGoodsList(this.goodsParams).then((res) => {
					if (this.goodsParams.page == 1) {
						this.relationGoods = res.list
					} else {
						this.relationGoods = [...this.relationGoods, ...res.list]
					}
					if (this.relationGoods.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.goodsParams.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.relationGoods.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					// if(this.relationGoods.length > 0){
					// 	this.relationGoods.push({
					// 		goods_id: 'ad' + Date.now(),
					// 		adName: '广告'
					// 	})
					// }
				}).catch(err =>{
					this.loadStatus = 'empty';
					uni.$u.toast(err.msg);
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
					context: this.title ? (this.title + '活动') : '活动详情页',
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
	.box {
		width: 100%;
		.search{
			position: fixed;
			left: 0;
			top: 0;
			padding: 0rpx 20rpx;
			display: flex;
			align-items: center;
			width: 100%;
			height: 90rpx;
			background-color: #fff;
			z-index: 9;
		}
		.content {
			font-size: 26rpx;
			.activity_img{
				margin-bottom: 20rpx;
				image{
					width: 100%;
					vertical-align: bottom;
				}
			}
			.activity_content{
				padding: 0rpx 20rpx;
				margin-bottom: 20rpx;
				view{
					padding: 0rpx 10rpx;
					background-color: #fff;
					box-sizing: border-box;
					::v-deep .uni-collapse-item__title-box{
						padding: 0px !important;
					}
				}
			}
			.activity_reduction{
				padding: 0rpx 20rpx 20rpx;
				view{
					padding: 20rpx;
					background-color: #ff8282;
					color: #fff;
					border-radius: 15rpx;
				}
			}
			.activity_list{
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
					padding: 0rpx 20rpx;
					display: flex;
					flex-wrap: wrap;
					justify-content: space-between;

					.adClass{
						width: calc(100vw - 40rpx) !important;
					}

					.item {
						width: 45.5vw;
						margin-bottom: 20rpx;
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
	    .btns{
			padding: 0rpx 20rpx;
			position: fixed;
			left: 0;
			bottom: 0;
			display: flex;
			align-items: center;
			width: 100%;
			height: 90rpx;
			background-color: #fff;
			font-size: 26rpx;
			border-top: 1rpx solid #f0f3f8;
		}
		.pop{
			padding: 20rpx;

			.title{
				margin-bottom: 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				font-weight: bold;
				font-size: 29rpx;
			}
			.radio{
				max-height: 40vh;
				min-height: 10vh;
				overflow-y: scroll;
				.radio_item{
					margin-top: 15rpx;
					padding: 20rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					font-size: 24rpx;
					background-color: #edf7ff;
					border-radius: 10rpx;
					view:nth-child(2){
						margin-right: 10rpx;
						color: #ed5b3d;
						flex: 1;
						text:nth-child(1){
							font-size: 20rpx;
						}
					}
				}
			}
		}
		
		// .AD{
		// 	position: fixed;
		// 	bottom: 0;
		// 	left: 0;
		// 	width: 100vw;
		// }
	}
</style>
