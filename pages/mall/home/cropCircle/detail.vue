<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="title" :showBack="true" bgColor="#00a0ac" color1="#fff" color2="#fff" :border="false"></bc-title>
		<view class="content">
			<view class="left" :style="{height: `calc(100vh - ${statusBarHeight + 44}px)`}">
				<view :class="['left_item', classifyIndex === index ? 'left_active' : '']" v-for="(item, index) in classifyList" :key="item.id" @click="handleClickClassify(item, index)">
					{{item.name}}
				</view>
			</view>
			<view class="right" :style="{height: `calc(100vh - ${statusBarHeight + 44}px)`}">
				<scroll-view
				    @scrolltolower="handleLoad"
				    scroll-y="true"
					class="right_product"
				    :style="{height: `calc(100vh - ${statusBarHeight + 44}px)`, width: '75vw', 'box-sizing': 'border-box'}">
					<view class="right_item" v-for="(item, index) in myGoodsList" :key="item.id" @click="handleGoods(item.goods)">
						<view class="info">
							<view class="img">
								<image v-if="item.goods.goods_image" :src="handleImgUrl(item.goods.goods_image)" mode=""></image>
								<image v-else src="/static/images/status/noimg.png" mode=""></image>
							</view>
							<view class="info_content">
								<view class="name">
									<text class="self" v-if="item.goods.goods_owner && item.goods.goods_owner == 18">自营</text>
									<text class="self1" v-if="item.goods.label_info && item.goods.label_info.b == 1">次日达</text>
									{{item.goods.goods_name}}
								</view>
								<view class="unit" v-if="item.goods.goods_unit">
									{{item.goods.goods_unit ? (item.goods.goods_unit + (item.goods.goods_unit_name && item.goods.goods_unit_name.length > 2 ? item.goods.goods_unit_name.slice(0,item.goods.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods.goods_unit_scale + item.goods.goods_spec)) : ''}}
								</view>
								<view class="dis_price bc-line-1" v-if="Number(item.goods.price) < Number(item.goods.goods_sale_price)">
									<text>￥{{item.goods.goods_sale_price}}</text><text>￥</text><text>{{item.goods.price}}</text><text>折后价</text>
								</view>
								<view class="price bc-line-1" v-else>
									<text>￥</text><text>{{item.goods.goods_sale_price}}</text>
								</view>
							</view>
						</view>
					</view>
					<bc-loadmore :status="loadStatus"></bc-loadmore>
				</scroll-view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		cropCircleGoodsListView,
 		dotLogListCreate
	} from '@/api/mall.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				classifyIndex: 0,
				classifyList: [],
				myGoodsList: [],
				loadStatus: 'loading',
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					key_words: "",
					crop_id: "",
					province: "",
					city: "",
					district: "",
					town: ""
				},
				title: '作物圈',
 				enterTime: '',
 				outTime: '',
 				stayTime: '',
 				dotId: ''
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
			const eventChannel = this.getOpenerEventChannel();
			eventChannel.on('cropCircleDetail', (res) => {
				this.classifyList = res.child
				this.title = res.name
				if(this.classifyList.length > 0){
					this.params.crop_id = this.classifyList[0].id
					this.getFirstList()
					this.handleCreatedLog(1)
				}else{
					this.loadStatus = 'empty';
				}
			})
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
		methods: {
			handleClickClassify(item, index){
				if(this.classifyIndex === index) return
				this.classifyIndex = index
				this.params.crop_id = this.classifyList[this.classifyIndex].id
				this.params.page = 1
				this.myGoodsList = []
				this.getFirstList()
			},
			handleGoods(item){
				if(Number(item.price) < Number(item.goods_sale_price)){
					uni.navigateTo({
						url: `/pages/mall/home/goods/goodsDetail?id=${item.goods_id}&disPrice=${item.price}`
					})
				}else{
					uni.navigateTo({
						url: `/pages/mall/home/goods/goodsDetail?id=${item.goods_id}`
					})
				}
			},
			getFirstList(){
				this.loadStatus = 'loading'
				cropCircleGoodsListView(this.params).then(res => {
					if (this.params.page == 1) {
						this.myGoodsList = res.list
					} else {
						this.myGoodsList = [...this.myGoodsList, ...res.list]
					}
					if (this.myGoodsList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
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
			handleLoad(){
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				this.params.page += 1
				setTimeout(() => {
					this.getFirstList()
				}, 100);
			},
			handleCreatedLog(time){
 				dotLogListCreate({
 					dot_id: this.dotId,
 					order_id: '',
 					goods_id: '',
 					activity_id: '',
 					dot_type: 4,
 					path: this.$mp.page.route,
 					context: this.title ? (this.title + '作物圈详情页') : '作物圈详情页',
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
		.content{
			display: flex;
			width: 100%;
			.left{
				width: 25vw;
				overflow-y: scroll;
				background-color: #f3f4f6;
				.left_item{
					padding: 45rpx 10rpx;
					width: 100%;
					text-align: center;
					font-size: 22rpx;
				}
				.left_active{
					color: #00a0ac;
					background-color: #fff;
				}
			}
			.right{
				width: 75vw;
				background-color: #fff;
				overflow-y: scroll;
				
				.right_product{
					padding: 0rpx 20rpx;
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
</style>
