<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
    <view class="box">
    	<view class="header" :style="{background: isTitleSticky ? '#fff' :  'transparent'}">
    		<view class="" style="width: 100%;" :style="{height:statusBarHeight + 'px'}"></view>
    		<view class="header_content">
    			<view class="header_back" @click="goBack()">
    				<u-icon name="arrow-left" color="#606266" size="36rpx"></u-icon>
    			</view>
    			<view class="header_title" v-show="isTitleSticky">
    				商品详情
    			</view>
    		</view>
    	</view>
    	<view class="banner">
    		<swiper v-if="swiperList && swiperList.length > 0" 
    		    @change="handleChange" 
    		    style="width: 100%;height: 748rpx;"
    			:indicator-dots="true"
    			indicator-color="rgba(255, 255, 255, .3)"
    			indicator-active-color="#fff">
    		    <swiper-item v-for="(item, index) in swiperList" :key="index" class="spitem">
    			    <image @click="handlePreview" :src="handleDetailImgUrl(item.url)" mode="aspectFill"></image>
    		    </swiper-item>
    		</swiper>
    		<image v-else src="/static/status/noimg.png" mode="aspectFill" style="width: 100%;height: 748rpx;"></image>
    	</view>
    	<view class="goods_info">
			<view class="goods_price">
				<view class="">
					<text>￥</text>
					<text>{{goodsData.goods_web_price}}</text>
				</view>
			</view>
    		<view class="goods_name">
    			<view class="text">{{goodsData.goods_name}}</view>
    			<view class="text">
    				规格: {{goodsData.goods_unit + (goodsData.goods_unit_name && goodsData.goods_unit_name.length > 2 ? goodsData.goods_unit_name.slice(0,goodsData.goods_unit_name.indexOf('/')) : '') + ' x ' + (goodsData.goods_unit_scale + goodsData.goods_spec)}}
				</view>
    		</view>
    	</view>
		<view class="cell">
			<view class="img">
				<image v-if="goodsData.shop" :src="goodsData.shop.logo" mode="widthFix"></image>
				<text class="bc-line-2">{{goodsData.company_name}}</text>
			</view>
		</view>
    	<view class="detail">
    		<view class="title">
    			商品详情
    		</view>
    		<view class="detail_image" :style="{padding: '0rpx 20rpx'}">
    			<view class="detail_title">
    				<mp-html :content="goodsInfo" />
    			</view>
    			<view class="img" v-for="(item,index) in goodsData.goods_image_list" :key="index">
    				<image :src="handleDetailImgUrl(item)" mode="widthFix"></image>
    			</view>
    		</view>
    	</view>
    	<view :style="{'height': `120rpx`,'width': '100%','background-color': '#f3f4f6'}"></view>
		<view class="carts" v-if="employeeData.phone">
			<view class="goods-carts">
				<view class="nav">
					<view class="nav_right">
						<view class="pay" @click="handleCall">
							请联系{{employeeData.name}}-{{employeeData.phone}}
						</view>
					</view>
				</view>
			</view>
		</view>
    </view>
</template>

