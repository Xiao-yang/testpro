<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="关联规格" rightBtn="添加规格" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="content" v-if="specList.length > 0">
			<view class="item" v-for="(item, index) in specList" :key="index">
				<view class="img">
					<image src="/static/images/icon/ic_e_bank.png" mode=""></image>
					<text>{{item.spec_name}}</text>
				</view>
				<view class="btn" v-if="index === 0">
					<view style="border: 1rpx solid #ff5301;color: #fff;background-color: #ff5301;">主规格</view>
				</view>
				<view class="btn" v-else>
					<view @click="handleEdit(item)">
						编辑
					</view>
					<view style="border: 1rpx solid #b9b9b9;color: #666;" @click="handleDel(item)">
						删除
					</view>
				</view>
			</view>
		</view>
		<view class="nospec" v-else>
			<image src="/static/images/status/list-null.png" mode=""></image>
			<text>暂无已关联商品规格</text>
		</view>
		<bc-popup :show="specShow" mode="center">
			<view class="spec_pop">
				<view class="title">
					{{type === 'add' ? '新增规格' : '修改规格'}}
				</view>
				<view class="box">
					<view class="cell">
						<view class="text bc-musts">
							主规格名称:
						</view>
						<view class="input">
							<input type="text" placeholder="请输入主规格名称" v-model="specData.main_spec_name" />
						</view>
					</view>
					<view class="cell">
						<view class="text bc-musts">
							规格名称:
						</view>
						<view class="input">
							<input type="text" placeholder="请输入规格名称" v-model="specData.spec_name" />
						</view>
					</view>
					<view class="cell">
						<view class="text">
							优先级:
						</view>
						<view class="input">
							<input type="number" v-model="specData.priority" />
						</view>
					</view>
					<view class="cell">
						<view class="text bc-musts">
							关联商品:
						</view>
						<view class="input">
							<view class="input_goods" v-if="selectGoods.goods_id">
								<view class="img">
									<image v-if="selectGoods.goods_image" :src="selectGoods.goods_image" mode="aspectFill"></image>
									<image v-else src="/static/images/status/noimg.png" mode="aspectFill"></image>
								</view>
								<view class="info">
									<view class="info_cell">
										<view class="info_cell_title">
											商品名称：
										</view>
										<view class="info_cell_text">
											{{selectGoods.goods_name}}
										</view>
									</view>
									<view class="info_cell" v-if="type === 'add'">
										<view class="info_cell_title">
											商品单位：
										</view>
										<view class="info_cell_text">
											{{selectGoods.goods_unit + selectGoods.goods_unit_name}}
										</view>
									</view>
									<view class="info_cell" v-if="type === 'add'">
										<view class="info_cell_title">
											商品规格：
										</view>
										<view class="info_cell_text">
											{{selectGoods.goods_spec}}
										</view>
									</view>
									<view class="info_cell" v-if="type === 'add'">
										<view class="info_cell_title">
											商品价格：
										</view>
										<view class="info_cell_text">
											{{selectGoods.goods_sale_price}}元
										</view>
									</view>
								</view>
							</view>
							<view class="input_btn" @click="handleSelect">
								{{selectGoods.goods_id ? '切换商品' : '选择商品'}}
							</view>
						</view>
					</view>
				</view>
				<view class="btn">
					<view class="" @click="handleClose">
						取消
					</view>
					<view style="background-color: #1f979e;color: #fff;border: 1rpx solid #1f979e;" @click="handleCommit">
						确认
					</view>
				</view>
			</view>
		</bc-popup>
		<bc-popup :show="listShow" mode="bottom" @close="listClose">
			<view class="list_pop">
				<view class="top">
					<u-search placeholder="请输入商品名称" v-model="keyword" height="60rpx" :clearabled="true" @search="handleSearch" @custom="handleSearch"></u-search>
				</view>
				<view class="wName">
					<text>当前仓库：</text>
					<text class="bc-line-1">{{wName}}</text>
					<view @click="showpicker = true">切换</view>
				</view>
				<scroll-view class="list" scroll-y="true" @scrolltolower="handleLower">
					<view class="item" v-for="item in goodsData" :key="item.goods_id" @click="handleSelectGoods(item)">
						<view class="img">
						    <image v-if="item.goods_image" :src="item.goods_image" mode="aspectFill"></image>
						    <image v-else src="/static/images/status/noimg.png" mode="aspectFill"></image>
						</view>
						<view class="info">
							<view class="cell">
								<view class="title">
									商品名称：
								</view>
								<view class="text">
									{{item.goods_name}}
								</view>
							</view>
							<view class="cell">
								<view class="title">
									商品单位：
								</view>
								<view class="text">
									{{item.goods_unit + item.goods_unit_name}}
								</view>
							</view>
							<view class="cell">
								<view class="title">
									商品规格：
								</view>
								<view class="text">
									{{item.goods_spec}}
								</view>
							</view>
							<view class="cell">
								<view class="title">
									商品价格：
								</view>
								<view class="text">
									{{item.goods_sale_price}}元
								</view>
							</view>
						</view>
					</view>
					<bc-loadmore :status="loadStatus"></bc-loadmore>
				</scroll-view>
			</view>
		</bc-popup>
		<u-picker keyName="warehouse_name" @cancel="showpicker = false" @confirm="handleConfirm1" :show="showpicker"
			:columns="[warehouseData]" :closeOnClickOverlay="true" @close="showpicker = false"></u-picker>
	</view>
