<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<view class="search" :style="{ 'paddingTop':( statusBarHeight) + 'px', 'height':  `calc(${statusBarHeight}px + 90rpx)`}">
			<view class="back">
				<u-icon @click="$goBack()" name="arrow-left" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="item">
				<u-search height="60rpx" shape="square" bgColor="#fff" placeholder="请输入搜索关键词"
					v-model="search_value" @custom="onSearch" @search="onSearch"
					:showAction="true" borderColor="#d1d1d1"></u-search>
			</view>
		</view>
		
		<!-- 搜索结果 -->
		<view class="results" v-show="isSearch && search_value":style="{ 'paddingTop': `calc(${statusBarHeight}px + 90rpx)`}">
			<view class="goods">
				<view class="item" v-for="item in productList" :key="item.goods_id" @click="handleGoods(item)">
					<view class="img">
						<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" :lazy-load="true" mode="aspectFill">
						</image>
						<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
					</view>
					<view class="info">
						<view class="name bc-line-2">
							<text class="self" v-if="item.goods_owner && item.goods_owner == 18">自营</text>
							<text class="self1" v-if="item.label_info && item.label_info.b == 1">次日达</text>
							{{item.goods_name}}
						</view>
						<view class="text" v-if="item.goods_unit">
							{{item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods_unit_scale + item.goods_spec)}}
						</view>
						<view class="dis_price bc-line-1" v-if="Number(item.price) < Number(item.goods_web_price)">
							<text>￥{{item.goods_web_price}}</text><text>￥</text><text>{{item.price}}</text><text>折后价</text>
						</view>
						<view class="price bc-line-1" v-else>
							<text>￥</text><text>{{item.goods_web_price}}</text>
						</view>
					</view>
				</view>
				<bc-loadmore :status="loadStatus" />
			</view>
		</view>
		<!-- 搜索记录 -->
		<view class="history" v-show="!search_value" :style="{ 'paddingTop': `calc(${statusBarHeight}px + 110rpx)`}">
			<view class="search_list" v-if="historySearchGoods.length > 0">
				<view class="title">
					<text class="bc-p-l-20">历史搜索</text>
					<u-icon name="trash" color="#888888" size="38rpx" @click="delSearchKeyword"></u-icon>
				</view>
				<view class="history_item">
					<text class="search_item" v-for="(item, index) in historySearchGoods" :key="index" @click="handleClick(item)">{{item}}</text>
				</view>
			</view>
			
			<view class="list" style="padding-top: 20rpx;" v-if="new_indication_list.length > 0">
				<view class="bc-p-l-20">按防治对象选药</view>
				<view class="item">
					<text class="search_item" v-for="(item, index) in new_indication_list" :key="index" @click="handleClick1(item)">{{item}}</text>
					<view class="item_btn" v-if="crop_list.length > 20" @click="handleChange1">
						{{unfold1 ? "收起全部" : "展开全部"}}
					</view>
				</view>
			</view>
			
			<view class="list" style="padding-top: 20rpx;" v-if="new_crop_list.length > 0">
				<text class="bc-p-l-20">按作物或场地选药</text>
				<view class="item_new">
					<view class="item_image" v-for="(item, index) in new_crop_list" :key="index" @click="handleClick1(item)">
						<image :lazy-load="true" style="width: 100rpx;height: 100rpx;" :src="'https://bxt2.obs.cn-south-1.myhuaweicloud.com/prod/'+ item + '.png?x-image-process=style/gnsl'" mode="aspectFill"></image>
						<text class="search_item">{{item}}</text>
					</view>
					<view class="item_btn" v-if="crop_list.length > 10" @click="handleChange2">
						{{unfold2 ? "收起全部" : "展开全部"}}
					</view>
				</view>
			</view>
			
			<view class="list" style="padding-top: 20rpx;" v-if="new_component_list.length > 0">
				<text class="bc-p-l-20">按农药成分选药</text>
				<view class="item">
					<text class="search_item" v-for="(item, index) in new_component_list" :key="index" @click="handleClick1(item)">{{item}}</text>
					<view class="item_btn" v-if="crop_list.length > 20" @click="handleChange3">
						{{unfold3 ? "收起全部" : "展开全部"}}
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mallGoodsList,shopGoodsTag
	} from "@/api/mall.js"
	export default {
		data() {
			return {
				statusBarHeight: 0,
				scrollTop: 0,
				search_val: '',
				productList: [],
				isSearch: false,
				search_value: '',
				historySearchGoods: uni.getStorageSync('historyShopSearchGoods') || [],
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
				component_list: [],
				crop_list: [],
				indication_list: [],
				new_component_list: [],
				new_crop_list: [],
				new_indication_list: [],
				unfold1: false,
				unfold2: false,
				unfold3: false,
				timer: null
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.params.shop_id = options.shop_id
			if(uni.getStorageSync('locationParams')){
				this.params.province = uni.getStorageSync('locationParams').province
				this.params.city = uni.getStorageSync('locationParams').city
				this.params.district = uni.getStorageSync('locationParams').district
				this.params.town = uni.getStorageSync('locationParams').town
			}
			this.getShopGoodsTag()
			// this.getList()
		},
		// 下拉刷新
		onReachBottom() {
			this.isSeach = true
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getList()
			}, 100);
		},
		methods: {
			handleChange1(){
				this.unfold1 = !this.unfold1
				if(this.unfold1){
					this.new_indication_list = this.indication_list
				}else{
					this.new_indication_list = this.indication_list.slice(0,10)
				}
			},
			handleChange2(){
				this.unfold2 = !this.unfold2
				if(this.unfold2){
					this.new_crop_list = this.crop_list
				}else{
					this.new_crop_list = this.crop_list.slice(0,8)
				}
			},
			handleChange3(){
				this.unfold3 = !this.unfold3
				if(this.unfold3){
					this.new_component_list = this.component_list
				}else{
					this.new_component_list = this.component_list.slice(0,10)
				}
			},
			changeSearchValue(item){
				if(!item){
					this.params.page = 1
					this.productList = []
					this.isSearch = false
				}else{
					clearTimeout(this.timer)
					this.timer = setTimeout(() =>{
						this.params.page = 1
						this.params.keyword = this.search_value
						this.getList()
					},300)
				}
			},
			onSearch(){
				if(!this.search_value){
					uni.$u.toast('请输入关键词搜索');
					return
				}
				this.params.page = 1
				this.params.keyword = this.search_value
				this.productList = []
				this.getList(this.params)
				
				// 搜索记录存本地
				this.historySearchGoods.unshift(this.search_value)
				this.historySearchGoods = [...new Set(this.historySearchGoods)]
				if(this.historySearchGoods.length > 10){
					this.historySearchGoods.pop()
				}
				uni.setStorageSync('historyShopSearchGoods', this.historySearchGoods)
			},
			handleClick(data){
				this.search_value = data
				this.params.page = 1
				this.params.keyword = data
				this.productList = []
				this.getList(this.params)
				// 再将该关键词放到数组第一位
				let index = this.historySearchGoods.findIndex((item,index) => item == data)
				this.historySearchGoods.splice(index,1)
				this.historySearchGoods.unshift(data)
				uni.setStorageSync('historyShopSearchGoods', this.historySearchGoods)
			},
			handleClick1(data){
				this.search_value = data
				this.params.page = 1
				this.params.keyword = data
				this.productList = []
				this.getList(this.params)
				
				this.historySearchGoods.unshift(this.search_value)
				this.historySearchGoods = [...new Set(this.historySearchGoods)]
				if(this.historySearchGoods.length > 10){
					this.historySearchGoods.pop()
				}
				uni.setStorageSync('historyShopSearchGoods', this.historySearchGoods)
			},
			delSearchKeyword(){
				wx.showModal({
				  title: '提示',
				  content: '是否要清空所有历史搜索？',
				  success: (res) => {
				    if (res.confirm) {
						this.historySearchGoods = []
						uni.setStorageSync('historyShopSearchGoods', this.historySearchGoods)
				    }
				  }
				});
			},
			getList() {
				this.isSearch = true
				this.loadStatus = 'loading'
				mallGoodsList(this.params).then(res => {
					this.isEmpty = res.list.length == 0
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
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			handleGoods(item) {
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
			getShopGoodsTag(){
				shopGoodsTag({shop_id: this.params.shop_id}).then(res => {
					this.component_list = res.component_list
					this.indication_list = res.indication_list
					this.crop_list = res.crop_list
					
					if(res.component_list.length > 10){
						this.new_component_list = res.component_list.slice(0, 10)
					}else{
						this.new_component_list = res.component_list
					}
					if(res.indication_list.length > 10){
						this.new_indication_list = res.indication_list.slice(0, 10)
					}else{
						this.new_indication_list = res.indication_list
					}
					if(res.crop_list.length > 8){
						this.new_crop_list = res.crop_list.slice(0, 8)
					}else{
						this.new_crop_list = res.crop_list
					}
				}).catch(err => {
					this.$toast(err.msg)
				})
			}
		}
	}
</script>

<style>
	page{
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
			height: 90rpx;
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
		.results {
			padding: 0rpx 20rpx;
			background-color: #f3f4f6;
			.goods {
				.item {
					margin-top: 20rpx;
					padding: 20rpx;
					display: flex;
					font-size: 24rpx;
					background-color: #fff;
					border-radius: 10rpx;
			
					.img {
						margin-right: 20rpx;
			
						image {
							width: 160rpx;
							height: 160rpx;
							border-radius: 5rpx;
						}
					}
			
					.info {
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
			
						.text {
							display: inline-block;
							padding: 2rpx 10rpx;
							font-size: 22rpx;
							background-color: #f3f4f6;
							color: #666;
						}
					}
				}
			}
		}
	    
		.tip{
			padding-top: 158rpx;
			width: 100%;
			height: calc(100vh - 100rpx);
			font-size: 26rpx;
			font-weight: 500;
			text-align: center;
			color: rgba(0,0,0,0.50);
			box-sizing: border-box;
			background-color: #fff;
		}
		.history{
			overflow-y: scroll;
			width: 100%;
			padding: 20rpx 20rpx 60rpx;
			box-sizing: border-box;
			.search_list{
				.title{
					display: flex;
					justify-content: space-between;
					align-items: center;
					width: 100%;
					font-size: 26rpx;
					font-family: PingFang SC, PingFang SC-Medium;
					font-weight: 500;
					color: #000000;
				}
				.history_item{
					margin-top: 20rpx;
					padding: 10rpx;
					box-sizing: border-box;
					background-color: #fff;
					border-radius: 25rpx;
					.search_item{
						display: inline-block;
						padding: 12rpx 27rpx;
						font-size: 24rpx;
						font-family: PingFang SC, PingFang SC-Medium;
						font-weight: 500;
						text-align: CENTER;
						color: #828282;
					}
				}
			}
			
			.list{
				font-size: 26rpx;
				.item{
					margin-top: 20rpx;
					padding: 10rpx;
					box-sizing: border-box;
					background-color: #fff;
					border-radius: 25rpx;
					.search_item{
						display: inline-block;
						padding: 12rpx 27rpx;
						font-size: 24rpx;
						font-family: PingFang SC, PingFang SC-Medium;
						font-weight: 500;
						text-align: CENTER;
						color: #828282;
					}
					.item_btn{
						margin: 30rpx 0rpx 15rpx;
						width: 100%;
						text-align: center;
						font-size: 24rpx;
						color: #686868;
					}
				}
				.item_new{
					margin-top: 20rpx;
					padding: 10rpx;
					box-sizing: border-box;
					display: flex;
					flex-wrap: wrap;
					background-color: #fff;
					border-radius: 25rpx;
					.item_image{
						width: 25%;
						// margin: 10rpx 10rpx 5rpx 10rpx;
						display: flex;
						flex-direction: column;
						align-items: center;
						border-radius: 20rpx;
						font-size: 24rpx;
						image{
							border-radius: 20rpx;
							background-image: url('/static/images/default.png');
							background-size: 100% 100%;
						}
					}
					.search_item{
						width: 120rpx;
						display: inline-block;
						padding: 5rpx 0rpx;
						font-size: 24rpx;
						font-family: PingFang SC, PingFang SC-Medium;
						font-weight: 500;
						text-align: CENTER;
						color: #828282;
					}
					.item_btn{
						margin: 30rpx 0rpx 15rpx;
						width: 100%;
						text-align: center;
						font-size: 24rpx;
						color: #686868;
					}
				}
			}
		}
	}
</style>