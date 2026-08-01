<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<u-sticky :offsetTop="statusBarHeight + 44">
			<view class="select">
				<view class="time">
					<view class="" style="font-size: 32rpx;">
						开始日期: <text @click="handleSelectTime(1)">{{time1 ? time1 : '请选择'}}</text>
					</view>
					<view class="" style="font-size: 32rpx;">
						结束日期: <text @click="handleSelectTime(2)">{{time2 ? time2 : '请选择'}}</text>
					</view>
				</view>
				<view class="search">
					<u-search placeholder="请输入订单号" v-model="params.keyword" @custom="handleSearch"
						@search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
					<view class="search_btn" @click="handleDerive">
						导出
					</view>
				</view>

			</view>
		</u-sticky>
		<view class="content">
			<scroll-view :scroll-top="scrollTop" scroll-y="true" @scrolltolower="lower" style="height: 90vh;">
			<view class="item" v-for="item in purchaseLedgerList" :key="item.order_id">
				<view class="text">
					<text>订单编号:</text>
					<view class="right">
						<view>{{item.order_code}}</view>
						<checkbox-group @change="checkboxChange(item.order_id)">
							<checkbox :name="item.order_id"></checkbox >
						</checkbox-group>
					</view>
				</view>
				<view class="text">
					<text>订单类型:</text>
					<text>{{item.order_type_info}}</text>
				</view>
				<view class="text">
					<text>订单创建时间:</text>
					<text>{{item.order_create_time}}</text>
				</view>
				<view class="text">
					<text>供应商名称:</text>
					<text>{{item.supplier_name}}</text>
				</view>
				<view class="text">
					<text>供应商电话:</text>
					<text>{{item.supplier_phone}}</text>
				</view>
				<view class="text">
					<text>客户名称:</text>
					<text>{{item.customer_name}}</text>
				</view>
				<view class="text">
					<text>客户电话:</text>
					<text>{{item.customer_phone}}</text>
				</view>
				<view class="text">
					<text>仓库名称:</text>
					<text>{{item.warehouse_name}}</text>
				</view>
				<view class="text">
					<text>公司名称:</text>
					<text>{{item.company_name}}</text>
				</view>
				<view class="text">
					<text>商品名称:</text>
					<text>{{item.goods_name}}</text>
				</view>
				<view class="text">
					<text>商品编码:</text>
					<text>{{item.goods_code}}</text>
				</view>
				<view class="text">
					<text>商品品牌:</text>
					<text>{{item.goods_brand}}</text>
				</view>
				<view class="text">
					<text>商品数量:</text>
					<text>{{item.goods_count}}</text>
				</view>
				<view class="text">
					<text>商品计量单位:</text>
					<text>{{item.goods_unit}}</text>
					<text>{{item.goods_unit_name}}</text>
				</view>
				<view class="text">
					<text>商品规格:</text>
					<text>{{item.goods_spec}}</text>
				</view>
				<view class="text">
					<text>农药许可号:</text>
					<text>{{item.goods_pd_no}}</text>
				</view>
				
			</view>
			<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
			</scroll-view>
		</view>
		<view class="btn1">
			<view> 一键上报 </view>
		</view>
		<u-datetime-picker v-if="isShowPop" closeOnClickOverlay @cancel="showTime1 = false" @confirm="handleConfirm1"
			:show="showTime1" v-model="value1" mode="date" :minDate="minDate1"
			:maxDate="Date.now()"></u-datetime-picker>
		<u-datetime-picker v-if="isShowPop" closeOnClickOverlay @cancel="showTime2 = false" @confirm="handleConfirm2"
			:show="showTime2" v-model="value2" mode="date" :minDate="minDate2"
			:maxDate="Date.now()"></u-datetime-picker>
		<bc-popup :show="showPop" mode="bottom" :round="10" @close="showPop = false">
			<view class="lately_title">导出成功</view>
			<view class="pop_btn">
				<view class="pop_btn_item" @click="handleSave">
					<view class="img">
						<image src="../../../static/images/xs.png" mode=""></image>
					</view>
					保存到本地
				</view>
				<view class="pop_btn_item" @click="handleShare">
					<view class="img">
						<image src="../../../static/images/jh.png" mode=""></image>
					</view>
					分享
				</view>
			</view>
		</bc-popup>
		<view class="pops" v-show="showPop2" @click="handleClose2">
			<view class="main_box" @click>
				<canvas canvas-id="qrcode" style="width: 450rpx; height: 450rpx;"></canvas>
			</view>
		</view>
	</view>
</template>

