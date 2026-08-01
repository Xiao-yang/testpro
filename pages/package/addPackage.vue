<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="isEdit? '编辑' : '添加'" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="cell">
				<view class="form">
					<view class="item bc-must-form">
						<view class="left">
							仓库:
						</view>
						<view class="right">
							<input v-model="value1" border="none" disabled />
						</view>
					</view>
					<view class="item bc-must-form">
						<view class="left">
							套餐名称:
						</view>
						<view class="right">
							<input v-model="packageData.package_name" border="none" placeholder="请输入套餐名称" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							套餐编码:
						</view>
						<view class="right">
							<input v-model="packageData.package_code" border="none" placeholder="请输入套餐编码" />
						</view>
					</view>
					<view class="item bc-must-form">
						<view class="left">
							商品列表:
						</view>
						<view class="right" @click="handleSelectGoods" style="padding-right: 10rpx;box-sizing: border-box;">
							<view style="width: 100%;"></view>
							<u-icon name="plus-circle" color="#92959b" size="40rpx"></u-icon>
						</view>
					</view>
					<view style="padding: 20rpx 0rpx;box-sizing: border-box;" v-if="packageData.package_goods.length > 0">
						<view class="goods_info" v-for="(item, index) in packageData.package_goods" :key="item.goods_id">
							<view class="lose" v-if="item.expired">
								<view class="text" @click="handleDelGoods(index)">
									商品不可用
									<u-icon style="margin-left: 20rpx; padding-top: 5rpx; box-sizing: border-box;" name="close-circle" color="red" size="40rpx"></u-icon>
								</view>
							</view>
							<view class="img">
								<image v-if="item.goods_image" :src="item.goods_image" style="width: 160rpx;height: 160rpx;" :lazy-load="true" mode="aspectFill"></image>
								<image v-else src="/static/images/status/noimg.png" style="width: 160rpx;height: 160rpx;" :lazy-load="true" mode="aspectFill"></image>
							</view>
							<view class="info">
								<view class="name bc-line-2">
									{{item.goods_name}}
								</view>
								<view class="price">
									<text>数量:</text>
									<u-number-box color="#666" bgColor="#f7f8fa" iconStyle="color: #ccc" type="number" v-model="item.count"></u-number-box>
								</view>
								<view class="price">
									<view>{{item.price_type == 1 ? '原价' : '折扣价'}}:</view>
									<input :disabled="item.price_type == 1 ? true : false" style="flex: 1;margin-left: 20rpx;" @input="handleInput1(index)" type="number" v-model="item.price" />
								</view>
								<view class="price">
									<text>价格类型:</text>
									<u-radio-group v-model="item.price_type" activeColor="#00c250" placement="column" @change="handleChange2($event,item,index)">
									    <u-radio style="margin-bottom: 20rpx;" shape="circle" label="原价" :name="1"></u-radio>
									    <u-radio style="margin-bottom: 20rpx;" shape="circle" label="折扣价" :name="2"></u-radio>
									</u-radio-group>
								</view>
								<view class="price">
									<text>主商品:</text>
									<u-radio-group 
									    :disabled="packageData.package_goods.length == 1 ? true : false" 
										v-model="item.main_goods" 
										activeColor="#00c250" 
										placement="row" 
										@change="handleChange($event,item,index)">
									    <u-radio :disabled="index === 0 && packageData.package_goods[0].main_goods === 1" style="margin-right: 20rpx;" shape="circle" label="是" :name="1"></u-radio>
									    <u-radio :disabled="index === 0 && packageData.package_goods[0].main_goods === 1" shape="circle" label="否" :name="0"></u-radio>
									</u-radio-group>
								</view>
							</view>
							<view class="del" @click="handleDelGoods(index)">
								<u-icon name="close-circle" color="red" size="40rpx"></u-icon>
							</view>
						</view>
					</view>
					<view class="item bc-must-form">
						<view class="left">
							套餐数量:
						</view>
						<view class="right">
							<input v-model="packageData.package_count" border="none" placeholder="套餐数量" />
						</view>
					</view>
					<view class="item bc-must-form">
						<view class="left">
							套餐总价:
						</view>
						<view class="right">
							<input disabled v-model="Price" border="none" placeholder="套餐总价" />
						</view>
					</view>
					<!-- <view class="item">
						<view class="left">
							备注:
						</view>
						<view class="right">
							<textarea confirmType="done" :autoHeight="true" v-model="packageData.note" border="none" placeholder="请输入备注"></textarea>
						</view>
					</view> -->
				</view>
			</view>
			<view class="btn">
				<view v-if="isEdit" class="" style="background-color: #e44d44;" @click="handleDel">
					删除
				</view>
				<view class="" @click="handleAdd" :style="{'width': !isEdit ? '90%' : '40%'}">
					确认{{isEdit? '修改' : '添加'}}
				</view>
			</view>
		</view>
		<bc-popup :show="showScan" mode="bottom" :round="10"  @close="showScan = false">
			<view class="lately_title">选择商品</view>
			<scroll-view class="lately" :scroll-y="true">
			    <view class="item" v-for="item in scanList" :key="item.goods_id" @click="handleScanCommit(item)">
			    	<view class="img">
			    		<image :lazy-load="true" v-if="item.goods_image" :src="item.goods_image" mode="aspectFill"></image>
						<image :lazy-load="true" v-else src="/static/images/status/noimg.png" mode="aspectFill"></image>
			    	</view>
					<view class="info">
						<view class="info_item">
							<view class="view1">商品名称:</view>
							<view class="view2">{{item.goods_name}}</view>
						</view>
						<view class="info_item">
							<view class="view1">价格:</view>
							<view class="view2">{{item.goods_sale_price}}</view>
						</view>
					</view>
			    </view>
			</scroll-view>
		</bc-popup>
	</view>
