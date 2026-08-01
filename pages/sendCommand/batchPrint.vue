<template>
	<view class="box">
		<bc-title title="商品列表" :showBtn="true" :showBack="true" rightBtn="导出商品" @rightClick="handleExport"></bc-title>
		<u-sticky :offsetTop="statusBarHeight + 44">
			<view class="test">
				<view class="search">
					<view class="search_item">
						<u-search placeholder="请输入商品名称/条码" v-model="params.goods_keyword" height="60rpx" :clearabled="true"
							@change="handleChange" @search="handleSearch" @custom="handleSearch"></u-search>
					</view>
					<view class="search_calss" @click="handleClickInput">
						仓库
					</view>
				</view>
			</view>
		</u-sticky>
		<view class="content">
			<view class="item" v-for="item in goodsList" :key="item.id">
				<view class="img">
					<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
					<image v-else src="/static/images/status/noimg.png" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
				</view>
				<view class="info">
					<view class="name bc-line-2">
						{{item.goods_name}}
					</view>
				</view>
				<view class="icon">
					<checkbox-group @change="checkboxChange(item)">
						<checkbox :name="item.goods_id" :checked="item.isChecked"></checkbox >
					</checkbox-group>
				</view>
			</view>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus"></bc-loadmore>
		</view>
		<view class="btn">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>
		<bc-picker cancelText="取消" keyName="warehouse_name" :defaultIndex="pickerIndex"
			@cancel="showpicker = false" @confirm="handleConfirm1" :show="showpicker" :columns="warehouseData"
			@close="showpicker = false"></bc-picker>
		<bc-export-data :showExport="showExport" :fileUrl="fileUrl" orderName="商品信息" @handleClose1="showExport = false"></bc-export-data>
	</view>
</template>

<script>
	import {
		goodsList,
		goodsExport
	} from '@/api/goods.js'
	import {
		warehouseList,
	} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				loadStatus: 'loading',
				navBarHeight: 90,
				params: {
					goods_keyword: "",
					desc: "123",
					order_by: "",
					page: 1,
					size: 15,
					warehouse_id: ""
				},
				exportParams: {
					keyword: "",
					company_id: uni.getStorageSync('userInfo').user_company_id,
					warehouse_id: "",
					goods_list: [],
					status: 1
				},
				goodsList: [],
				showpicker: false,
				warehouseData: [],
				pickerIndex: [0],
				timer: null,
				selectData: [],
				type: 'send',
				showExport: false,
				fileUrl: '',
				isWarehouse: false
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.isWarehouse = options.isWarehouse ? true : false
			this.getWarehouseList()
			if(options.type === 'send'){
				this.type = 'send'
				this.selectData = JSON.parse(decodeURIComponent(options.goodsData.replace(/%/g, '%25')))
			}else{
				this.type = 'my'
			}
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getGoodsList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getGoodsList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			handleCommit() {
				if(this.selectData.length <= 0){
					uni.$u.toast('请选择需要打印的商品');
					return
				}
				if(this.type === 'send'){
					var pages = getCurrentPages();
					var prevPage = pages[pages.length - 2]; //上一个页面
					prevPage.$vm.sendPrintData(this.selectData); // sendValue是A页面自定义的方法
					uni.navigateBack()
				}else{
					let facilityInfo = uni.getStorageSync('DeviceInfo')
					if(facilityInfo.deviceModel === 'V2s_STCN'){
						uni.navigateTo({
							url: `/pages/bleConnect/sunmiPrintTsc?batchPrint=` + encodeURIComponent(JSON.stringify(this.selectData))
						})
					}else{
						uni.navigateTo({
							url: `/pages/bleConnect/bleConnect?${this.isWarehouse ? 'isWarehouse=1&' : ''}batchPrint=` + encodeURIComponent(JSON.stringify(this.selectData))
						})
					}
				}
			},
			checkboxChange(value) {
				if (this.selectData.length > 0) {
					let Index = this.selectData.findIndex(item => item.goods_id == value.goods_id)
					if (Index !== -1) {
						this.selectData.splice(Index, 1)
					} else {
						this.selectData.push(value)
					}
				} else {
					this.selectData.push(value)
				}
			},
			handleConfirm1(e,index) {
				this.selectData = []
				this.pickerIndex = [index]
				this.params.warehouse_id = e.warehouse_id
				this.showpicker = false
				this.params.page = 1
				this.goodsList = []
				this.getGoodsList()
			},
			handleClickInput() {
				this.showpicker = true
			},
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.handleSearch()
				},300)
			},
			handleSearch() {
				this.params.page = 1
				this.goodsList = []
				this.getGoodsList()
			},
			getGoodsList() {
				this.loadStatus = 'loading';
				goodsList(this.params).then(res => {
					if (this.params.page == 1) {
						this.goodsList = res.list
					} else {
						this.goodsList = [...this.goodsList, ...res.list]
					}
					if (this.goodsList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.goodsList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					this.goodsList.forEach((item, index) => {
					    if (this.selectData.length > 0) {
					        let foundIndex = this.selectData.findIndex(it => it.goods_id === item.goods_id);
					        this.$set(this.goodsList[index], 'isChecked', foundIndex !== -1);
					    } else {
					        this.$set(this.goodsList[index], 'isChecked', false);
					    }
					});
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			getWarehouseList() {
				warehouseList().then(res => {
					this.warehouseData = res.list
					if(this.warehouseData.length <= 0){
						uni.$u.toast('暂无仓库，请创建仓库');
						return
					}
					
					this.params.warehouse_id = this.warehouseData[0].warehouse_id
					this.getGoodsList()
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleExport(){
				uni.showLoading({
					title: '导出中'
				});
				this.exportParams.keyword = this.params.goods_keyword
				this.exportParams.warehouse_id = this.params.warehouse_id
				let newArr = this.selectData.map(item => item.goods_id)
				this.exportParams.goods_list = newArr
				goodsExport(this.exportParams).then(res => {
					uni.hideLoading();
					this.showExport = true
					this.fileUrl = res.file_name
				}).catch(err => {
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style>
	page{
		background-color: #f8f8f8;
	}
</style>
<style lang="scss" scoped>
	.box {
        .test {
        	width: 100%;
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
                /deep/ .uicon-scan{
                	font-size: 36rpx !important;
                }
        		.search_qr {
        			margin: 0rpx 10rpx;
        		}
        
        		.search_calss {
        			font-size: 26rpx;
        		}
        	}
        }
		
		.content {
			padding-bottom: 200rpx;
			box-sizing: border-box;
			width: 100%;

			.item {
				padding: 20rpx 30rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;
				color: #333;
				border-bottom: 1rpx solid #f8f8f8;
				background-color: #fff;

				.img {
					image {
						width: 120rpx;
						height: 120rpx;
						border-radius: 20rpx;
					}
				}

				.info {
					margin-left: 20rpx;
					flex: 1;

					.name {
						margin-bottom: 10rpx;
						font-size: 26rpx;
					}

					.phone {
						font-size: 22rpx;
					}
				}

				.icon {
					width: 40rpx;
					text-align: right;
					font-size: 26rpx;
				}
			}
		}

		.btn{
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 120rpx;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;
			
			view{
				margin: 0 auto;
				margin-top: 20rpx;
				width: 90%;
				height: 80rpx;
				line-height: 80rpx;
				text-align: center;
				background-color: #6cd12d;
				color: #fff;
				font-size: 26rpx;
			}
		}
	}
</style>