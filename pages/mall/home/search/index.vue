<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<view class="search" :style="{ 'paddingTop':( statusBarHeight) + 'px', 'height':  `calc(${statusBarHeight}px + 90rpx)`}">
			<view class="back">
				<u-icon @click="$goBack()" name="arrow-left" color="#92959b" size="36rpx"></u-icon>
			</view>
			<view class="item">
				<view class="item_1">
					<view class="item_1_search">
						<u-search height="60rpx" shape="square" bgColor="#fff" placeholder="请输入搜索关键词"
							v-model="search_value" @custom="handleSearch" @search="handleSearch" @change="handleChange"
							:showAction="false"></u-search>
					</view>
					<view class="item_1_select" @click="showTip = !showTip">
						<text>{{typeName === 'AI' ? '&ensp;AI&ensp;' : typeName}}</text>
						<image
							src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/c6b7a1a9a30441e4adb7cb1af6f0bb92.png"
							mode="widthFix"></image>
						<view :class="['tip', showTip ? 'active' : 'no_active']">
							<view class="" v-for="(item, index) in typeList" :key="item.id"
								@click.stop="handleClickType(item)">
								{{item.name}}
							</view>
						</view>
					</view>
				</view>
				<view class="item_2" @click="handleSearch">
					搜索
				</view>
			</view>
		</view>

		<!-- 搜索结果 -->
		<view class="results" v-show="isSearch && search_value"
			:style="{ 'paddingTop': `calc(${statusBarHeight}px + 110rpx)`}">
			<view class="goods" v-if="typeName === '商品'">
				<view class="item" v-for="item in resultsList" :key="item.goods_id" @click="handleGoods(item)">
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
						<!-- <view class="text" v-if="!isNaN(Number(item.goods_sale_count))">
							已售: {{item.goods_sale_count}}
						</view> -->
					</view>
				</view>
				<bc-loadmore :status="loadStatus" />
			</view>
			<view class="merchants" v-else>
				<view class="item1" v-for="item in resultsList" :key="item.id" @click="handleShop(item.id)">
					<view class="name bc-line-1">
						{{item.name}}
					</view>
					<view class="phone">
						<view class="image">
							<image v-if="item.logo" :src="handleImgUrl(item.logo)" :lazy-load="true" mode="aspectFill"></image>
							<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill">
							</image>
						</view>
						<view class="">
							店铺地址：{{item.address}}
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
					<text class="bc-p-l-10">历史搜索</text>
					<u-icon name="trash" color="#888888" size="38rpx" @click="handleDelKeyword"></u-icon>
				</view>
				<view class="history_item">
					<text class="search_item" v-for="(item, index) in historySearchGoods" :key="index"
						@click="handleClick(item)">{{item}}</text>
				</view>
			</view>
			<view class="search_list" style="padding-top: 20rpx;" v-if="searchTagList.length > 0">
			    <view class="title">
			    	<text class="bc-p-l-10">搜索建议</text>
			    </view>
			    <view class="history_item">
			    	<text class="search_item" v-for="(item, index) in searchTagList.slice(0,20)" :key="index"
			    		@click="handleClick(item.tag_name)">{{item.tag_name}}</text>
					<!-- <view class="item_btn" v-if="searchTagList.length > 20" @click="handleChange3">
						{{unfold3 ? "收起全部" : "展开全部"}}
					</view> -->
			    </view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mallSearch,
		mallSearchTag
	} from "@/api/mall.js"
	import {
		codeSearch
	} from '@/api/goods.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				statusBarHeight: 0,
				resultsList: [],
				isSearch: false,
				search_value: '',
				historySearchGoods: uni.getStorageSync('historySearchGoods') || [],
				timer: null,
				showTip: false,
				typeName: '商品',
				typeList: [{
						name: '商品',
						id: 1
					},
					{
						name: '店铺',
						id: 2
					},
					{
						name: '新闻',
						id: 3
					}
					// {name: 'AI', id: 4}
				],
				params: {
					desc: "123",
					order_by: "",
					page: 1,
					size: 10,
					keyword: "",
					search_type: 1,
					province: "",
					city: "",
					district: "",
					town: "",
					longitude: "",
					latitude: ""
				},
				searchTagList: [],
				isChange: false
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			if(options.id){
				this.search_value = options.id
			}
			if(uni.getStorageSync('locationParams')){
				this.params.province = uni.getStorageSync('locationParams').province
				this.params.city = uni.getStorageSync('locationParams').city
				this.params.district = uni.getStorageSync('locationParams').district
				this.params.town = uni.getStorageSync('locationParams').town
			}
			this.getSearchTag()
		},
		onShow() {
			uni.$on('scancodedate', (data) => {
				this.getGoodsInfo(data.code)
			})
		},
		onHide() {
			uni.$off('scancodedate')
		},
		onUnload() {
			uni.$off('scancodedate')
		},
		onReachBottom() {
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
			handleShop(id) {
				uni.navigateTo({
					url: "/pages/mall/home/shop/index?id=" + id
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
			handleClickType(item) {
				this.showTip = false
				this.typeName = item.name
				this.params.search_type = item.id
				if (!this.search_value) return
				this.params.page = 1
				this.resultsList = []
				this.getList()
				this.getSearchTag()
			},
			handleChange(item) {
				if (!this.search_value) {
					this.params.page = 1
					this.resultsList = []
					this.loadStatus = 'loading'
					return
				}
				if(this.isChange){
					this.isChange = false
					return
				}
                clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.params.keyword = this.search_value
					this.params.page = 1
					this.resultsList = []
					this.getList()
				},300)
			},
			handleSearch() {
				if (!this.search_value) {
					uni.$u.toast('请输入关键词搜索');
					return
				}
				this.params.page = 1
				this.params.keyword = this.search_value
				this.resultsList = []
				this.getList(this.params)

				// 搜索记录存本地
				this.historySearchGoods.unshift(this.search_value)
				this.historySearchGoods = [...new Set(this.historySearchGoods)]
				if (this.historySearchGoods.length > 10) {
					this.historySearchGoods.pop()
				}
				uni.setStorageSync('historySearchGoods', this.historySearchGoods)
			},
			handleClick(data) {
				this.isChange = true
				this.search_value = data
				this.params.page = 1
				this.params.keyword = data
				this.resultsList = []
				this.getList(this.params)
				// 再将该关键词放到数组第一位
				let index = this.historySearchGoods.findIndex((item, index) => item == data)
				this.historySearchGoods.splice(index, 1)
				this.historySearchGoods.unshift(data)
				uni.setStorageSync('historySearchGoods', this.historySearchGoods)
			},
			handleDelKeyword() {
				wx.showModal({
					title: '提示',
					content: '是否要清空所有历史搜索？',
					success: (res) => {
						if (res.confirm) {
							this.historySearchGoods = []
							uni.setStorageSync('historySearchGoods', this.historySearchGoods)
						}
					}
				});
			},
			getList() {
				if(!this.params.keyword) return
				this.isSearch = true
				this.loadStatus = 'loading'
				mallSearch(this.params).then(res => {
					this.isEmpty = res.list.length == 0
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
			getSearchTag() {
				mallSearchTag({
					desc: "123",
					order_by: "",
					page: 1,
					size: 20,
					keyword: "",
					search_type: this.params.search_type
				}).then(res => {
					this.searchTagList = res.list
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			getGoodsInfo(CODE){
				codeSearch({
					goods_keyword: CODE
				}).then(res => {
					if(res.length > 0 && !res[0].goods_name){
						return uni.$u.toast('暂无商品信息');
					}
					this.search_value = res[0].goods_name
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
		}
	}
</script>

<style>
	page {
		/* background: linear-gradient(#fff5f5,transparent); */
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
			// height: 90rpx;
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

				.item_1 {
					display: flex;
					align-items: center;
					height: 70rpx;
					border-radius: 10rpx;
					flex: 1;

					.item_1_search {
						display: flex;
						align-items: center;
						height: 70rpx;
						border-top: 1rpx solid #e6e6e6;
						border-left: 1rpx solid #e6e6e6;
						border-bottom: 1rpx solid #e6e6e6;
						border-radius: 10rpx 0rpx 0rpx 10rpx;
						flex: 1;
					}

					.item_1_select {
						display: flex;
						align-items: center;
						position: relative;
						padding: 0rpx 10rpx 0rpx 20rpx;
						height: 70rpx;
						line-height: 70rpx;
						background-color: #00a0ac;
						border-radius: 0rpx 10rpx 10rpx 0rpx;
						border-top: 1rpx solid #00a0ac;
						border-bottom: 1rpx solid #00a0ac;
						color: #fff;

						image {
							width: 30rpx;
							height: 30rpx;
						}

						.tip {
							position: absolute;
							left: 0;
							top: 70rpx;
							padding: 0rpx 20rpx;
							width: 100%;
							height: 0rpx;
							background-color: #fff;
							white-space: nowrap;
							border-radius: 0rpx 0rpx 5rpx 5rpx;
							color: #00a0ac;
							overflow-y: scroll;
							// border-left: 1rpx solid #00a0ac;
							// border-right: 1rpx solid #00a0ac;
							// border-bottom: 1rpx solid #00a0ac;
							text-align: center;
						}

						.active {
							height: 200rpx;
							transition: .1s;
							border-left: 1rpx solid #00a0ac;
							border-right: 1rpx solid #00a0ac;
							border-bottom: 1rpx solid #00a0ac;
						}

						.no_active {
							height: -1rpx;
							transition: .1s;
							border: none;
						}
					}
				}

				.item_2 {
					padding: 0rpx 0rpx 0rpx 30rpx;
				}
			}
		}

		.results {
			padding: 0rpx 20rpx;
			background-color: #f3f4f6;

			.goods {
				.item {
					margin-bottom: 20rpx;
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

			.merchants {
				.item1 {
					margin-bottom: 20rpx;
					width: 100%;
					border-radius: 10rpx;
					font-size: 24rpx;

					.name {
						padding: 5rpx 20rpx;
						background-color: #00a0ac;
						color: #fff;
						font-size: 24rpx;
					}

					.phone {
						padding: 10rpx 20rpx;
						display: flex;
						background-color: #fff;
						border-radius: 0rpx 0rpx 10rpx 10rpx;

						.image {
							width: 90rpx;
							height: 90rpx;
							margin-right: 20rpx;
							border-radius: 10rpx;

							image {
								width: 90rpx;
								height: 90rpx;
							}
						}
					}
				}
			}
		}

		.history {
			width: 100%;
			padding: 20rpx;
			box-sizing: border-box;

			.search_list {
				.title {
					display: flex;
					justify-content: space-between;
					align-items: center;
					width: 100%;
					font-size: 24rpx;
					font-family: PingFang SC, PingFang SC-Medium;
					font-weight: 500;
					color: #000000;
				}

				.history_item {
					margin-top: 15rpx;
					padding: 10rpx;
					box-sizing: border-box;

					.search_item {
						margin: 0rpx 20rpx 20rpx 0rpx;
						display: inline-block;
						padding: 12rpx 27rpx;
						font-size: 22rpx;
						font-weight: 500;
						text-align: CENTER;
						color: #828282;
						background-color: #fff;
					}
				}
			}
		}
	}
</style>