</template>

<script defer>
	import {goodsPackageDetail,goodsPackageUpdate,goodsPackageCreate,searchGoods} from '@/api/goods.js'
	import {
		warehouseList,
		warehouseSetCurrent
	} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				// 导航栏高度
				navBarHeight: 90,
				packageData: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					warehouse_id: '',
					package_name: "",
					package_code: "",
					package_goods: [],
					package_count: "",
					package_price: "",
					note: "",
					status: 1
				},
				isEdit: false,
				value1: '',
				package_id: '',
				showScan: false,
				scanList: [],
				
			};
		},
		onLoad(options) {
			uni.showLoading({
				title: '加载中'
			});
			this.packageData.warehouse_id = options.ckId
			this.value1 = options.ckName
			if(options.id){
				this.isEdit = true
				this.package_id = options.id
				this.getDetail(this.package_id)
			}else{
				uni.hideLoading()
			}
		},
		onShow() {
			if (uni.getStorageSync('packageGoods')) {
				uni.showLoading({
					title: '加载中'
				});
				let arr = uni.getStorageSync('packageGoods')
				let newArr = []
				arr.forEach(item => {
					if (this.packageData.package_goods.every(item1 => item1.goods_id !== item
							.goods_id)) {
						newArr.push(item)
					}
				})
				if(this.packageData.package_goods.length <= 0){
					newArr[0].main_goods = 1
				}
				this.packageData.package_goods = [...new Set([...this.packageData.package_goods, ...newArr])]
				this.$nextTick(() => {
					uni.hideLoading();
				})
				uni.removeStorageSync('packageGoods')
			}
			uni.$on('scancodedate', (data) => {
				uni.showLoading({
					title: '加载中'
				});
				if (data.code) {
					this.getGoodsData(data.code)
				} else {
					uni.hideLoading();
					uni.$u.toast('扫码失败,请重新扫描');
				}
			})
			// this.getGoodsData('6901236341292')
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
		},
		onUnload() {
			uni.$off('scancodedate')
		},
		onReady() {
			uni.hideLoading()
		},
		computed:{
			Price() {
				let price = 0
				this.packageData.package_goods.forEach(item => {
					price += Number(item.price) * Number(item.count)
					// price += item.expired ? 0 : Number(item.price) * Number(item.count)
				})
				return parseFloat(Number(price.toFixed(2)))
			},
		},
		watch: {
		　　'packageData.package_goods'(newValue, oldValue) {
			    if(newValue.length === 1){
					this.packageData.package_goods[0].main_goods = 1
				}
		　　}
		},
		methods: {
			handleChange(e,item,index){
				if(e === 1){
					this.packageData.package_goods.forEach(item => item.main_goods = 0)
					this.packageData.package_goods[index].main_goods = 1
				}else{
					this.packageData.package_goods.forEach(item => item.main_goods = 0)
					this.packageData.package_goods[0].main_goods = 1
				}
			},
			handleChange2(e,item,index){
				this.packageData.package_goods[index].price = item.original_price
			},
			handleInput1(index) {
				if(Number(this.packageData.package_goods[index].price) < 0){
					uni.$u.toast('商品价格需大于零');
				}
			},
			handleSelectGoods(){
				let arr = []
				if(this.packageData.package_goods.length > 0){
					this.packageData.package_goods.forEach(item => arr.push(item.goods_id))
					uni.navigateTo({
						url: `/pages/package/selectGoods?ckId=${this.packageData.warehouse_id}&goodId=` + encodeURIComponent(JSON.stringify(arr))
					})
				}else{
					uni.navigateTo({
						url: "/pages/package/selectGoods?ckId=" + this.packageData.warehouse_id
					})
				}
			},
			handleAdd(){
				if (this.packageData.package_name.trim() == '') {
					uni.$u.toast('请输入套餐名称');
					return
				}
				if (this.packageData.package_goods.length <= 0) {
					uni.$u.toast('请选择商品');
					return
				}
				if(this.isEdit){
					this.packageData.package_price = this.Price
					goodsPackageUpdate(this.packageData).then(res => {
						uni.$u.toast('编辑成功');
						setTimeout(()=>{
							var pages = getCurrentPages();
							var prevPage = pages[pages.length - 2]; //上一个页面
							prevPage.$vm.sendSuccess(); // sendValue是A页面自定义的方法
							uni.navigateBack()
						},200)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}else{
					this.packageData.package_price = this.Price
					goodsPackageCreate(this.packageData).then(res => {
						uni.$u.toast('新增成功');
						setTimeout(()=>{
							var pages = getCurrentPages();
							var prevPage = pages[pages.length - 2]; //上一个页面
							prevPage.$vm.sendSuccess(); // sendValue是A页面自定义的方法
							uni.navigateBack()
						},200)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
			},
			handleDelGoods(index) {
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							if(this.packageData.package_goods[index].main_goods === 1){
								this.packageData.package_goods.splice(index, 1)
								this.packageData.package_goods[0].main_goods = 1
							}else{
								this.packageData.package_goods.splice(index, 1)
							}
							uni.showToast({
								title: '删除成功',
								duration: 2000
							});
						}
					}
				});
			},
			handleDel(){
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							this.packageData.status = -1
							goodsPackageUpdate(this.packageData).then(res => {
								uni.$u.toast('删除成功');
								setTimeout(()=>{
									var pages = getCurrentPages();
									var prevPage = pages[pages.length - 2]; //上一个页面
									prevPage.$vm.sendSuccess(); // sendValue是A页面自定义的方法
									uni.navigateBack()
								},200)
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			getDetail(id){
				goodsPackageDetail({package_id: id}).then(res =>{
					this.packageData.package_name = res.package_name
					this.packageData.package_code = res.package_code
					this.packageData.package_count = res.package_count
					this.packageData.package_price = res.total_price
					this.packageData.status = res.status
					this.packageData.note = res.note
					this.packageData.package_id = res.package_id
					
					res.package_goods_list.forEach(item =>{
						let obj = {
							goods_name: item.goods_name,
							goods_id: item.goods_id,
							goods_image: item.goods_image,
							count: item.count,
							price: item.goods_right_price,
							price_type: item.price_type,
							main_goods: item.main_goods ? (item.main_goods = 1) : (item.main_goods = 0),
							note: item.note,
							original_price: item.goods_sale_price,
							expired: item.expired
						}
						this.packageData.package_goods.push(obj)
					})
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getGoodsData(code) {
				searchGoods({
					goods_keyword: code,
					warehouse_id: this.packageData.warehouse_id
				}).then(res1 => {
					uni.hideLoading();
					let obj = {}
					// 1.判断接口是否有数据
					if (res1.list.length > 0) {
						if(res1.list.length > 1){
							this.showScan = true
							this.scanList = res1.list
						}else{
							// 2.判断goods_list是否已存在商品
							if (this.packageData.package_goods.length > 0) {
								// 3.循环判断goods_list里的商品是否与接口返回的商品有重复的,去重
								let isHave = this.packageData.package_goods.find(item => item.goods_id === res1.list[0].goods_id)
								if(isHave){
									let Index1 = this.packageData.package_goods.findIndex(item =>item.goods_id === isHave.goods_id)
									this.packageData.package_goods[Index1].count = this.packageData.package_goods[Index1].count + 1
								}else{
									let obj = {
										goods_name: res1.list[0].goods_name,
										goods_id: res1.list[0].goods_id,
										goods_image: res1.list[0].goods_image,
										count: 1,
										price: res1.list[0].goods_sale_price,
										price_type: 1,
										main_goods: 0,
										note: '',
										original_price: res1.list[0].goods_sale_price,
										expired: false
									}
									this.packageData.package_goods.push(obj)
								}
								// 数组去重
								if(this.packageData.package_goods.length > 1){
									const map = new Map();
									this.packageData.package_goods = this.packageData.package_goods.filter(item => !map.has(item.goods_id) && map.set(item.goods_id, 1));
								}
							} else {
								let obj = {
									goods_name: res1.list[0].goods_name,
									goods_id: res1.list[0].goods_id,
									goods_image: res1.list[0].goods_image,
									count: 1,
									price: res1.list[0].goods_sale_price,
									price_type: 1,
									main_goods: 1,
									note: '',
									original_price: res1.list[0].goods_sale_price,
									expired: false
								}
								this.packageData.package_goods.push(obj)
							}
						}
					} else {
						uni.$u.toast('暂无该商品信息');
					}
				}).catch(err1 => {
					this.$nextTick(() => {
						uni.hideLoading();
					})
					uni.$u.toast(err1.msg);
				})
			},
			handleScanCommit(goodsData){
				if(this.packageData.package_goods.length > 0){
					let isHave = this.packageData.package_goods.find(item => item.goods_id === goodsData.goods_id)
					if(isHave){
						let Index1 = this.packageData.package_goods.findIndex(item =>item.goods_id === isHave.goods_id)
						this.packageData.package_goods[Index1].count = this.packageData.package_goods[Index1].count + 1
					}else{
						let obj = {
							goods_name: goodsData.goods_name,
							goods_id: goodsData.goods_id,
							goods_image: goodsData.goods_image,
							count: 1,
							price: goodsData.goods_sale_price,
							price_type: 1,
							main_goods: 0,
							note: '',
							original_price: goodsData.goods_sale_price,
							expired: false
						}
						this.packageData.package_goods.push(obj)
					}
				}else{
					let obj = {
						goods_name: goodsData.goods_name,
						goods_id: goodsData.goods_id,
						goods_image: goodsData.goods_image,
						count: 1,
						price: goodsData.goods_sale_price,
						price_type: 1,
						main_goods: 1,
						note: '',
						original_price: goodsData.goods_sale_price,
						expired: false
					}
					this.packageData.package_goods.push(obj)
				}
				this.showScan = false
			},
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100%;
		background-color: #f8f8f8;

		.content {
			.cell {
				padding: 0rpx 20rpx 200rpx 40rpx;
				background-color: #fff;
				box-sizing: border-box;

				/deep/ .u-textarea {
					padding: 0 !important;
				}
			}

			.btn {
				position: fixed;
				left: 0;
				bottom: 0;
				width: 100%;
				height: 120rpx;
				background-color: #fff;
				display: flex;
				border-top: 1rpx solid #f8f8f8;
				
				view{
					margin: 0 auto;
					margin-top: 20rpx;
					width: 40%;
					height: 80rpx;
					line-height: 80rpx;
					text-align: center;
					background-color: #6cd12d;
					color: #fff;
					font-size: 26rpx;
				}
			}
			.form{
				width: 100%;
				.item{
					padding: 20rpx 0rpx;
					display: flex;
					align-items: center;
					width: 100%;
					font-size: 25rpx;
					border-bottom: 1rpx solid #eaebec;
					.left{
						width: 180rpx;
						.text{
							width: 100%;
							text-align: left;
							font-size: 20rpx;
							color: #666;
						}
					}
					.right{
						flex: 1;
						display: flex;
						input{
							flex: 1;
						}
						textarea{
							width: 100%;
							font-size: 24rpx;
						}
						.right_btn{
							position: relative;
							padding: 5rpx 10rpx;
							box-sizing: border-box;
							font-size: 24rpx;
							background-color: #6cd12d;
							color: #fff;
							.upload{
								opacity: 0;
								position: absolute;
								left: 50%;
								top: 50%;
								transform: translate(-50%,-50%)
							}
						}
					}
				}
			    .goods_info {
					position: relative;
			    	padding: 10rpx;
			    	margin-bottom: 10rpx;
			    	display: flex;
			    	justify-content: space-between;
			    	align-items: center;
			    	width: 100%;
			    	border-bottom: 1rpx solid #f8f8f8;
			    	box-sizing: border-box;
			    
			    	.img {
			    		margin-right: 20rpx;
			    
			    		image {
			    			width: 160rpx;
			    			height: 160rpx;
			    			border-radius: 10rpx;
			    		}
			    	}
			    
			    	.info {
			    		display: flex;
			    		flex-direction: column;
			    		justify-content: space-between;
			    		flex: 1;
			    		// height: 180rpx;
			    		font-size: 26rpx;
			    
			    		.price {
			    			display: flex;
			    			align-items: center;
			    			margin-bottom: 10rpx;
			    
			    			input {
			    				padding: 5rpx 10rpx;
			    				border: 1rpx solid #ccc;
			    				height: 45rpx;
			    				box-sizing: border-box;
			    				font-size: 24rpx;
			    				color: #666;
			    				border-radius: 6rpx;
			    			}
			    
			    			text {
			    				margin-right: 20rpx;
			    			}
			    			.check{
			    				display: flex;
			    				flex-wrap: wrap;
			    				.check_item{
			    					display: flex;
			    					align-items: center;
			    					width: 50%;
			    					.check_value{
			    						width: 100%;
			    						textarea{
			    							width: 300rpx;
			    							font-size: 24rpx;
			    						}
			    					}
			    				}
			    			}
			    		}
			    	}
			    
			    	.del {
			    		display: flex;
			    		justify-content: center;
			    		width: 80rpx;
			    	}
					
					.lose{
						display: flex;
					    align-items: center;
						justify-content: center;
						position: absolute;
						top: 0;
						left: 0;
						width: 100%;
						height: 100%;
						background: rgba(0,0,0,.2);
						color: red;
						font-size: 26rpx;
						z-index: 9;
						border-radius: 20rpx;
						.text{
							padding: 20rpx 40rpx;
							box-sizing: border-box;
							background-color: #fff;
							border-radius: 20rpx;
							display: flex;
							align-items: center;
							justify-content: center;
						}
					}
			    }
			}
		}
		.change_box{
 			padding: 20rpx 200rpx 40rpx;
 			box-sizing: border-box;
 			width: 100%;
 			.change_item{
 				position: relative;
 				width: 100%;
 				height: 90rpx;
 				margin-bottom: 20rpx;
 				line-height: 90rpx;
 				text-align: center;
 				font-size: 26rpx;
 				border-bottom: 1rpx solid #f8f8f8;
 				.upload{
 					position: absolute;
 					left: 50%;
 					top: 50%;
 					transform: translate(-50%,-50%);
 					opacity: 0;
 				}
 			}
 		}
	    .lately_title{
	    	padding: 20rpx 0rpx;
	    	box-sizing: border-box;
	    	width: 100%;
	    	text-align: center;
	    	font-size: 25rpx;
	    	font-weight: bold;
	    	background-color: #fff;
	    	border-radius: 40rpx 40rpx 0rpx 0rpx;
	    }
	    .lately{
	    	display: flex;
	    	flex-direction: column;
	    	align-items: center;
	    	justify-content: center;
	    	padding: 10rpx 30rpx 20rpx;
	    	box-sizing: border-box;
	    	width: 100%;
	    	height: 750rpx;
	    	overflow-y: scroll;
	    	.item{
	    		margin-bottom: 20rpx;
	    		padding-bottom: 10rpx;
	    		box-sizing: border-box;
	    		display: flex;
	    		align-items: center;
	    		justify-content: space-between;
	    		border-bottom: 1rpx solid #d6d6d6;
	    		.img{
	    			margin-right: 20rpx;
	    			image{
	    				width: 120rpx;
	    				height: 120rpx;
	    				border-radius: 10rpx;
	    			}
	    		}
	    		.info{
	    			flex: 1;
	    			font-size: 26rpx;
	    			.info_item{
	    				width: 100%;
	    				display: flex;
	    				justify-content: space-between;
	    				font-size: 26rpx;
	    				.view2{
	    					margin-left: 20rpx;
	    					flex: 1;
	    				}
	    			}
	    		}
	    	}
	    }
	}
	/deep/ .u-form-item__body__left__content__label{
		font-size: 25rpx;
	}
	/deep/ .uni-input-input{
		font-size: 24rpx;
	}
	/deep/ .input-placeholder{
		font-size: 24rpx;
	}
</style>