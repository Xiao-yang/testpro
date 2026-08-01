<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<view class="header-box" :style="{background: is_title_sticky ? '#fff' :  'transparent'}">
			<view class="" style="width: 100%;" :style="{height:statusBarHeight}"></view>
			<view class="header bc-row-between bc-align-center bc-p-row-32">
				<view class="bc-row-start bc-align-center" @click="toBack">
					<view class="back-btn bc-text-center">
						<text class="iconfont bc-jiantou_zuo" style="font-size: 30rpx;"></text>
					</view>
				</view>
				<view class="detail_tab" v-show="is_title_sticky">
					商品详情
				</view>
			</view>
		</view>
		<!-- banner -->
		<view class="banner">
			<swiper v-if="swiperList && swiperList.length > 0" 
			    @change="handleChange" 
			    style="width: 100%;height: 748rpx;"
				:indicator-dots="true"
				indicator-color="rgba(255, 255, 255, .3)"
				indicator-active-color="#fff">
			    <swiper-item v-for="(item, index) in swiperList" :key="index" class="spitem">
			       <!-- <video v-if="item.type === 'video'" 
				   :src="item.url" 
				   :loop="true"
				   :enable-play-gesture="true"
				   :show-fullscreen-btn="false" 
				   :show-center-play-btn="true"
				   :enable-progress-gesture="false"
				   :id="'myVideo' + index"></video> -->
				   <image @click="handlePreview" :src="handleDetailImgUrl(item.url)" mode="aspectFill"></image>
			    </swiper-item>
			</swiper>
			<image v-else src="/static/images/status/noimg.png" mode="aspectFill" style="width: 100%;height: 748rpx;"></image>
		</view>
		<!-- 价格 -->
		<view class="goods_detail bc-m-b-12">
			<view class="goods_price bc-fz-40" v-if="source == 1">
				<view class="goods_dis_price" v-if="disPrice">
					<text class="bc-fz-26">￥{{produceDetail.goods_sale_price}}</text><text class="bc-fz-26">￥</text><span>{{disPrice}}</span><text class="bc-fz-26 bc-m-l-8">折后价</text>
					<text style="font-size: 30rpx;" v-if="produceDetail.label_info && produceDetail.label_info.a === 1">（30天之内发货）</text>
				</view>
				<view v-else>
					<text class="bc-fz-26">￥</text><span>{{produceDetail.goods_sale_price}}</span>
					<text style="font-size: 30rpx;" v-if="produceDetail.label_info && produceDetail.label_info.a === 1">（30天之内发货）</text>
				</view>
			</view>
			<view class="goods_price bc-fz-40" v-else-if="source == 2">
				<view class="goods_dis_price" v-if="disPrice">
					<text class="bc-fz-26">￥{{produceDetail.goods_web_price}}</text><text class="bc-fz-26">￥</text><span>{{disPrice}}</span><text class="bc-fz-26 bc-m-l-8">折后价</text>
					<text style="font-size: 30rpx;" v-if="produceDetail.label_info && produceDetail.label_info.a === 1">（30天之内发货）</text>
				</view>
				<view v-else>
					<text class="bc-fz-26">￥</text><span>{{produceDetail.member_day_price}}</span><text class="bc-fz-26 bc-m-l-8">{{cardId ? '一口价' : '折后价'}}</text>
					<text style="font-size: 30rpx;" v-if="produceDetail.label_info && produceDetail.label_info.a === 1">（30天之内发货）</text>
				</view>
			</view>
			<view class="goods_price bc-fz-40" v-else>
				<view class="goods_dis_price" v-if="disPrice">
					<text class="bc-fz-26">￥{{produceDetail.goods_web_price}}</text><text class="bc-fz-26">￥</text><span>{{disPrice}}</span><text class="bc-fz-26 bc-m-l-8">折后价</text>
					<text style="font-size: 30rpx;" v-if="produceDetail.label_info && produceDetail.label_info.a === 1">（30天之内发货）</text>
				</view>
				<view v-else>
					<text class="bc-fz-26">￥</text><span>{{produceDetail.discount_price}}</span><text class="bc-fz-26 bc-m-l-8">折后价</text>
					<text style="font-size: 30rpx;" v-if="produceDetail.label_info && produceDetail.label_info.a === 1">（30天之内发货）</text>
				</view>
			</view>
			<view class="goods_name">
				<view class="text">
					<text class="self" v-if="produceDetail.goods_owner && produceDetail.goods_owner == 18">自营</text>
					<text class="self1" v-if="produceDetail.label_info && produceDetail.label_info.b == 1">次日达</text>
				    {{produceDetail.goods_name}}
				</view>
				<view class="text1" v-if="produceDetail.goods_unit">
					规&emsp;&emsp;格：{{produceDetail.goods_unit + (produceDetail.goods_unit_name && produceDetail.goods_unit_name.length > 2 ? produceDetail.goods_unit_name.slice(0,produceDetail.goods_unit_name.indexOf('/')) : '') + ' x ' + (produceDetail.goods_unit_scale + produceDetail.goods_spec)}}
				</view>
				<view class="text1" v-if="activityType === 'homeActivity' && produceDetail.member_day_limit_count > 0">
					库&emsp;&emsp;存：{{(produceDetail.member_day_limit_count - produceDetail.member_day_sales_count) <= 0 ? '该商品已售罄' : (produceDetail.member_day_limit_count - produceDetail.member_day_sales_count) + '件'}}
				</view>
				<view class="text1" v-if="activityType === 'discount' && produceDetail.discount_limit_count > 0">
					库&emsp;&emsp;存：{{(produceDetail.discount_limit_count - produceDetail.discount_sales_count) <= 0 ? '该商品已售罄' : (produceDetail.discount_limit_count - produceDetail.discount_sales_count) + '件'}}
				</view>
				<view class="text1" v-if="produceDetail.manufacture_date">
					生产日期：<text style="color: #ff5301;text-decoration: underline;">{{produceDetail.manufacture_date}}</text>
				</view>
				<view class="text1" style="display: flex;flex-wrap: wrap;" v-if="productionDate.length > 0">
					生产日期：
					<view style="display: flex;flex-wrap: wrap;color: #ff5301;" v-for="(item, index) in productionDate" :key="index">
						<view style="margin-right: 20rpx;text-decoration: underline;">{{item}}</view>
					</view>
				</view>
				<view class="text1" v-if="activityType === 'homeActivity' && (produceDetail.member_day_min_count > 0 || produceDetail.member_day_max_count > 0)">
					活动限购：<text style="color: #ff5301;margin-right: 20rpx;" v-if="produceDetail.member_day_min_count > 0">最低采购{{produceDetail.member_day_min_count}}件</text><text style="color: #ff5301;" v-if="produceDetail.member_day_max_count > 0">限购{{produceDetail.member_day_max_count}}件</text>
				</view>
				<view class="text1" v-if="activityType === 'discount' && (produceDetail.discount_min_count > 0 || produceDetail.discount_max_count > 0)">
					特价限购：<text style="color: #ff5301;margin-right: 20rpx;" v-if="produceDetail.discount_min_count > 0">最低采购{{produceDetail.discount_min_count}}件</text><text style="color: #ff5301;" v-if="produceDetail.discount_max_count > 0">限购{{produceDetail.discount_max_count}}件</text>
				</view>
			</view>
		</view>
		<!-- 规格数量 -->
		<view class="unit_num bc-m-b-12">
			<u-cell-group>
				<u-cell size="large" title="数量" value="" class="test">
					<view slot="value" class="u-slot-value">
						<u-number-box buttonSize="24" v-model="goods_number" @change="valChange"></u-number-box>
					</view>
				</u-cell>
			</u-cell-group>
		</view>
		<!-- 店家 -->
		<view class="merchants" v-if="produceDetail.shop">
			<view class="img">
				<image v-if="produceDetail.shop.logo" :src="handleImgUrl(produceDetail.shop.logo)" mode=""></image>
				<image v-else src="/static/images/status/noimg.png" mode=""></image>
			</view>
			<view class="name">
				{{produceDetail.shop.name}}
			</view>
			<view class="btn" @click="handelOrgmsg(produceDetail.shop)">
				进店逛逛
			</view>
		</view>
		<!-- 详情 -->
		<view class="detail">
			<view class="title">
				商品详情
			</view>
			<view class="detail_image">
				<view class="detail_title">
					<mp-html :content="goodsInfo ? goodsInfo : produceDetail.goods_info" />
				</view>
				<view class="img" v-for="(item,index) in produceDetail.goods_image_list" :key="index">
					<image :src="handleDetailImgUrl(item)" mode="widthFix"></image>
				</view>
			</view>
		</view>
		<view :style="{'height': `${120+safeAreaBottom}rpx`,'width': '100%','background-color': '#F3F4F6'}"></view>
		<view class="carts">
			<view class="goods-carts">
				<view class="nav">
					<view class="nav_left">
						<view class="icon" @click="handleGoHome">
							<u-icon name="home" color="#8b8c8c" size="40rpx"></u-icon>
							<text>首页</text>
						</view>
						<view class="icon" @click="handleGoCart">
							<u-icon name="shopping-cart" color="#8b8c8c" size="40rpx"></u-icon>
							<text>购物车</text>
							<view class="num">
								{{cartCount > 99 ? 99 : cartCount}}
							</view>
						</view>
					</view>
					<view class="nav_right">
						<view class="cart" @click="handleAddCart">
							加入购物车
						</view>
						<view class="pay" @click="handlePay">
							立即购买
						</view>
					</view>
				</view>
				<view class="" style="width: 100%" :style="{height:safeAreaBottom + 'rpx'}"></view>
			</view>
		</view>
		<!-- 选择商品 -->
		<u-popup :zIndex="999" :show="showPopup" mode="bottom" @close="close" @open="openPopup" :round="10"
			:closeable="true">
			<view class="select_goods">
				<view class="goods_info">
					<view class="goods_img">
						<image v-if="produceDetail.goods_image" :src="handleImgUrl(produceDetail.goods_image)" mode=""></image>
						<image v-else src="/static/images/status/noimg.png" mode=""></image>
					</view>
					<view class="info">
						<view class="name">
							{{produceDetail.goods_brand ? (produceDetail.goods_brand + ' - ') : ''}}{{produceDetail.goods_name}}
						</view>
						<view class="price">
							<text class="bc-fz-26">￥</text>{{source == 1 ? produceDetail.goods_sale_price : source == 2 ? produceDetail.member_day_price : produceDetail.discount_price}}
						</view>
					</view>
				</view>
				<!-- 规格 -->
				<view class="unit" v-if="specList.length > 0">
					<view class="title">
						规格
					</view>
					<view :class="['unit_item', index === specIndex ? 'active' : '']" v-for="(item, index) in specList" :key="item.goods_id" @click="set_select_unit_index1(item)">
						{{item.spec_name}}
					</view>
				</view>
				<view class="unit">
					<view class="title">
						单位
					</view>
					<view class="unit_item active">
						 {{produceDetail.goods_unit + (produceDetail.goods_unit_name && produceDetail.goods_unit_name.length > 2 ? produceDetail.goods_unit_name.slice(0,produceDetail.goods_unit_name.indexOf('/')) : '') + ' x ' + (produceDetail.goods_unit_scale + produceDetail.goods_spec)}}
					</view>
				</view>
				<!-- 购买数量 -->
				<view class="number">
					<view class="title">
						购买数量
					</view>
					<view class="add_num">
						<u-number-box buttonSize="24" v-model="goods_number" @change="valChange"></u-number-box>
					</view>
				</view>
				<!-- 按钮 -->
				<view class="btn">
					<view class="" @click="handelAddCart">
						加入购物车
					</view>
					<view class="" @click="handlePay">
						立即购买
					</view>
				</view>
			</view>
		</u-popup>
	</view>