<script>
	import {
		mallGoodsDetail,
		wxLocation,
		userCompanyDeliverAddressList
	} from '@/api/mall.js'
	import {
		employeeListV2
	} from '@/api/company.js'
	export default {
		data() {
			return {
				isTitleSticky: false,
				statusBarHeight: 0,
				swiperList: [],
				companyId: '',
				goodsData: {},
				showPopup: false,
				goodsInfo: '',
				params: {
					province: "",
					city: "",
					district: "",
					longitude: "",
					latitude: "",
					version: 1
				},
				employeeData: {
					name: '',
					phone: ''
				}
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getGoodsDetail(options.id)
			// #ifdef APP-PLUS
			this.handelGetAddress()
			//#endif
			// #ifdef H5
			this.getEmployeeData()
			//#endif
		},
		onPageScroll(e){
			if (e.scrollTop > 60) {
				this.isTitleSticky = true;
			} else {
				this.isTitleSticky = false;
			}
		},
		methods: {
			handelGetAddress(){
				if(uni.getStorageSync('locationParams')){
					let data = uni.getStorageSync('locationParams')
					this.params.province = data.province ? data.province : ''
					this.params.city = data.city ? data.city : ''
					this.params.district = data.district ? data.district : ''
					this.params.longitude = data.longitude
					this.params.latitude = data.latitude
					this.getEmployeeData()
					return
				}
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
						this.params.longitude = res.list[0].longitude
						this.params.latitude = res.list[0].latitude
						this.getEmployeeData()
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
						this.params.longitude = res.longitude
						this.params.latitude = res.latitude
						uni.setStorageSync('locationParams', this.params)
						this.getEmployeeData()
					}).catch(err => {
						this.getEmployeeData()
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
								this.params.longitude = res.longitude
								this.params.latitude = res.latitude
								uni.setStorageSync('locationParams', this.params)
								this.getEmployeeData()
							}).catch(err => {
								this.getEmployeeData()
							})
						},
						fail: (err) => {
							this.getEmployeeData()
						}
					});
				}
			},
			getEmployeeData() {
				if(this.params.province){
					employeeListV2({
						company_id: 18,
						status: 1,
						desc: "",
						order_by: "",
						role_template: 0,
						page: 1,
						size: 1,
						keyword: "",
						province: this.params.province,
						city: this.params.city,
						area: this.params.district
					}).then(res => {
						if(res.count > 0){
							this.employeeData.name = res.list[0].name
							this.employeeData.phone = res.list[0].phone
						}else{
							// 黄总
							this.employeeData.name = '黄经理'
							this.employeeData.phone = '18925127688'
						}
					}).catch(err => {
						// 黄总
						this.employeeData.name = '黄经理'
						this.employeeData.phone = '18925127688'
						uni.$u.toast(err.msg);
					})
				}else{
					// 黄总
					this.employeeData.name = '黄经理'
					this.employeeData.phone = '18925127688'
				}
			},
			handleCall(){
				uni.makePhoneCall({
					phoneNumber: this.employeeData.phone
				});
			},
			handleChange(){
				
			},
			handlePreview(){
				uni.previewImage({
				    urls: this.goodsData.goods_image_list
				})
			},
			goBack(){
				uni.navigateBack()
			},
			getGoodsDetail(id){
				mallGoodsDetail({
					goods_id: id
				}).then(res => {
					this.goodsData = res
					let newArr = []
					this.goodsData.goods_image_list.forEach(item => {
						newArr.push({
							url: item,
							type: 'image'
						})
					})
					this.swiperList = newArr
				}).catch(err => {
					uni.$u.toast(err.msg);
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
<style lang='scss' scoped>
    .box {
    	position: relative;
    	font-size: 26rpx;
		
		.header{
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			z-index: 9;
			.header_content{
				position: relative;
				padding: 5rpx 20rpx ;
				width: 100%;
				height: 44px;
				.header_back{
					position: absolute;
					left: 20rpx;
					top: 50%;
					transform: translate(0, -50%);
					padding-left: 5rpx;
					display: flex;
					align-items: center;
					width: 50rpx;
					height: 50rpx;
					background-color: rgba(254, 254, 254, 0.5);
					border-radius: 50%;
				}
				.header_title{
					display: flex;
					align-items: center;
					justify-content: center;
					width: 100%;
					height: 100%;
				}
			}
		}
    
    	.banner {
			background-color: #fff;
    		.spitem{
    			width: 100%;
    			height: 100%;
    			video{
    				width: 100%;
    				height: 100%;
    			}
    			image{
    				width: 100%;
    				height: 100%;
    			}
    		}
    	}
    
    	.goods_info{
			padding: 20rpx 30rpx;
			background-color: #fff;
			.goods_price{
				color: #FA5B07;
				font-size: 50rpx;
				text:nth-child(1){
					font-size: 28rpx;
				}
			}
			.goods_name{
				.text:nth-child(1){
					margin: 10rpx 0rpx;
					font-size: 30rpx;
					color: #333;
				}
				.text:nth-child(2){
					font-size: 24rpx;
					color: #666;
				}
			}
		}
    
    	.cell {
			margin-top: 10rpx;
			padding: 0rpx 20rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
    		width: 100%;
			height: 110rpx;
    		background-color: #fff;
			.text{
				font-size: 30rpx;
			}
			.img{
				padding-right: 20rpx;
				display: flex;
				align-items: center;
				flex: 1;
				image{
					width: 80rpx;
					height: 80rpx;
				}
				text{
					margin-left: 15rpx;
					font-size: 30rpx;
					flex: 1;
				}
			}
    	}
		
    	.detail {
    		background-color: #fff;
    
    		.title {
    			padding: 30rpx 25rpx 7rpx 25rpx;
    			font-size: 28rpx;
    			font-family: PingFang SC, PingFang SC-Medium;
    			font-weight: 600;
    			text-align: LEFT;
    			color: #202122;
    			box-sizing: border-box;
    		}
    
    		.detail_image_no {
    			padding: 40rpx 250rpx 200rpx 250rpx;
    			width: 100%;
    			box-sizing: border-box;
    			text-align: center;
    
    			image {
    				width: 250rpx;
    				height: 250rpx;
    			}
    
    			text {
    				font-size: 24rpx;
    				font-family: PingFang SC, PingFang SC-Medium;
    				font-weight: 500;
    				text-align: LEFT;
    				color: #808388;
    			}
    		}
    
    		.detail_image {
    			box-sizing: border-box;
    
    			.detail_title {
    				margin-bottom: 15rpx;
    				font-size: 24rpx;
    				font-family: PingFang SC, PingFang SC-Medium;
    				font-weight: 500;
    				text-align: LEFT;
    				color: #515256;
    			}
    
    			.img {
    				width: 100%;
    				image {
    					width: 100%;
    				}
    			}
    		}
    	}
		
		.goods-carts {
			/* #ifndef APP-NVUE */
			display: flex;
			/* #endif */
			flex-direction: column;
			position: fixed;
			left: 0;
			right: 0;
			/* #ifdef H5 */
			left: var(--window-left);
			right: var(--window-right);
			/* #endif */
			bottom: 0;
			background: #fff;
			.nav{
				padding: 15rpx 25rpx;
				display: flex;
				justify-content: space-between;
				border-top: 1rpx solid #E9E9E9;
				.nav_right{
					display: flex;
					flex: 1;
					view{
						padding: 20rpx 10rpx;
						width: 100%;
						color: #fff;
						text-align: center;
						background-color: #ff5301;
						border-radius: 10rpx;
					}
				}
			}
		}
    }
</style>