<script defer>
	import uQRCode from '@/assets/js/uqrcode.js'
	import {
		ledgerList,
		ledgerDownload
	} from '@/api/ledger.js'
	export default {
		props:{
			type:{
				type: String,
				default: 'sales'
			},
			status: {
				type: Number,
				default: 0
			}
		},
		data() {
			return {
				statusBarHeight: 0,
				scrollTop: 0,
				showPop2: false,
				showPop: false,
				isSearch: false,
				loadStatus: 'loading',
				tabIndex: 0,
				// 导航栏高度
				navBarHeight: 90,
				params: {
					keyword: "",
					desc: "123",
					order_by: "",
					page: 1,
					size: 10,
					status: 1,
					start_date: "",
					end_date: "",
					password: ""
				},
				paramsDownload: {
					keyword: "",
					desc: "",
					order_by: "",
					status: 1,
					start_date: "",
					end_date: "",
					password: ""
				},
				purchaseLedgerList: [],
				showTime1: false,
				value1: Date.now() - 86400000,
				showTime2: false,
				value2: '',
				minDate1: 1587524800000,
				minDate2: Date.now(),
				time1: '',
				time2: '',
				Index: 0,
				isShowPop: false,
				fileUrl: ''
			};
		},
		created() {
			this.params.status = this.status
			this.paramsDownload.status = this.status
			this.params.page = 1
			this.getpurchaseLedgerList()
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
		},
		mounted() {
			this.isShowPop = true
		},
		methods: {
			checkboxChange(item){
				console.log(item);
			},
			lower(){
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				this.params.page += 1
				setTimeout(() => {
					this.getpurchaseLedgerList()
				}, 100);
			},
			handleDerive() {
				this.params.page = 1
				ledgerList(this.params).then(res => {
					if (res.list.length <= 0) {
						uni.showModal({
							title: '提示',
							content: '搜索数据为空！是否继续导出？',
							success: (res) => {
								if (res.confirm) {
									this.derive()
								}
							}
						});
					} else {
						this.derive()
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			derive() {
				uni.showLoading({
					title: '导出中'
				});
				this.paramsDownload.keyword = this.params.keyword
				this.paramsDownload.desc = this.params.desc
				this.paramsDownload.order_by = this.params.order_by
				this.paramsDownload.start_date = this.params.start_date
				this.paramsDownload.end_date = this.params.end_date
				this.paramsDownload.password = this.params.password
				ledgerDownload(this.paramsDownload).then(res => {
					this.showPop = true
					uni.hideLoading();
					this.fileUrl = res.file_name
				}).catch(err => {
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
			handleClose2() {
				this.showPop2 = false
			},
			handleShare() {
				uni.showLoading({
					title: '加载中'
				});
				this.showPop2 = true
				uQRCode.make({
					canvasId: 'qrcode',
					componentInstance: this,
					text: this.fileUrl,
					size: uni.upx2px(450),
					margin: 20,
					backgroundColor: '#ffffff', //背景颜色
					foregroundColor: '#000000',
					fileType: 'jpg',
					correctLevel: uQRCode.defaults.correctLevel,
				}).then(res => {
					uni.hideLoading();
					uQRCode.make({
						canvasId: 'qrcode',
						componentInstance: this,
						text: this.fileUrl,
						size: uni.upx2px(450),
						margin: 20,
						backgroundColor: '#ffffff', //背景颜色
						foregroundColor: '#000000',
						fileType: 'jpg',
						correctLevel: uQRCode.defaults.correctLevel,
					}).then(res => {
						uni.hideLoading();
					})
				}).catch(err => {
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
			handleSave() {
				let fileName = `全国农药台账${Date.now()}.xlsx`
				let fullDownloadPath = 'file:///storage/emulated/0/农药台账/' + fileName
				let filename = fullDownloadPath // 利用保存路径，实现下载文件的重命名
				let dtask = plus.downloader.createDownload(this.fileUrl, {
					filename
				}, function(d, status) { // d为下载的文件对象 status下载状态
					if (status === 200) {
						uni.showToast({
							title: "成功保存到 '农药台账' 文件夹",
							icon: 'none',
							duration: 2000
						})
						// d.filename是文件在保存在本地的相对路径，使用下面的API可转为平台绝对路径
						let fileSaveUrl = plus.io.convertLocalFileSystemURL(d.filename)
						uni.openDocument({
							filePath: fileSaveUrl,
							success: (res2) => {
								console.log(res2);
							},
							fail: (err1) => {
								console.log(err1);
							},
						});
						console.log('fileSaveUrl', fileSaveUrl)
					} else {
						uni.$u.toast('下载失败,请重试');
						console.log('dtask.state 下载失败', dtask.state)
						// plus.downloader.clear() // 清除下载任务?
					}
				})
				dtask.start() //启用
			},
			handleSearchClick() {
				this.isSearch = !this.isSearch
				this.params.desc = '123'
				this.params.order_by = ''
				this.params.start_date = ''
				this.params.end_date = ''
				this.params.keyword = ''
				this.time1 = ''
				this.time2 = ''
				if (!this.isSearch) {
					this.getpurchaseLedgerList()
				}
			},
			handleSelectTime(index) {
				if (index === 1) {
					this.showTime1 = true
				} else {
					if (!this.time1) {
						uni.$u.toast('请先选择开始时间');
					} else {
						this.showTime2 = true
					}
				}
			},
			handleSearch() {
				this.params.page = 1
				this.purchaseLedgerList = []
				this.getpurchaseLedgerList()
			},
			handleConfirm1(e) {
				if (this.value2 && e.value > (this.value2 - 86400000)) {
					uni.$u.toast('开始时间需小于结束时间');
					return
				}
				this.showTime1 = false
				this.minDate2 = (e.value + 86400000)
				this.time1 = this.getTime(e.value)
				this.value1 = e.value
				this.params.start_date = this.time1
				if (this.time2) {
					this.params.page = 1
					this.purchaseLedgerList = []
					this.getpurchaseLedgerList()
				}
			},
			handleConfirm2(e) {
				this.showTime2 = false
				this.time2 = this.getTime(e.value)
				this.value2 = e.value
				this.params.end_date = this.time2
				this.params.page = 1
				this.purchaseLedgerList = []
				this.getpurchaseLedgerList()
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			getpurchaseLedgerList() {
				if(this.params.end_date){
					this.params.end_date = this.params.end_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				if(this.params.start_date){
					this.params.start_date = this.params.start_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				this.loadStatus = 'loading'
				ledgerList(this.params).then(res => {
					if (this.params.page == 1) {
						this.purchaseLedgerList = res.list
					} else {
						this.purchaseLedgerList = [...this.purchaseLedgerList, ...res.list]
					}
					if (this.purchaseLedgerList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.purchaseLedgerList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getpurchaseLedgerList()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		// padding-bottom: 200rpx;
		.select {
			padding: 20rpx 0rpx;
			box-sizing: border-box;
			background-color: #f8f8f8;
			font-size: 26rpx;
			.time {
				padding: 20rpx 30rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;

				view {
					width: 50%;
				}

				text {
					margin-left: 20rpx;
					color: #6cd12d;
				}
			}

			.search {
				display: flex;
				align-items: center;
				padding: 0rpx 20rpx;
				box-sizing: border-box;

				.search_btn {
					margin-left: 20rpx;
					padding: 5rpx 20rpx;
					box-sizing: border-box;
					background-color: #6cd12d;
					color: #fff;
					text-align: center;
					font-size: 25rpx;
					border-radius: 20rpx;
				}
			}
		}

		.content {
			.item {
				padding: 20rpx 20rpx 20rpx 30rpx;
				font-size: 26rpx;
				color: #333;
				box-sizing: border-box;
				border-bottom: 1rpx dashed #ccc;

				.text {
					padding: 8rpx 0rpx;
					box-sizing: border-box;
					display: flex;

					text:nth-child(1) {
						display: inline-block;
						width: 250rpx;
					}
					.right{
						width: 100%;
						flex: 1;
						display: flex;
						justify-content: space-around;
						view:nth-child(1){
							word-break: break-all;
							flex: 1;
						}
					}
				}

				.name {
					background-color: #f8f8f8;
					padding: 5rpx 0rpx;
					box-sizing: border-box;
				}

				.btn {
					display: flex;
					justify-content: space-around;
					width: 100%;

					view {
						margin-top: 20rpx;
						padding: 10rpx 20rpx;
						box-sizing: border-box;
						background-color: #e44d44;
						color: #fff;
						border-radius: 10rpx;
					}
				}

				.btn11 {
					display: flex;
					justify-content: space-between;
					width: 100%;

					view:nth-child(1) {
						margin-top: 20rpx;
						padding: 10rpx 20rpx 10rpx 0rpx;
						box-sizing: border-box;

						text:nth-child(2) {
							margin-left: 35rpx;

							text {
								margin-right: 10rpx;
								color: #e44d44;
								font-weight: bold;
								font-size: 24rpx;
							}
						}
					}

					view:nth-child(2) {
						margin-top: 20rpx;
						padding: 10rpx 20rpx;
						box-sizing: border-box;
						color: #fff;
						border-radius: 10rpx;
					}
				}
			}
		}

		.btn1 {
			position: fixed;
			left: 50%;
			bottom: 100rpx;
			transform: translate(-50%,0);
			font-size: 26rpx;
			width: 80vw;
			height: 75rpx;
			line-height: 75rpx;
			text-align: center;
			background-color: #6cd12d;
			color: #fff;
		}

		.lately_title {
			padding: 20rpx 0rpx;
			box-sizing: border-box;
			width: 100%;
			text-align: center;
			font-size: 28rpx;
			font-weight: bold;
			background-color: #fff;
			border-radius: 40rpx 40rpx 0rpx 0rpx;
		}

		.pop_btn {
			display: flex;
			align-items: center;
			justify-content: space-around;
			padding: 10rpx 30rpx 50rpx;
			box-sizing: border-box;
			width: 100%;

			// height: 200rpx;
			.pop_btn_item {
				padding: 20rpx;
				box-sizing: border-box;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				font-size: 26rpx;

				.img {
					width: 120rpx;
					height: 120rpx;

					image {
						width: 120rpx;
						height: 120rpx;
					}
				}
			}
		}

		.pops {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background-color: rgba(0, 0, 0, 0.6);
			z-index: 999999;

			.main_box {
				position: fixed;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				width: 100%;
				height: 600rpx;
				background-color: #fff;

				.tip {
					font-size: 24rpx;
				}
			}
		}
	}
</style>