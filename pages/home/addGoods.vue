<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="商品列表" rightBtn="新增商品" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="test">
			<view class="search">
				<view class="search_item">
					<u-search placeholder="请输入商品名称/条码" v-model="params.goods_keyword" height="60rpx" :clearabled="true"
						 @change="handleChange" @custom="handleSearch" @search="handleSearch"></u-search>
				</view>
			</view>
			<!-- 因供应商商品进货功能残缺，隐藏供应商商品选择 -->
			<!-- <view class="tab" v-if="type === 'purchase'">
				<view :class="[tabIndex === 0 ? 'actives' : '']" @click="handleClickTab(0)">
					本地商品
				</view>
				<view :class="[tabIndex === 1 ? 'actives' : '']" @click="handleClickTab(1)">
					供应商商品
				</view>
			</view> -->
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(${type === 'purchase' ? '88rpx' : '88rpx'})`}">
			<view style="border-bottom: 1rpx solid #f8f8f8;" v-for="(item,index) in goodsData" :key="item.goods_id" @click="handleClick(item,index)">
				<!-- 套餐 -->
				<view class="package" v-if="item.package_id">
					<view class="package_name">
						{{item.package_name}}
						<view class="package_name_text">套餐数量：{{item.package_count}}</view>
						<view class="package_name_text">套餐价格：{{item.total_price}}</view>
					</view>
					<view class="package_goods" v-if="item.package_goods_list.length > 0"
					    v-for="(goods,i) in item.package_goods_list" :key="goods.goods_id">
						<view class="package_goods_img">
							<image :src="goods.goods_image" mode=""></image>
						</view>
						<view class="package_goods_info">
							<view class="">
								商品名称：{{goods.goods_name}}
							</view>
							<view class="">
								商品价格：{{goods.goods_right_price}}元
							</view>
							<view class="" v-if="goods.goods_unit">
								商品单位：{{goods.goods_unit ? (goods.goods_unit + (goods.goods_unit_name.length > 2 ? goods.goods_unit_name.slice(0,goods.goods_unit_name.indexOf('/')) : '') + ' x ' + (goods.goods_unit_scale + goods.goods_spec)) : ''}}
							</view>
						</view>
					</view>
				</view>
				<!-- 普通商品 -->
				<view class="item" v-else>
					<view class="img">
						<image v-if="item.goods_image" :src="item.goods_image" :lazy-load="true" mode="aspectFill"></image>
						<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
					</view>
					<view class="info">
						<view class="info_item" v-if="item.goods_brand">
							<view class="view1">商品品牌:</view>
							<view class="view2">{{item.goods_brand}}</view>
						</view>
						<view class="info_item">
							<view class="view1">商品名称:</view>
							<view class="view2">
								<view v-if="item.pesticide_cert_info && item.pesticide_cert_info.limit_status">
									<view style="padding: 0rpx 5rpx;margin-right: 5rpx;background-color: red;color: #fff;font-size: 25rpx;">限制使用</view>
								</view>
								{{item.goods_name}}
							</view>
						</view>
						<view class="info_item" v-if="item.goods_unit">
							<view class="view1">商品单位:</view>
							<view class="view2 bc-line-2">{{item.goods_unit ? (item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods_unit_scale + item.goods_spec)) : ''}}</view>
						</view>
						<view class="info_item" v-if="type !== 'purchase'">
							<view class="view1">积分比例:</view>
							<view class="view2">{{item.credit_ratio}}</view>
						</view>
						<view class="info_item" v-if="tabIndex !== 1">
							<view class="view1">价格:</view>
							<view class="view2">{{type === 'purchase' ? item.goods_cost_price : item.goods_sale_price}}元</view>
						</view>
						<view class="info_item" v-if="tabIndex !== 1">
							<view class="view1">库存:</view>
							<view class="view2">
							    <text>{{item.goods_stock}}</text>
								<view style="margin-left: 15rpx;" v-if="item.goods_unit_scale !== 0 && item.goods_unit_scale !== null">
									({{parseInt(Number(item.goods_stock) / Number(item.goods_unit_scale)) ? parseInt(Number(item.goods_stock) / Number(item.goods_unit_scale)) : 0}}{{item.goods_unit_scale || item.goods_unit_scale == '0' ? '件' : ''}}{{(item.goods_stock % item.goods_unit_scale) ? (item.goods_stock % item.goods_unit_scale + (item.goods_unit_name ? item.goods_unit_name.slice(item.goods_unit_name.indexOf('/')+1) : '')) : ''}})
								</view>
							</view>
						</view>
						<view class="info_item" style="color: red;font-size: 28rpx;" v-if="item.goods_stock <= 0">
							<view>! 库存告急 请及时录入进货单</view>
						</view>
					</view>
				</view>
				<view class="check" v-if="item.checked" @click.stop="handleDel(item, index)">
					<u-icon name="checkmark-circle-fill" color="#6cd12d" size="36rpx"></u-icon>
					<view class="text">
						<view class="">
							价格: {{ item.price }} 元
						</view>
						<view class="">
							数量: {{ item.num }}
						</view>
					</view>
					<u-icon name="trash-fill" color="#92959b" size="36rpx"></u-icon>
				</view>
			</view>
			<bc-loadmore :status="loadStatus"></bc-loadmore>
		</view>
		<view class="btn1" @click="handleCommit" v-show="this.goodsList.length > 0">
			选好了
		</view>
		<bc-popup :show="popupShow" mode="bottom" @close="popupClose">
			<view class="pop">
				<view class="name">
					{{goods.goods_brand ? goods.goods_brand + '-' : ''}}
					{{goods.goods_name}}
					{{goods.goods_unit ? ('-' + goods.goods_unit + (goods.goods_unit_name.length > 2 ? goods.goods_unit_name.slice(0,goods.goods_unit_name.indexOf('/')) : '') + ' x ' + (goods.goods_unit_scale + goods.goods_spec)) : ''}}
				</view>
				<view class="cell">
					<view class="must">
						商品数量:
					</view>
					<view class="item" :style="{'justify-content': goods.goods_unit_scale && !goods.package_id ? 'space-around' : 'flex-start'}">
						<view class="item_input">
							<input
							:style="{ width: inputWid1(goods.goods_count) }" 
							@input="handleChangeInput1"
							type="number" 
							placeholder="" 
							border="none" 
							maxlength="13"
							v-model="goods.goods_count" />
							<text v-show="goods.goods_unit_name">({{goods.goods_unit_name ? goods.goods_unit_name.slice(goods.goods_unit_name.indexOf('/')+1) : ''}})</text>
						</view>
						<view class="item_input" v-if="!goods.package_id">
							<input
							:style="{ width: inputWid2(piece) }"
							v-if="goods.goods_unit_scale" 
							@input="handleChangeInput2" 
							type="number" 
							placeholder="" 
							border="none" 
							maxlength="13"
							v-model="piece" />
							<text v-if="goods.goods_unit_scale">(件)</text>
						</view>
					</view>
				</view>
				<view class="cell">
					<view class="must" style="width: 300rpx;">
						商品价格(元/{{goods.goods_unit_name ? goods.goods_unit_name.slice(goods.goods_unit_name.indexOf('/')+1) : ''}}):
					</view>
					<view class="item">
						<u--input type="number" placeholder="请输入商品价格" border="none" v-model="goods.goods_price"></u--input>
					</view>
				</view>
				<view class="btn">
					<view class="" style="background-color: #e44d44;" @click="popupShow = false">
						取消
					</view>
					<view class="" @click="handleAdd">
						添加
					</view>
				</view>
			</view>
		</bc-popup>
	    <bc-wheelDisc
	     	:ckId="params.warehouse_id" 
	     	:isTip="isTip" 
	     	@clickTip="handleClickTip" 
	     	@closeTip="handleCloseTip" 
	     	@searchTip="handleSearchTip"
	    ></bc-wheelDisc>
	</view>
</template>

<script defer>
	import {
		goodsList
	} from '@/api/goods.js'
	import {
		warehouseList
	} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				// 导航栏高度
				navBarHeight: 90,
				showPop: false,
				popupShow: false,
				qrValue: '',
				code: '',
				params: {
					goods_keyword: "",
					desc: "123",
					order_by: "",
					page: 1,
					size: 15,
					warehouse_id: ""
				},
				goodsData: [],
				goods: {
					goods_name: '',
					goods_id: '',
					goods_count: '',
					goods_price: '',
					goods_total_price: '',
					goods_image: '',
					goods_pd_no: '',
					goods_brand : '',
					goods_unit : '',
					pesticide_cert_info: '',
					goods_crop: '',
					goods_spec: '',
					goods_unit_name: '',
					goods_unit_scale: '',
					credit_ratio: '',
					goods_credit: '',
					isCredit: false
				},
				goodsList:[],
				Index: '',
				goodsId:[],
				goodsArr: [],
				type: '',
				list1: [{
					name: '本地商品',
				}, {
					name: '供应商商品'
				}],
				supplier_id: '',
				tabIndex: 0,
				warehouse_name: '',
				goods_unit: '',
				timer: null,
				isTip: false,
				isChange: false,
				piece: '',
				selectData: {}
			};
		},
		onLoad(options) {
			if(options.goodId){
				this.goodsId = JSON.parse(decodeURIComponent(options.goodId))
			}
			if(options.goodsArr){
				this.goodsArr = JSON.parse(decodeURIComponent(options.goodsArr))
			}
			if(options.type === 'purchase'){
				this.params.warehouse_id = 0
				this.supplier_id = options.supplierId
			}else{
				this.params.warehouse_id = options.id
				this.warehouse_name = options.name
			}
			this.type = options.type
			this.getList()
		},
		onShow() {
			uni.$on('scancodedate', (data) => {
				this.showPop = true
				this.code = data.code
				
				this.params.page == 1
				this.params.goods_keyword = this.code
				this.goodsData = []
				this.getList()
			})
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
			this.showPop = false
			this.isTip = false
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
		computed: {
			// input输入框宽度自适应
			inputWid1() {
				return function(value) {
					if (value == '' || value == 0) {
						return '100rpx';
					} else {
						return String(value).length * 25 + 'rpx';
					}
				};
			},
			inputWid2() {
				return function(value) {
					if (value == '' || value == 0) {
						return '100rpx';
					} else {
						return String(value).length * 25 + 'rpx';
					}
				};
			}
		},
		methods: {
			handleSearchTip(item){
			    this.params.page = 1
			    this.params.goods_keyword = item
			    this.isChange = true
			    this.goodsData = []
			    this.getList()
			},
			handleClickTip(){
			    this.isTip = !this.isTip 
			},
			handleCloseTip(){
			    this.isTip = false
			},
			sendValue(DATA){
				this.params.page = 1
				this.params.goods_keyword = ''
				this.goodsData = []
				this.getList()
			},
			handleGo() {
				if(this.type === 'sales'){
					uni.navigateTo({
						url: `/pages/goods/addGoods?warehouse_id=${this.params.warehouse_id}&warehouse_name=${this.warehouse_name}`
					})
				}else{
					uni.navigateTo({
						url: '/pages/goods/addGoods'
					})
				}
			},
			handleClickTab(I){
				if(this.goodsList.length > 0){
					uni.showModal({
						title: '提示',
						content: '切换(本地或供应商)商品将清空已选中商品',
						success: (res) => {
							if (res.confirm) {
								this.goodsList = []
								if(I === 1){
									this.params.supplier_id = this.supplier_id
								}else{
									this.params.supplier_id = ''
								}
								this.params.page = 1
								this.goodsData = []
								this.getList()
								this.tabIndex = I
							}
						}
					});
				}else{
					if(I === 1){
						this.params.supplier_id = this.supplier_id
					}else{
						this.params.supplier_id = ''
					}
					this.params.page = 1
					this.goodsData = []
					this.getList()
					this.tabIndex = I
				}
			},
			handleCommit(){
				if(this.goodsList.length <= 0){
					uni.$u.toast('请选择要添加的商品');
					return
				}
				uni.setStorageSync('goodsData', this.goodsList)
				uni.navigateBack()
			},
			handleAdd(){
				if(Number(this.goods.goods_price) < 0){
					uni.$u.toast('商品价格需大于零');
					return
				}
				if(Number(this.goods.goods_count) < 1){
					uni.$u.toast('商品数量不能小于1');
					return
				}
				if(!Number.isInteger(Number(this.goods.goods_count))){
					uni.$u.toast('商品数量需为整数');
					return
				}
				
				this.popupShow = false
				// 套餐
				if(this.goods.package && this.goods.package.package_id){
					console.log('套餐');
					if(this.goodsList.length >0){
						let Index = this.goodsList.findIndex(item => item.package_id && item.package_id === this.goods.package_id)
						if(Index !== -1){
							this.goodsList.splice(Index,1,JSON.parse(JSON.stringify(this.goods)))
						}else{
							this.goodsList.push(JSON.parse(JSON.stringify(this.goods)))
						}
					}else{
						this.goodsList.push(JSON.parse(JSON.stringify(this.goods)))
					}
					this.goodsData[this.Index].checked = true
					this.goodsData[this.Index].num = this.goods.goods_count
					this.goodsData[this.Index].price = this.goods.goods_price
					delete this.goods.package
					delete this.goods.package_id
				}else{ // 普通商品
				    console.log('商品');
					this.goods.goods_total_price = Number(this.goods.goods_count) * Number(this.goods.goods_price)
					if(this.goodsList.length >0){
						let Index = this.goodsList.findIndex(item => item.goods_id === this.goods.goods_id)
						if(Index !== -1){
							this.goodsList.splice(Index,1,JSON.parse(JSON.stringify(this.goods)))
						}else{
							this.goodsList.push(JSON.parse(JSON.stringify(this.goods)))
						}
					}else{
						this.goodsList.push(JSON.parse(JSON.stringify(this.goods)))
					}
					this.goodsData[this.Index].checked = true
					this.goodsData[this.Index].num = this.goods.goods_count
					this.goodsData[this.Index].price = this.goods.goods_price
				}
			},
			handleDel(item,index,i){
				console.log(item,index,i);
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							// 套餐
							this.goodsData[index].checked = false
							this.$forceUpdate()
							this.goodsData[index].num = 0
							this.goodsData[index].price = 0
							let i = this.goodsList.findIndex(item1 => item1.goods_id == item.goods_id)
							this.goodsList.splice(i, 1)
							uni.showToast({
								title: '删除成功',
								duration: 2000
							});
							console.log(this.goodsList, '数组');
						}
					}
				});
				
			},
			handleChangeInput1(item){
				let n = item.detail.value
				if(Number(item.detail.value) < 1){
					uni.$u.toast('商品数量不能小于1');
				}
				if(!Number.isInteger(Number(item.detail.value))){
					uni.$u.toast('商品数量需为整数');
				}
				this.piece = this.selectData.goods_unit_scale ? Math.round((n / Number(this.selectData.goods_unit_scale)) *1000)/1000 : ''
			},
			handleChangeInput2(item){
				let n = item.detail.value
				this.goods.goods_count = this.selectData.goods_unit_scale ? Math.round((n * Number(this.selectData.goods_unit_scale)) *1000)/1000 : ''
			},
			handleClick(item,index) {
				this.selectData = item
				this.piece = item.goods_unit_scale ? Math.round((1 / Number(item.goods_unit_scale)) *1000)/1000 : ''
				this.popupShow = true
				this.Index = index
				// 套餐
				if(item.package_id){
					console.log(item, 'smdx');
					this.goods.goods_name = item.package_name
					this.goods.goods_count = 1
					this.goods.goods_price = item.total_price
					this.goods.package = item
					this.goods.package_id = item.package_id
					this.goods.credit_ratio = item.credit_ratio ? item.credit_ratio : ''
				}else{ // 普通商品
				    this.goods.package_id = ''
					this.goods_unit = item.goods_unit_name
					// this.params.goods_keyword = ''
					this.goods.goods_name = item.goods_name
					this.goods.goods_id = item.goods_id
					this.goods.goods_count = 1
					if(this.type === 'purchase'){
						if(this.tabIndex === 1){
							this.goods.goods_price = item.goods_sale_price
							this.goods.goods_total_price = 1 * Number(item.goods_sale_price)
						}else{
							this.goods.goods_price = item.goods_cost_price
							this.goods.goods_total_price = 1 * Number(item.goods_cost_price)
						}
					}else{
						this.goods.goods_price = item.goods_sale_price
						this.goods.goods_total_price = 1 * Number(item.goods_sale_price)
					}
					this.goods.goods_image = item.goods_image
					this.goods.goods_pd_no = item.goods_pd_no,
					this.goods.goods_brand = item.goods_brand ? item.goods_brand : '',
					this.goods.goods_unit = item.goods_unit ? item.goods_unit : ''
					this.goods.pesticide_cert_info = item.pesticide_cert_info
					this.goods.goods_crop = ''
					this.goods.goods_spec = item.goods_spec ? item.goods_spec : ''
					this.goods.goods_unit_scale = item.goods_unit_scale ? item.goods_unit_scale : ''
					this.goods.goods_unit_name = item.goods_unit_name ? item.goods_unit_name : ''
					this.goods.credit_ratio = item.credit_ratio ? item.credit_ratio : ''
					this.goods.goods_credit = (item.credit_ratio * item.goods_sale_price).toFixed(0)
					
					if(this.goods.pesticide_cert_info.indication_weights && this.goods.pesticide_cert_info.indication_weights.length > 0){
						this.goods.pesticide_cert_info.indication_weights = this.unique(this.goods.pesticide_cert_info.indication_weights, 'crop')
						if(this.goods.pesticide_cert_info.indication_weights.length > 0){
							this.goods.pesticide_cert_info.indication_weights[0].checked = true
						}else{
							this.goods.pesticide_cert_info.indication_weights.forEach(item => {
								item.checked = false
							})
						}
					}
				}
				console.log(this.goods);
			},
			handleClose() {
				this.showPop = false
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			popupClose() {
				this.popupShow = false
			},
			handleChange(e){
				if(this.isChange){
					this.isChange = false
					return
				}
				
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.handleSearch()
				},300)
			},
			handleSearch() {
				this.goodsData = []
				this.params.page = 1
				this.getList()
			},
			getList(item) {
				this.loadStatus = 'loading';
				goodsList(this.params).then(res => {
					if(res.list.length > 0 && this.type === 'sales'){
						let sum = 0
						res.list.forEach((item, index) =>{
							if(item.package_list.length > 0){
								item.package_list.forEach(pack =>{
									setTimeout(() =>{
										sum += 1
										pack.credit_ratio = item.credit_ratio
										res.list.splice(index+sum,0,pack)
										this.$forceUpdate()
									})
								})
							}
						})
					}
					if (item) {
						if (res.list.length > 0) {
							this.goodsData = res.list
						} else {
							uni.$u.toast('暂无该商品信息');
						}
					} else {
						if (this.params.page == 1) {
							this.goodsData = res.list
						} else {
							this.goodsData = [...this.goodsData, ...res.list]
						}
						if (this.goodsData.length === 0) {
							this.loadStatus = 'empty';
						} else if (res.list.length < this.params.size) {
							this.loadStatus = 'nomore';
						} else if (res.count === this.goodsData.length) {
							this.loadStatus = 'nomore';
						} else {
							this.loadStatus = 'loadmore';
						}
					}
					this.goodsData.forEach(item =>{
						if(this.goodsList.length > 0){
							if (this.goodsList.every(item1 => item1.goods_id === item.goods_id)) {
								let index = this.goodsList.findIndex(item2 => item2.goods_id === item.goods_id)
								item.checked = true
								item.num = this.goodsList[index].goods_count
								item.price = this.goodsList[index].goods_price
							}else{
								item.checked = false
								item.num = 0
								item.price = 0
							}
						}else{
							item.checked = false
							item.num = 0
							item.price = 0
						}
					})
					// 回显时，过滤已选择的商品
					setTimeout(()=>{
						if(this.goodsArr.length > 0){
							this.goodsArr.forEach(item =>{
								if(item.package_id){
									let Index = this.goodsData.findIndex(item1 => item1.package_id && item1.package_id === item.package_id)
									if(Index !== -1){
										this.goodsData.splice(Index,1)
									}
								}else{
									let Index = this.goodsData.findIndex(item1 => item1.goods_id === item.goods_id)
									if(Index !== -1){
										this.goodsData.splice(Index,1)
									}
								}
							})
						}
					},100)
				}).catch(err => {
					uni.$u.toast(err.msg);
					this.loadStatus = 'nomore';
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		width: 100%;
		background-color: #f8f8f8;

		/deep/ .u-tabs__wrapper__nav__item {
			width: 50% !important;
			background-color: #fff;
		}
		
		/deep/ .u-tabs__wrapper__nav__item__text{
			// font-size: 26rpx !important;
		}
		
		/deep/ .u-tabs {
			width: 100% !important;
		}

		.test {
			position: fixed;
			left: 0;
			width: 100%;
			z-index: 999;

			.tabs {
				padding: 0rpx 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				width: 100%;
				height: 88rpx;
				font-size: 26rpx;
				box-sizing: border-box;
				border-top: 1rpx solid #f8f8f8;
				border-bottom: 1rpx solid #f8f8f8;
				background-color: #fff;

			}

			.search {
				padding: 10rpx 30rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				height: 88rpx;
				color: #6cd12d;
				background-color: #fff;
				box-sizing: border-box;
				border-bottom: 1rpx solid #f8f8f8;

				.search_item {
					flex: 1;
				}

				.search_qr {
					margin: 0rpx 10rpx;
				}

				.search_calss {
					font-size: 26rpx;
				}
			}
			.tab{
				display: flex;
				justify-content: space-around;
				align-items: center;
				width: 100%;
				height: 88rpx;
				background-color: #fff;
				view{
					width: 250rpx;
					height: 80rpx;
					line-height: 80rpx;
					text-align: center;
					font-size: 26rpx;
				}
				.actives{
					border-bottom: 4rpx solid #6cd12d;
					transition: 0.01s;
				}
			}
		}

		.content {
			padding: 0rpx 30rpx;
			padding-bottom: 100rpx;
			width: 100%;
			background-color: #fff;

			.item {
				padding: 20rpx 0rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;

				.img {
					margin-right: 20rpx;
					image{
						border-radius: 10rpx;
						width: 120rpx;
						height: 120rpx;
					}
				}

				.info {
					font-size: 26rpx;
					flex: 1;
					.info_item{
						width: 100%;
						display: flex;
						justify-content: space-between;
						font-size: 26rpx;
						.view2{
							display: flex;
							align-items: center;
							margin-left: 20rpx;
							flex: 1;
						}
					}
				}
			}
			.check{
				padding: 10rpx;
				margin-bottom: 20rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				background-color: #f8f8f8;
				border-radius: 20rpx;
				box-sizing: border-box;
				.text{
					margin-left: 20rpx;
					font-size: 24rpx;
					flex: 1;
				}
			}
		    .package{
				padding: 20rpx 20rpx 10rpx;
				box-sizing: border-box;
				font-size: 24rpx;
				color: #333;
				// background-color: rgba(255, 245, 235, .4);
				.package_name{
					margin-bottom: 15rpx;
					font-size: 30rpx;
					color: #f00;
					.package_name_text{
						font-size: 24rpx;
						color: #333;
					}
				}
				.package_goods{
					margin-bottom: 15rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					
					.package_goods_img{
						width: 100rpx;
						height: 100rpx;
						image{
							width: 100rpx;
							height: 100rpx;
							border-radius: 10rpx;
						}
					}
					.package_goods_info{
						margin-left: 20rpx;
						flex: 1;
					}
				}
			}
		}

		.pop {
			padding: 20rpx 20rpx 40rpx;
			box-sizing: border-box;
			color: #333;

			.name {
				margin: 0 auto;
				margin-bottom: 20rpx;
				width: 600rpx;
				font-size: 32rpx;
				font-weight: bold;
				text-align: center;
			}

			.cell {
				padding: 25rpx 0rpx;
				display: flex;
				align-items: center;
				justify-content: space-around;
				width: 100%;
				font-size: 26rpx;
				box-sizing: border-box;
				border-bottom: 1rpx solid #f8f8f8;

				.must::before {
					content: '*';
					color: #f00;
					padding-right: 6rpx;
				}

				.must {
					width: 250rpx;
					font-size: 16px;
				}

				.item {
					flex: 1;
					display: flex;
					justify-content: space-around;
					.item_input{
						display: flex;
						align-items: center;
						input{
							margin-right: 15rpx;
						}
					}
				}
			}

			.btn {
				width: 100%;
				display: flex;
				justify-content: space-around;
				align-items: center;

				view {
					margin: 30rpx 0rpx;
					padding: 20rpx 40rpx;
					box-sizing: border-box;
					text-align: center;
					background-color: #6cd12d;
					color: #fff;
					font-size: 26rpx;
					border-radius: 10rpx;
				}
			}
		}
	    
		.btn1{
			padding: 10rpx 30rpx;
			position: fixed;
			right: 40rpx;
			bottom: 80rpx;
			background-color: #6cd12d;
			color: #fff;
			font-size: 26rpx;
			box-sizing: border-box;
			border-radius: 10rpx;
		}
		/deep/.uni-input-input{
			font-size: 26rpx;
		}
	}

	.active {
		color: #6cd12d;
	}
	
</style>