</template>

<script defer>
	import {
		goodsSpecCreate,
		goodsSpecUpdate,
		goodsSpecDetail,
		goodsSpecDelete,
		goodsSpecList,
		goodsList
	} from '@/api/goods.js'
	import {
		mallGoodsSpec
	} from '@/api/mall.js'
	import {
		warehouseList
	} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				goodsId: '',
				wName: '',
				specList: [],
				specShow: false,
				listShow: false,
				showpicker: false,
				specData: {
					main_goods_id: "",
					spec_name: "",
					main_spec_name: "",
					spec_goods_id: '',
					priority: 1
				},
				params: {
					goods_keyword: "",
					desc: "123",
					order_by: "id",
					page: 1,
					size: 15,
					warehouse_id: ''
				},
				goodsData: [],
				keyword: '',
				isCall: true,
				selectGoods: {},
				type: 'add',
				specId: '',
				warehouseData: [],
			};
		},
		onLoad(options) {
			this.goodsId = options.id
			this.wName = options.wName
			this.params.warehouse_id = options.wId
			this.specData.main_goods_id = options.id
			this.getSpecList()
		},
		methods: {
			handleCommit(){
				if (this.specData.main_spec_name.trim() == '') {
					uni.$u.toast('请输入主规格名称');
					return
				}
				if (this.specData.spec_name.trim() == '') {
					uni.$u.toast('请输入规格名称');
					return
				}
				if (!this.selectGoods.goods_id) {
					uni.$u.toast('请选择关联商品');
					return
				}
				this.specData.spec_goods_id = this.selectGoods.goods_id
				if(this.type === 'add'){ // 添加
					goodsSpecCreate(this.specData).then(res => {
						uni.$u.toast('新增成功');
						this.handleClose()
						this.getSpecList()
						
						// 通知详情页刷新
						this.updateEmit()
				    }).catch(err =>{
				    	uni.$u.toast(err.msg);
				    })
				}else{ // 编辑
					goodsSpecUpdate({
					    spec_id: this.specId,
						main_spec_name: this.specData.main_spec_name,
						goods_id: this.specData.spec_goods_id,
						spec_name: this.specData.spec_name,
						priority: this.specData.priority
					}).then(res => {
						uni.$u.toast('修改成功');
						this.handleClose()
						this.getSpecList()
					}).catch(err =>{
						uni.$u.toast(err.msg);
					})
				}
			},
			handleClose(){
				this.specShow = false
				this.specData.spec_name = ''
				this.specData.spec_goods_id = ''
				this.specData.priority = 1
				this.selectGoods = {}
			},
			handleSelect(){
				this.listShow = true
				if(this.isCall){
					this.getGoodsList()
					this.getWarehouseList()
					this.isCall = false
				}
			},
			handleSelectGoods(item){
				this.selectGoods = item
				this.listShow = false
			},
			handleGo(){
				this.type = 'add'
				this.specShow = true
			},
			handleEdit(item){
				this.type = 'edit'
				this.specShow = true
				goodsSpecDetail({spec_id: item.spec_id}).then(res => {
					this.selectGoods.goods_image = res.spec_goods_image
					this.selectGoods.goods_name = res.spec_goods_name
					this.selectGoods.goods_id = res.spec_goods_id
					this.specData.spec_name = res.spec_name
					this.specData.priority = res.priority
					this.specId = res.spec_id
					this.$forceUpdate()
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			handleDel(item){
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							goodsSpecDelete({spec_id: item.spec_id}).then(res => {
								uni.$u.toast('删除成功');
								this.getSpecList()
								
								// 通知详情页刷新
								this.updateEmit()
							}).catch(err =>{
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			listClose(){
				this.listShow = false
			},
			getSpecList() {
				mallGoodsSpec({goods_id: this.goodsId}).then(res => {
					if(res.main_goods_id){
						this.specList = res.goods_list ? res.goods_list : []
						this.specList.unshift({goods_id: res.main_goods_id, spec_name: res.spec_name})
						this.specData.main_spec_name = res.spec_name
					}else{
						this.specList = []
						this.specData.main_spec_name = ''
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			getGoodsList(){
				this.loadStatus = 'loading';
				goodsList(this.params).then(res => {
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
				}).catch(err => {
					uni.$u.toast(err.msg);
					this.loadStatus = 'empty';
				})
			},
		    handleLower(){
		    	if (this.loadStatus != 'loadmore') {
		    		return false
		    	}
		    	this.loadStatus = 'loading'
		    	this.params.page += 1
		    	setTimeout(() => {
		    		this.getGoodsList()
		    	}, 100);
		    },
			getWarehouseList(){
				warehouseList().then(res => {
					this.warehouseData = res.list
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleConfirm1(e){
				this.wName = e.value[0].warehouse_name || ''
				this.params.warehouse_id = e.value[0].warehouse_id || ''
				this.params.page = 1
				this.showpicker = false
				this.goodsData = []
				this.getGoodsList()
			},
			handleSearch(){
				this.params.goods_keyword = this.keyword
				this.params.page = 1
				this.goodsData = []
				this.getGoodsList()
			},
			updateEmit(){
				var pages = getCurrentPages();
				var prevPage = pages[pages.length - 2];
				if(prevPage){
					prevPage.$vm.updateDetail();
				}
			}
		}
	}
</script>

<style>
	page{
		background-color: #f1f1f1;
	}
</style>
<style lang="scss" scoped>
	.box {
		width: 100%;
		height: 100%;
		.content{
			width: 100%;
			.item{
				padding: 20rpx;
				margin-bottom: 20rpx;
				background-color: #fff;
				font-size: 26rpx;
				.img{
					margin-bottom: 20rpx;
					display: flex;
					align-items: center;
					color: #333;
					image{
						margin-right: 15rpx;
						width: 50rpx;
						height: 50rpx;
					}
				}
				.btn{
					display: flex;
					align-items: center;
					justify-content: flex-end;
					width: 100%;
					color: #1f979e;
					view{
						margin-left: 20rpx;
						padding: 2rpx 35rpx;
						font-size: 23rpx;
						border-radius: 5rpx;
						border: 1rpx solid #4c8383;
					}
				}
			}
		}
		.nospec{
			padding-top: 200rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			width: 100%;
			height: 100%;
			font-size: 24rpx;
			color: #666;
			image{
				width: 400rpx;
				height: 300rpx;
			}
		}
		.spec_pop{
			width: 90vw;
			font-size: 25rpx;
			color: #333;
			.title{
				padding: 20rpx;
				color: #fff;
				background-color: #1f979e;
			}
			.box{
				padding: 30rpx 0rpx;
				.cell{
					padding: 15rpx 20rpx;
					display: flex;
					.text{
						width: 200rpx;
					}
					.input{
						flex: 1;
						input{
							font-size: 24rpx;
							border-bottom: 1rpx solid #dcdfe6;
						}
						.input_btn{
							display: inline-block;
							padding: 10rpx 35rpx;
							font-size: 22rpx;
							border-radius: 5rpx;
							border: 1rpx solid #b9b9b9;
							color: #666;
						}
						.input_goods{
							margin-bottom: 20rpx;
							padding: 20rpx;
							display: flex;
							background-color: #f7f7f7;
							border-radius: 5rpx;
							.img{
								margin-right: 20rpx;
								image{
									width: 60rpx;
									height: 60rpx;
								}
							}
							.info{
								flex: 1;
								.info_cell{
									display: flex;
									width: 100%;
									font-size: 22rpx;
									.info_cell_title{
										
									}
									.info_cell_text{
										flex: 1;
									}
								}
							}
						}
					}
				}
			}
			.btn{
				padding: 20rpx;
				display: flex;
				align-items: center;
				justify-content: flex-end;
				width: 100%;
				color: #666;
				background-color: #fff;
				view{
					margin-left: 30rpx;
					padding: 10rpx 35rpx;
					font-size: 23rpx;
					border-radius: 5rpx;
					border: 1rpx solid #b9b9b9;
				}
			}
		}
		.list_pop{
			padding: 20rpx 20rpx 0rpx;
			width: 100%;
			height: 70vh;
			.top{
				display: flex;
				align-items: center;
				width: 100%;
				height: 90rpx;
			}
			.wName{
				margin-bottom: 10rpx;
				display: flex;
				align-items: center;
				width: 100%;
				height: 60rpx;
				font-size: 24rpx;
				text:nth-child(2){
					flex: 1;
				}
				view{
					padding: 2rpx 20rpx;
					background-color: #1f979e;
					color: #fff;
					border-radius: 10rpx;
				}
			}
			.list{
				width: 100%;
				height: calc(70vh - 180rpx);
				font-size: 24rpx;
				.item{
					margin-bottom: 20rpx;
					padding: 20rpx;
					display: flex;
					background-color: #f7f7f7;
					border-radius: 5rpx;
					.img{
						margin-right: 20rpx;
						image{
							width: 120rpx;
							height: 120rpx;
						}
					}
					.info{
						flex: 1;
						.cell{
							display: flex;
							width: 100%;
							.text{
								flex: 1;
							}
						}
					}
				}
			}
		}
		/deep/ .u-fade-enter-to{
			z-index: 99999 !important;
		}
		/deep/.u-slide-up-enter-to{
			z-index: 999999 !important;
		}
	}
</style>