</template>

<script>
    import {
		mallCartAdd,
		mallCartList,
		mallGoodsDetail,
		mallPesticideCertTagInfo,
		mallGoodsSpec,
		dotLogListCreate
	} from '@/api/mall.js'
	export default {
		data() {
			return {
				is_title_sticky: false,
				defaultImg: [''],
				overlayShow: true,
				showPopup: false,
				goods_number: 1, // 商品数量
				currentNum: 0,
				goodsDetail: {},
				produceDetail: {}, // 商品详情数据
				select_unit_index1: 0, // 规格选中的索引
				select_unit_index2: 0,
				loadStatus: 'loading',
				unit_name: '', // 选择的规格,
				good_count: 0, // 购物车数量
				ID: '',
				swiperList: [],
				cartCount: 0,
				goodsInfo: '',
				specList: [],
				specIndex: -1,
				enterTime: '',
				outTime: '',
				stayTime: '',
				dotId: '',
				goodsId: '',
				isCoupon: '1',
				isCradAmount: '1',
				isCrad: '1',
				isDiscount: 0,
				source: 1,
				activityId: '',
				activityType: '',
				isOver: '1',
				disPrice: '',
				cardId: '',
				productionDate: []
			}
		},
		onLoad(option) {
			console.log(option);
			this.activityType = option.activityType ? option.activityType : ''
			if(option?.source){
				this.source = option.source
			}
			if(option?.activityId){
				this.activityId = option.activityId
			}
			if(option?.disPrice){
				this.disPrice = option.disPrice
			}
			if(option?.card_id){
				this.cardId = option.card_id
			}
			if(option?.id){
				this.goodsId = option.id
				this.isDiscount = option.isDiscount ? Number(option.isDiscount) : 0
				this.isCoupon = option.isCoupon ? Number(option.isCoupon) : '1'
				this.isCradAmount = option.isCradAmount ? Number(option.isCradAmount) : '1'
				this.isCrad = option.isCrad ? Number(option.isCrad) : '1'
				this.getProduceDetail(option.id, 'init')
			}
			if(option?.isOver){
				this.isOver = option.isOver
			}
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
		onPageScroll(e) {
			if (e.scrollTop > 60) {
				this.is_title_sticky = true;
			} else {
				this.is_title_sticky = false;
			}
		},
		computed: {
			statusBarHeight() {
				return uni.$u.addUnit(uni.$u.sys().statusBarHeight, 'px')
			},
		},
		methods: {
			handleChange(item){
				let currentId = 'myVideo' + item.detail.current;
				this.swiperList.forEach((item, index) => {
				 	let temp = 'myVideo' + index
				 	if (temp !== currentId) {
				 		uni.createVideoContext(temp).pause();
				 	}
				})
			},
			handlePreview(){
				uni.previewImage({
			        urls: this.produceDetail.goods_image_list
		        })
			},
			toBack(){
				uni.navigateBack()
			},
			// 去首页
			goHome() {
				uni.redirectTo({
					url: '/pages/mall/index'
				})
			},
			// 切换规格
			set_select_unit_index1(item) {
				if(!item.goods_id || item.goods_id == this.ID) return
				this.getProduceDetail(item.goods_id)
			},
			// 进入店铺
			handelOrgmsg(item) {
				uni.navigateTo({
					url: "/pages/mall/home/shop/index?id=" + item.id
				})
			},
			handleGoHome(){
				this.goHome()
			},
			handleGoCart(){
				this.checkAuth(() => {
					uni.redirectTo({
						url: '/pages/mall/index?pageIndex=2&title=' + '购物车'
					})
				})
			},
			handleAddCart(){
				if(this.isOver == '0'){ // 0表示活动结束或未开始 1表示开始
					uni.$u.toast('活动暂未开始，敬请期待！');
					return
				}
				if(this.produceDetail.status !== 1 || this.produceDetail.show_in_shop !== 1){
					this.$toast('该商品已下架，看看其他商品吧')
					return
				}
				this.checkAuth(() => {
					this.showPopup = true
				})
			},
			handlePay(){
				if(this.isOver == '0'){ // 0表示活动结束或未开始 1表示开始
					uni.$u.toast('活动暂未开始，敬请期待！');
					return
				}
				if(this.produceDetail.status !== 1 || this.produceDetail.show_in_shop !== 1){
					this.$toast('该商品已下架，看看其他商品吧')
					return
				}
				// 判断商品是否限购
				if(this.activityType === 'homeActivity' && this.produceDetail.member_day_max_count > 0){
					if(this.goods_number > this.produceDetail.member_day_max_count){
						this.$toast(`该商品限购${this.produceDetail.member_day_max_count}件,请调整购买数量`)
						return
					}
				}
				// 判断商品是否限购
				if(this.activityType === 'homeActivity' && this.produceDetail.member_day_min_count > 0){
					if(this.goods_number < this.produceDetail.member_day_min_count){
						this.$toast(`该商品最低采购${this.produceDetail.member_day_min_count}件,请调整购买数量`)
						return
					}
				}
				// 判断商品是否限购
				if(this.activityType === 'homeActivity' && this.produceDetail.member_day_limit_count > 0){
					if(this.goods_number > (this.produceDetail.member_day_limit_count - this.produceDetail.member_day_sales_count)){
						let str = this.produceDetail.member_day_limit_count - this.produceDetail.member_day_sales_count <= 0 ? '该商品已售罄' : `该商品限购${this.produceDetail.member_day_limit_count - this.produceDetail.member_day_sales_count}件,请调整购买数量`
						this.$toast(str)
						return
					}
				}
				
				// 判断商品是否限购
				if(this.activityType === 'discount' && this.produceDetail.discount_max_count > 0){
					if(this.goods_number > this.produceDetail.discount_max_count){
						this.$toast(`该商品限购${this.produceDetail.discount_max_count}件,请调整购买数量`)
						return
					}
				}
				// 判断商品是否限购
				if(this.activityType === 'discount' && this.produceDetail.discount_min_count > 0){
					if(this.goods_number < this.produceDetail.discount_min_count){
						this.$toast(`该商品最低采购${this.produceDetail.discount_min_count}件,请调整购买数量`)
						return
					}
				}
				// 判断商品是否限购
				if(this.activityType === 'discount' && this.produceDetail.discount_limit_count > 0){
					if(this.goods_number > (this.produceDetail.discount_limit_count - this.produceDetail.discount_sales_count)){
						let str = this.produceDetail.discount_limit_count - this.produceDetail.discount_sales_count <= 0 ? '该商品已售罄' : `该商品限购${this.produceDetail.discount_limit_count - this.produceDetail.discount_sales_count}件,请调整购买数量`
						this.$toast(str)
						return
					}
				}
				this.checkAuth(() => {
					let price = this.source == 1 ? this.produceDetail.goods_sale_price : this.source == 2 ? this.produceDetail.member_day_price : this.produceDetail.discount_price
					let units = [{
						goods_id: Number(this.produceDetail.goods_id),
						price: price,
						totalPrice: price * this.goods_number,
						qty: this.goods_number,
						goods_name: this.produceDetail.goods_name,
						goods_brand: this.produceDetail.goods_brand,
						cart_id: '',
						goods_image: this.produceDetail.goods_image,
						shop_name: this.produceDetail.shop.name,
						shop_id: this.produceDetail.shop.id,
						source: this.source,
						day_id: this.activityId,
						goods_owner: this.produceDetail.goods_owner,
						label_info: this.produceDetail.label_info,
						card_id: this.cardId
					}]
					uni.setStorageSync('pro_list', JSON.stringify(units))
				
					uni.navigateTo({
						url: `/pages/mall/order/commitOrder?isDiscount=${this.isDiscount}&isCoupon=${this.isCoupon}&isCradAmount=${this.isCradAmount}&isCrad=${this.isCrad}`
					});
				})
			},
			// 加入购物车
			handelAddCart() {
				const cartData = {
					shop_id: this.produceDetail.shop.id,
					goods_id: this.produceDetail.goods_id,
					count: this.goods_number,
					note: this.activityId,
					source: this.source // 1:普通商品 2:会员日活动商品 3:特价专区商品
				}
				mallCartAdd(cartData).then(res => {
					this.getMallCartList()
					uni.showToast({
						title: '已加入购物车',
						icon: 'success',
						duration: 2000,
					})
					this.showPopup = false
				}).catch(err => {
					uni.showToast({
						title: '加入失败',
						icon: 'error',
						duration: 2000,
					})
				})
			},
			valChange(item) {},
			handelOpenPopup() {
				this.showPopup = true
			},
			openPopup() {},
			close() {
				this.showPopup = false
			},
			// 获取商品详情信息
			getProduceDetail(id, init) {
				mallGoodsDetail({
					goods_id: id,
					day_id: this.activityId
				}).then(res => {
					this.produceDetail = res
					this.goodsDetail = res.shop
					this.overlayShow = false
					// 获取商品规格
					this.ID = res.goods_id
					this.getMallSpec(res.goods_id)
					let newArr2 = []
					this.produceDetail.goods_image_list.forEach(item => {
						newArr2.push({
							url: item,
							type: 'image'
						})
					})
					this.swiperList = newArr2
					
					this.productionDate = this.produceDetail.warehouse_info.flatMap(item => 
					  item.warehouse_manufacture_list.map(manufacture => manufacture.manufacture_date)
					);
				}).catch(err => {
					this.$toast(err.msg)
				}).finally(() =>{
					this.$nextTick(() =>{
						this.getMallPesticideCertTagInfo()
					})
					// 初始化时记录进入时间
					if(init){
						this.handleCreatedLog(1)
					}
				})
			},
			// 获取购物车列表
			getMallCartList() {
				mallCartList().then(res => {
					this.cartCount = res.count
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
		    getMallPesticideCertTagInfo(){
				let id = this.produceDetail.pesticide_info ? this.produceDetail.pesticide_info.cert_id : ''
				if(id){
					mallPesticideCertTagInfo({
						pesticide_cert_id: id
					}).then(res => {
						this.goodsInfo = res.html
					}).catch(err => {
						this.$toast(err.msg)
					}).finally(() =>{
						this.$nextTick(() =>{
							this.getMallCartList()
						})
					})
				}else{
					this.$nextTick(() =>{
						this.getMallCartList()
					})
				}
			},
			getMallSpec(ID){
				mallGoodsSpec({
					goods_id: ID
				}).then(res => {
					if(res.main_goods_id){
						this.specList = res.goods_list ? res.goods_list : []
						this.specList.unshift({goods_id: res.main_goods_id, spec_name: res.spec_name})
						this.specIndex = this.specList.findIndex(item => item.goods_id == ID)
					}else{
						this.specList.unshift({spec_name: this.produceDetail.goods_unit + this.produceDetail.goods_unit_name})
						this.specIndex = 0
					}
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			handleCreatedLog(time){
				dotLogListCreate({
					dot_id: this.dotId,
					order_id: '',
					goods_id: [this.goodsId],
					dot_type: 1,
					path: this.$mp.page.route,
					context: this.produceDetail.goods_name ? (this.produceDetail.goods_name + '商品') : '商品详情页',
					hold_time: Number(time)
				}).then(res => {
					this.dotId = res.dot_id
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	/deep/ .u-fade-enter-active {
		z-index: 998 !important;
	}
	.header-box {
		position: fixed;
		top: 0rpx;
		left: 0rpx;
		z-index: 99;
		width: 100%;
		// padding-top: var(--status-bar-height);

		.header {
			position: relative;
			width: 100%;
			height: 40px;

			// background: red;
			.detail_tab {
				position: absolute;
				left: 50%;
				transform: translate(-50%);
			}
		}

		.back-btn {
			width: 60rpx;
			line-height: 60rpx;
			background: rgba(254, 254, 254, 0.50);
			border-radius: 100%;
		}
	}

	.box {
		background-color: #F3F4F6;
		height: 100vh;
		// overflow-y: scroll;
		position: relative;
		font-size: 24rpx;

		.navBarBox {
			position: relative;
			width: 750rpx;

			.navBar {
				padding: 10rpx 30rpx;
				padding-bottom: 20rpx;
				display: flex;
				flex-direction: row;
				justify-content: flex-start;
				align-items: center;
				color: #000;
				background-color: #fff;

				.icon {
					display: flex;

					/deep/ .u-search {
						width: 292rpx;
					}

					/deep/ .u-icon--right {
						margin-right: 22rpx;
					}
				}
			}
		}

		.have_merchants {
			padding-top: 450rpx;
			position: absolute;
			left: 50%;
			transform: translate(-50%, 0);
			width: 100%;
			text-align: center;
			box-sizing: border-box;
			background-color: #f3f3f3;
		}

		.banner {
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

			.indicator-num {
				padding: 2px 0;
				background-color: rgba(0, 0, 0, 0.35);
				border-radius: 100px;
				width: 35px;
				@include flex;
				justify-content: center;
				box-sizing: border-box;

				&__text {
					color: #FFFFFF;
					font-size: 12px;
				}
			}
		}

		.goods_detail {
			background-color: #FFFFFF;

			.goods_price {
				padding: 16rpx 20rpx 6rpx 32rpx;
				width: 750rpx;
				color: #FA5B07;
				text-align: start;
				.goods_dis_price{
					text:nth-child(1){
						margin-right: 5rpx;
						color: #626262;
						text-decoration: line-through;
					}
				}
			}

			.goods_name {
				padding: 0rpx 25rpx 20rpx 32rpx;
				width: 100%;

				.text {
					font-weight: 500;
					color: #303133;
					font-size: 28rpx;
					.self{
						padding: 0rpx 10rpx;
						color: #fff;
						font-size: 22rpx;
						margin-right: 10rpx;
						background-color: #ff5301;
						border-radius: 10rpx;
					}
					.self1{
						padding: 0rpx 10rpx;
						color: #fff;
						font-size: 22rpx;
						margin-right: 10rpx;
						background-color: #4ebf78;
						border-radius: 10rpx;
					}
				}
				.text1{
					margin-top: 5rpx;
					color: #303133;
					font-size: 26rpx;
				}
			}
		}

		.unit_num {
			width: 100%;
			background-color: #fff;

			/deep/ .u-cell__body--large.data-v-1c4434ae {
				// padding-bottom: 0;
			}

			/deep/ .u-number-box__minus {
				border: 1rpx solid #ccc;
				border-radius: 50% 0 0 50%;
				background-color: #fff !important;
				width: 60rpx !important;
				height: 60rpx !important;
			}

			/deep/.u-number-box__input {
				margin: 0rpx !important;
				background-color: #fff !important;
				border-top: 1rpx solid #ccc;
				border-bottom: 1rpx solid #ccc;
				height: 60rpx !important;
				box-sizing: border-box;
			}

			/deep/.u-number-box__plus {
				border: 1rpx solid #ccc;
				border-radius: 0 50% 50% 0;
				background-color: #fff !important;
				width: 60rpx !important;
				height: 60rpx !important;
			}

			/deep/.u-icon__icon {
				font-size: 24rpx !important;
			}
		}

		.merchants {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 20rpx 40rpx 20rpx 32rpx;
			width: 100%;
			background-color: #FFFFFF;
			box-sizing: border-box;
			margin-bottom: 5rpx;

			.img {
				width: 76rpx;
				height: 76rpx;
				margin-right: 18rpx;

				image {
					width: 76rpx;
					height: 76rpx;
				}
			}

			.name {
				flex: 1;
				font-size: 26rpx;
				font-weight: 400;
				text-align: LEFT;
				color: #202122;
			}

			.btn {
				padding: 0rpx 20rpx;
				height: 56rpx;
				border: 2rpx solid #fe8512;
				border-radius: 30rpx;
				font-size: 24rpx;
				font-weight: 400;
				text-align: LEFT;
				color: #fe8512;
				text-align: center;
				line-height: 56rpx;
			}
		}

		.detail {
			background-color: #fff;

			.title {
				padding: 30rpx 25rpx 7rpx 25rpx;
				font-size: 26rpx;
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
					font-size: 26rpx;
					font-family: PingFang SC, PingFang SC-Medium;
					font-weight: 500;
					text-align: LEFT;
					color: #808388;
				}
			}

			.detail_image {
				// margin-bottom: 300rpx;
				padding: 0rpx 25rpx 30rpx 25rpx;
				box-sizing: border-box;

				.detail_title {
					margin-bottom: 15rpx;
					font-size: 26rpx;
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
				.detail_item{
					margin-top: 20rpx;
					width: 100%;
					.detail_item_title{
						margin-bottom: 15rpx;
						display: flex;
						// align-items: center;
						justify-content: space-between;
						font-size: 24rpx;
						view:nth-child(1){
							// width: 260rpx;
						}
						view:nth-child(2){
							flex: 1;
						}
					}
					.table{
						margin-bottom: 20rpx;
						/deep/ .uni-table{
							width: 100% !important;
							min-width: calc(100vw - 55rpx)!important;
							.uni-table-tr{
								width: 100% !important;
							}
						}
						/deep/ .uni-table-scroll{
							width: 100% !important;
							overflow-x: none;
						}
						
						/deep/ .uni-table-tr{
							width: 100% !important;
						}
						/deep/ .uni-table-th{
							width: 15% !important;
						}
					}
				}
			}
		}

		.example-body {
			padding: 0;
			/* #ifndef APP-NVUE */
			display: block;
			/* #endif */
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
				padding: 15rpx 20rpx;
				display: flex;
				justify-content: space-between;
				border-top: 1rpx solid #E9E9E9;
				.nav_left{
					display: flex;
					.icon{
						margin-right: 20rpx;
						position: relative;
						display: flex;
						flex-direction: column;
						justify-content: center;
						align-items: center;
						text{
							font-size: 22rpx;
							white-space: nowrap;
						}
						.num{
							position: absolute;
							right: 2rpx;
							top: -12rpx;
							background-color: red;
							color: #fff;
							border-radius: 20rpx;
							font-size: 18rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							width: 40rpx;
							height: 40rpx;
						}
					}
				}
				.nav_right{
					display: flex;
					flex: 1;
					view{
						padding: 20rpx 0rpx;
						width: 50%;
						color: #fff;
						text-align: center;
					}
					view:nth-child(1){
						background-color: #fe9013;
						border-radius: 40rpx 0rpx 0rpx 40rpx;
					}
					view:nth-child(2){
						background-color: #ff5301;
						border-radius: 0rpx 40rpx 40rpx 0rpx;
					}
				}
			}
		}

		.select_goods {
			padding: 30rpx;
			box-sizing: border-box;

			.goods_info {
				display: flex;

				.goods_img {
					margin-right: 10rpx;
					width: 160rpx;
					height: 160rpx;

					image {
						width: 160rpx;
						height: 160rpx;
					}
				}

				.info {
					display: flex;
					flex-direction: column;
					justify-content: space-between;

					.name {
						width: 450rpx;
						display: -webkit-box;
						-webkit-box-orient: vertical;
						-webkit-line-clamp: 2; // 此行用于控制从多少行开始，溢出时用省略号替换
						overflow: hidden;
						word-break: break-all;
					}

					.price {
						color: #FA5B07;

						text.bc-fz-26 {}
					}
				}
			}

			.unit {
				padding: 30rpx 0rpx 0rpx 0rpx;
				box-sizing: border-box;

				.title {
					font-size: 24rpx;
					margin-bottom: 10rpx;
				}

				.unit_item {
					display: inline-block;
					padding: 8rpx 16rpx;
					margin: 8rpx 16rpx 8rpx 0;
					border: 1rpx solid #999;
					border-radius: 5rpx;

					&.active {
						border: 1rpx solid #fe5200;
						color: #fe5200;
						background: #ffffff;
					}
				}

			}

			.number {
				margin-top: 40rpx;
				display: flex;
				justify-content: space-between;
				width: 100%;

				.title {
					font-size: 24rpx;
				}

				.add_num {}

			}

			.btn {
				margin-top: 40rpx;
				display: flex;
				justify-content: space-between;

				view {
					width: 347rpx;
					height: 80rpx;
					font-size: 26rpx;
					text-align: center;
					line-height: 80rpx;
				}

				view:nth-child(1) {
					background-color: #fd9012;
					color: #fff;
					border-radius: 10rpx 0rpx 0rpx 10rpx;
				}

				view:nth-child(2) {
					background-color: #fe5200;
					color: #fff;
					border-radius: 0rpx 10rpx 10rpx 0rpx;
				}
			}
		}

		.warp {
			display: flex;
			align-items: center;
			justify-content: center;
			height: 100%;
		}
	}
</style>