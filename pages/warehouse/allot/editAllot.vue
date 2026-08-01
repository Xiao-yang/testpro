<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" @click="isShow = false">
		<bc-title :title="allotId ? '编辑进货调拨商品' : '新增进货调拨商品'" :showBack="true"></bc-title>
		<view class="content">
			<view class="title bc-musts">
				从&emsp;仓&emsp;库
			</view>
			<view class="input" @click="showpicker = true, pickerType = 1">
				<input disabled placeholder="请选择接受调拨仓库" border="bottom"
					style="background-color: #fff;pointer-events: none;" v-model="params.outbound_warehouse_name" />
			</view>
			<view class="title bc-musts">
				调拨到仓库
			</view>
			<view class="input" @click="showpicker1 = true, pickerType = 2">
				<input disabled placeholder="请选择申请调拨仓库" border="bottom"
					style="background-color: #fff;pointer-events: none;" v-model="params.entry_warehouse_name" />
			</view>

			<view class="title bc-musts">
				选择商品
			</view>
			<view class="product">
				<view class="add" @click="handleShow">
					<view class="">
						<u-icon name="plus" color="#666" size="28"></u-icon>
					</view>
				</view>
				<view class="list" v-if="goodsList.length > 0">
					<view class="item" v-for="(item, index) in goodsList" :key="item.goods.goods_id">
						<view class="img">
							<image v-if="item.goods.goods_image" :src="handleImgUrl(item.goods.goods_image)" mode=""></image>
							<image v-else src="/static/images/status/noimg.png" mode=""></image>
						</view>
						<view class="info">
							<view class="top">
								<view class="text">
									<view class="name bc-line-2">
										{{item.goods.goods_name}}
									</view>
									<view class="name" style="color: #666;margin: 5rpx 0rpx;">
										{{item.goods.goods_unit ? (item.goods.goods_unit + (item.goods.goods_unit_name && item.goods.goods_unit_name.length > 2 ? item.goods.goods_unit_name.slice(0,item.goods.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods.goods_unit_scale + item.goods.goods_spec)) : ''}}
									</view>
									<view class="name">
										<u-number-box inputWidth="120rpx" integer v-model="item.goods_count"></u-number-box>
									</view>
								</view>
							</view>
							<view class="btns">
								<view style="background-color: #f56c6c;color: #fff;border: 1rpx solid #f56c6c;"
									@click="handleDel(index)">
									移除
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="btn">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>

		<bc-picker :defaultIndex="defaultIndex" keyName="warehouse_name" @cancel="showpicker = false"
			@confirm="handleConfirm" :show="showpicker" :columns="warehouseData" :closeOnClickOverlay="true"
			@close="showpicker = false"></bc-picker>
			
		<bc-picker :defaultIndex="defaultIndex1" keyName="warehouse_name" @cancel="showpicker1 = false"
			@confirm="handleConfirm1" :show="showpicker1" :columns="warehouseData1" :closeOnClickOverlay="true"
			@close="showpicker1 = false"></bc-picker>

		<view class="pop" v-show="showProduct" @click="showProduct = false">
			<view class="pop_content" @click.stop>
				<view class="pop_search">
					<u-search shape="square" placeholder="请输入商品名称/条码" v-model="goodsParams.goods_keyword" height="60rpx"
						:clearabled="true" @search="handleSearch" @custom="handleSearch"></u-search>
				</view>
				<view class="pop_goods">
					<scroll-view scroll-y="true" :style="{ 'height': `calc(70vh - 90rpx)`}"
						@scrolltolower="handleLoad">
						<view :class="['item', item.isCheck ? 'active' : '']" v-for="item in goodsData"
							:key="item.goods.goods_id" @click="handleSelect(item)">
							<view class="img">
								<image v-if="item.goods.goods_image" :src="handleImgUrl(item.goods.goods_image)" mode=""></image>
								<image v-else src="/static/images/status/noimg.png" mode=""></image>
							</view>
							<view class="info">
								<view class="bc-line-2">
									{{item.goods.goods_brand}} - {{item.goods.goods_name}}
								</view>
								<view class="">
									{{item.goods.goods_unit ? (item.goods.goods_unit + (item.goods.goods_unit_name && item.goods.goods_unit_name.length > 2 ? item.goods.goods_unit_name.slice(0,item.goods.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods.goods_unit_scale + item.goods.goods_spec)) : ''}}
								</view>
							</view>
						</view>
						<bc-loadmore :status="loadStatus"></bc-loadmore>
					</scroll-view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		warehouseList,
		merchantWarehouseByManager,
		merchantWarehouseAllocationCreate,
		merchantWarehouseAllocationUpdate,
		merchantWarehouseAllocationDetail,
		merchantWarehouseGoodsList
	} from '@/api/warehouse.js'

	export default {
		data() {
			return {
				defaultIndex: [0],
				defaultIndex1: [0],
				showpicker: false,
				showpicker1: false,
				pickerType: 1,
				showProduct: false,
				params: {
					goods_list: [],
					entry_warehouse_id: '',
					outbound_warehouse_id: '',
					entry_warehouse_name: '',
					outbound_warehouse_name: '',
				},
				goodsList: [],
				warehouseData: [],
				warehouseData1: [],
				goodsParams: {
					warehouse_id: "",
					desc: "123",
					order_by: "",
					goods_keyword: "",
					page: 1,
					size: 20
				},
				loadStatus: 'loading',
				goodsData: [],
				allotId: ''
			}
		},
		onLoad(options) {
			if(options.id){ // 编辑
				this.allotId = options.id
				this.getDetail()
			}
			this.getWarehouseList()
			this.getWarehouseList1()
		},
		methods: {
			handleSelect(e) {
				if (this.goodsList.length > 0) {
					let index = this.goodsList.findIndex(item => item.goods.goods_id === e.goods.goods_id)
					if (index !== -1) {
						uni.$u.toast('该商品已选择');
					} else {
						this.goodsList.push(e)
					}
				} else {
					this.goodsList.push(e)
				}
				if (this.goodsList.length > 0) {
					let goodsIdArr = new Set(this.goodsList.map(item => item.goods.goods_id));
					this.goodsData.forEach(item => {
						item.isCheck = goodsIdArr.has(item.goods.goods_id);
					});
				} else {
					this.goodsData.forEach(item => {
						item.isCheck = false
					});
				}
			},
			handleDel(index) {
				this.goodsList.splice(index, 1);
			},
			handleCommit() {
				if (this.params.entry_warehouse_id == '') {
					uni.$u.toast('请选择申请调拨仓库');
					return
				}
				if (this.params.outbound_warehouse_id == '') {
					uni.$u.toast('请选择接受调拨仓库');
					return
				}
				if (this.params.outbound_warehouse_id == this.params.entry_warehouse_id) {
					uni.$u.toast('申请调拨仓库与接受调拨仓库不能相同');
					return
				}
				if (this.goodsList.length <= 0) {
					uni.$u.toast('请选择商品');
					return
				}
				
				this.params.goods_list = this.goodsList.map(item => {
					return {
						goods_id: item.goods.goods_id,
						goods_count: item.goods_count ? item.goods_count : 1,
					}
				})
				
				if(this.allotId){
					this.params.allocation_id = this.allotId
					this.params.status = 1
					merchantWarehouseAllocationUpdate(this.params).then(res => {
						uni.$u.toast('修改成功');
						setTimeout(() => {
							var pages = getCurrentPages();
							var prevPage = pages[pages.length - 2]; //上一个页面
							prevPage.$vm.editAllot(); // sendValue是A页面自定义的方法
							uni.navigateBack()
						}, 500)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}else{
					merchantWarehouseAllocationCreate(this.params).then(res => {
						uni.$u.toast('新增成功');
						setTimeout(() => {
							var pages = getCurrentPages();
							var prevPage = pages[pages.length - 2]; //上一个页面
							prevPage.$vm.editAllot(); // sendValue是A页面自定义的方法
							uni.navigateBack()
						}, 500)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
			},
			handleConfirm(e, index) {
				this.defaultIndex = [index]
				if(this.params.outbound_warehouse_id === e.warehouse_id) return
				this.goodsList = []
				this.params.outbound_warehouse_id =  e.warehouse_id
				this.params.outbound_warehouse_name = e.warehouse_name
				
				this.goodsParams.warehouse_id = this.params.outbound_warehouse_id
				this.goodsParams.page == 1
				this.goodsData = []
				this.getGoodsList()
			},
			handleConfirm1(e, index) {
				this.defaultIndex1 = [index]
				this.params.entry_warehouse_id =  e.warehouse_id
				this.params.entry_warehouse_name = e.warehouse_name
			},
			handleSearch() {
				this.goodsParams.page == 1
				this.goodsData = []
				this.getGoodsList()
			},
			handleShow() {
				this.showProduct = true
				if (this.goodsList.length > 0) {
					let goodsIdArr = new Set(this.goodsList.map(item => item.goods.goods_id));
					this.goodsData.forEach(item => {
						item.isCheck = goodsIdArr.has(item.goods.goods_id);
					});
				} else {
					this.goodsData.forEach(item => {
						item.isCheck = false
					});
				}
			},
			getGoodsList() {
				this.loadStatus = 'loading';
				merchantWarehouseGoodsList(this.goodsParams).then(res => {
					if (this.goodsParams.page == 1) {
						this.goodsData = res.list
					} else {
						this.goodsData = [...this.goodsData, ...res.list]
					}
					if (this.goodsData.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.goodsParams.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.goodsData.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}

					if (this.goodsList.length > 0) {
						let goodsIdArr = new Set(this.goodsList.map(item => item.goods.goods_id));
						this.goodsData.forEach(item => {
							item.isCheck = goodsIdArr.has(item.goods.goods_id);
						});
					} else {
						this.goodsData.forEach(item => {
							item.isCheck = false
						});
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleLoad() {
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				this.goodsParams.page += 1
				setTimeout(() => {
					this.getGoodsList()
				}, 100);
			},
			getWarehouseList(code) {
				merchantWarehouseByManager().then(res => {
					this.warehouseData1 = res
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getWarehouseList1() {
				warehouseList().then(res => {
					this.warehouseData = res.list
					if(!this.allotId){ // 新增时调用
						this.params.outbound_warehouse_id = this.warehouseData[0].warehouse_id
						this.params.outbound_warehouse_name = this.warehouseData[0].warehouse_name
						
						this.goodsParams.warehouse_id = this.params.outbound_warehouse_id
						this.getGoodsList()
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getDetail(){
				merchantWarehouseAllocationDetail({allocation_id: this.allotId}).then(res => {
					this.params.entry_warehouse_id = res.entry_warehouse
					this.params.entry_warehouse_name = res.entry_warehouse_name
					this.params.outbound_warehouse_id =  res.outbound_warehouse
					this.params.outbound_warehouse_name = res.outbound_warehouse_name
					
					this.goodsList = res.goods_list.map(item => {
						return {
							goods: item.goods_snap,
							goods_count: item.goods_count
						}
					})
					
					this.goodsParams.warehouse_id = this.params.outbound_warehouse_id
					this.getGoodsList()
				}).catch(err => {
					uni.$u.toast(err.msg);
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
		.content {
			min-height: calc(100vh - 250rpx);
			padding: 20rpx 30rpx 120rpx 30rpx;
			color: #333;
			font-size: 26rpx;
			box-sizing: border-box;

			.title {
				padding: 10rpx 0rpx;
				font-size: 26rpx;
				box-sizing: border-box;
			}

			.input {
				display: flex;
				align-items: center;
				padding: 10rpx 0rpx 20rpx 0rpx;
				box-sizing: border-box;

				input {
					flex: 1;
					height: 75rpx;
					padding: 0rpx 20rpx;
					box-sizing: border-box;
					font-size: 24rpx;
					border-bottom: 1rpx solid #b7b7b7;
				}
			}

			.product {
				border-radius: 10rpx;

				.add {
					padding: 15rpx;
					background-color: #fff;
					border-radius: 10rpx;

					view {
						display: flex;
						align-items: center;
						justify-content: center;
						width: 100%;
						height: 100rpx;
						border: 1rpx dashed #999;
						border-radius: 10rpx;
					}
				}

				.list {
					margin-top: 20rpx;
					width: 100%;
					height: calc(100vh - 480rpx);
					overflow-y: scroll;

					.item {
						margin-bottom: 20rpx;
						padding: 10rpx 20rpx;
						display: flex;
						justify-content: space-between;
						background-color: #fff;
						border-radius: 10rpx;

						.img {
							margin-right: 20rpx;

							image {
								width: 100rpx;
								height: 100rpx;
							}
						}

						.info {
							flex: 1;

							.top {
								display: flex;
								align-items: center;
								justify-content: space-between;
								// height: 80rpx;

								.text {
									flex: 1;

									.name {
										color: #333;
										font-size: 26rpx;
									}
								}
							}

							.btns {
								margin-top: 10rpx;
								display: flex;
								align-items: center;
								justify-content: flex-end;

								view {
									margin-left: 20rpx;
									padding: 6rpx 20rpx;
									font-size: 22rpx;
									color: #484848;
									border-radius: 5rpx;
									border: 1px solid #bbbbbb;
								}
							}
						}
					}
				}
			}
		}

		.btn {
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 110rpx;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;

			view {
				margin: 0 auto;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 15rpx;
				width: 90%;
				height: 80rpx;
				background-color: #6cd12d;
				color: #fff;
				font-size: 26rpx;
			}
		}

		.pop {
			position: fixed;
			left: 0;
			top: 0;
			width: 100vw;
			height: 100vh;
			background-color: rgba(0, 0, 0, .4);
			z-index: 999;

			.pop_content {
				padding: 20rpx;
				position: absolute;
				left: 0;
				bottom: 0;
				width: 100%;
				height: 70vh;
				background-color: #fff;
				font-size: 25rpx;

				.pop_search {
					margin-bottom: 10rpx;
					display: flex;
					align-items: center;
					height: 70rpx;
				}

				.pop_goods {
					padding: 0rpx 10rpx;

					.item {
						margin-bottom: 10rpx;
						padding: 10rpx;
						display: flex;
						align-items: center;
						border-bottom: 1rpx solid #f8f8f8;

						.img {
							margin-right: 20rpx;

							image {
								width: 120rpx;
								height: 120rpx;
							}
						}

						.info {
							flex: 1;
						}
					}

					.active {
						background-color: #dafbf2;
						border: 1rpx solid $theme-color;
					}
				}
			}
		}
	}
</style>