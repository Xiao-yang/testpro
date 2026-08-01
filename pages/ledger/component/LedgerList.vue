<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<bc-title :title="title" rightBtn="全部上传" @rightClick="handleAllUpload" :showBack="true"></bc-title>
	<view class="box">
		<!-- <u-sticky> -->
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<view>
				<u-tabs :list="list1" @click="handleClickTab" lineHeight="4rpx" lineWidth="160rpx"></u-tabs>
			</view>
			<view class="search">
				<u-search placeholder="请输入订单号" v-model="params.keyword" @custom="handleSearch" @search="handleSearch"
					:showAction="true" actionText="搜索" :animation="true"></u-search>
				<view class="search_btn" @click="handleDerive">
					导出
				</view>
				<view v-if="purchaseLedgerList.length > 1 && upload_status === 3" class="search_btn" @click="handleBatch" :style="{backgroundColor: batch ? '#fd4201' : '#fdb201'}">
					{{batch ? '取消上传' : '批量上传'}}
				</view>
			</view>
			<view class="time">
				<view class="" style="font-size: 15px;">
					开始日期: <text @click="handleSelectTime(1)">{{time1 ? time1 : '请选择'}}</text>
				</view>
				<view class="" style="font-size: 15px;">
					结束日期: <text @click="handleSelectTime(2)">{{time2 ? time2 : '请选择'}}</text>
				</view>
			</view>
		</view>
		<!-- </u-sticky> -->
		<view class="content" :style="{ 'paddingTop': `calc(220rpx)`}">
			<scroll-view :scroll-top="scrollTop" scroll-y="true" @scrolltolower="lower" :style="{height: `calc(100vh - 220rpx)`}">
				<view class="item" v-for="(item, index) in purchaseLedgerList">
					<view class="title" :style="{backgroundColor: item.pesticide_info && item.pesticide_info.limit_status ? 'rgba(255, 0, 0, .3)' : '#fff'}">
						<text>{{item.goods_name}}</text>
						<view>
							<view v-if="!item.upload_status">
								<view v-if="!batch" @click="handleDel(item)" style="background-color: red;color: #fff;padding: 4rpx 15rpx;border-radius: 10rpx;margin-right: 15rpx;">
									删除
								</view>
								<view v-if="!batch" @click="handleUpload(item)" style="background-color: #6cd12d;color: #fff;padding: 4rpx 15rpx;border-radius: 10rpx;">
									上传
								</view>
								<view style="margin-left: 15rpx;" v-else>
									<checkbox-group @change="handleChange(index)">
										<checkbox value="1" color="#6cd12d" />
									</checkbox-group>
								</view>
							</view>
							<view v-else>
								<text style="color: #6cd12d;">已上传</text>
							</view>
						</view>
					</view>
					<view class="info">
						<view class="info_item" v-if="item.pesticide_info && item.pesticide_info.limit_status">
							<view style="color: red;">限&ensp;制&ensp;使&ensp;用&ensp;：</view>
							<view style="color: red;">{{item.pesticide_info.limit_info}}</view>
						</view>
						<view class="info_item">
							<view>订&ensp;单&ensp;编&ensp;号&ensp;：</view>
							<view>{{item.order_code}}</view>
						</view>
						<view class="info_item">
							<view>订&ensp;单&ensp;类&ensp;型&ensp;：</view>
							<view>{{item.order_type_info}}</view>
						</view>
						<view class="info_item">
							<view>订单创建时间：</view>
							<view>{{item.order_create_time}}</view>
						</view>
						<view class="info_item" v-if="type === 'purchase'">
							<view>供应商名称&emsp;：</view>
							<view>{{item.supplier_name}}</view>
						</view>
						<view class="info_item" v-if="type === 'purchase'">
							<view>供应商电话&emsp;：</view>
							<view>{{item.supplier_phone}}</view>
						</view>
						<view class="info_item" v-if="type === 'sales'">
							<view>客&ensp;户&ensp;名&ensp;称&ensp;：</view>
							<view>{{item.customer_name}}</view>
						</view>
						<view class="info_item" v-if="type === 'sales'">
							<view>客&ensp;户&ensp;电&ensp;话&ensp;：</view>
							<view>{{item.customer_phone}}</view>
						</view>
						<view class="info_item" v-if="type === 'sales'">
							<view>身&ensp;份&ensp;证&ensp;号&ensp;：</view>
							<view>{{item.customer_cert}}</view>
						</view>
						<view class="info_item">
							<view>仓&ensp;库&ensp;名&ensp;称&ensp;：</view>
							<view>{{item.warehouse_name}}</view>
						</view>
						<view class="info_item">
							<view>公&ensp;司&ensp;名&ensp;称&ensp;：</view>
							<view>{{item.company_name}}</view>
						</view>
						<view class="info_item">
							<view>商&ensp;品&ensp;编&ensp;码&ensp;：</view>
							<view>{{item.goods_code}}</view>
						</view>
						<view class="info_item">
							<view>商&ensp;品&ensp;品&ensp;牌&ensp;：</view>
							<view>{{item.goods_brand}}</view>
						</view>
						<view class="info_item">
							<view>商&ensp;品&ensp;数&ensp;量&ensp;：</view>
							<view>{{item.goods_count}}</view>
						</view>
						<view class="info_item">
							<view>商品计量单位：</view>
							<view>{{item.goods_unit}}{{item.goods_unit_name}}</view>
						</view>
						<view class="info_item">
							<view>商&ensp;品&ensp;规&ensp;格&ensp;：</view>
							<view>{{item.goods_spec}}</view>
						</view>
						<view class="info_item">
							<view>农药许可号&emsp;：</view>
							<view>{{item.goods_pd_no}}</view>
						</view>
					</view>
				</view>
				<bc-loadmore style="padding-bottom: 150rpx;" :status="loadStatus" @load="load"></bc-loadmore>
			</scroll-view>
			<view class="btn" v-if="batch && purchaseLedgerList.length > 1 ">
				<view class="" @click="handleBatchUpload">
					选好了，点击上传
				</view>
			</view>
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
			<view class="main_box" @click.stop>
				<canvas canvas-id="qrcode" style="width: 450rpx; height: 450rpx;"></canvas>
			</view>
		</view>
		<bc-popup :show="showPop3" mode="center" :round="10" @close="showPop3 = false" :zIndex="999">
			<view class="boxs">
				<view class="form">
					<view class="form-flex bc-between-center">
						<view class="title bc-musts">
							姓名:
						</view>
						<view class="name">
							<input v-model="uploadData.name" border="none" placeholder="请输入姓名" />
						</view>
					</view>
					<view class="form-flex bc-between-center">
						<view class="title">
							证件号:
						</view>
						<view class="name">
							<input v-model="uploadData.cert_no" border="none" placeholder="请输入证件号" />
						</view>
					</view>
					<view class="form-flex bc-between-center">
						<view class="title bc-musts">
							电话号码:
						</view>
						<view class="name">
							<input v-model="uploadData.phone" border="none" placeholder="请输入电话号码" />
						</view>
					</view>
					<view class="form-flex bc-between-center">
						<view class="title">
							地址:
						</view>
						<view class="name">
							<!-- <input v-model="uploadData.address" border="none" placeholder="请输入地址" /> -->
							<textarea confirmType="done" :autoHeight="true" v-model="uploadData.address" border="none"
								placeholder="请输入地址"></textarea>
						</view>
					</view>
					<view class="form-flex bc-between-center" v-if="type === 'sales'">
						<view class="title">
							购买者类型:
						</view>
						<view class="name">
							<u-radio-group placement="column" v-model="uploadData.buyer_type" activeColor="#00c250">
								<u-radio style="margin-bottom: 20rpx;" shape="circle" label="个人" :name="1"></u-radio>
								<u-radio style="margin-bottom: 20rpx;" shape="circle" label="种植单位" :name="2"></u-radio>
								<u-radio shape="circle" label="经销商或零售店" :name="3"></u-radio>
							</u-radio-group>
						</view>
					</view>
					<view class="form-flex bc-between-center" v-if="type === 'sales'">
						<view class="title">
							施用农作物:
						</view>
						<view class="name">
							<!-- <input v-model="uploadData.crop" border="none" placeholder="请输入施用农作物" /> -->
							<textarea confirmType="done" :autoHeight="true" v-model="uploadData.crop" border="none"
								placeholder="请输入施用农作物"></textarea>
						</view>
					</view>
				</view>
				<view class="boxs_btn" @click="handleCommit">确认</view>
			</view>
		</bc-popup>
		<bc-popup :show="showPop4" mode="center" :round="10" :zIndex="999">
			<view class="loading">
				<u-loading-icon size="80rpx"></u-loading-icon>
				<view class="text">
					<view class="">
						总数: {{allList.length}}条
					</view>
					<view class="">
						已上传: {{allIndex+1}}条
					</view>
				</view>
				<view class="loading_btn" @click="handleCancal" v-if="!isBatch">
					取消上传
				</view>
			</view>
		</bc-popup>
	</view>
</template>

<script defer>
	import uQRCode from '@/assets/js/uqrcode.js'
	import {
		ledgerList,
		ledgerDownload,
		ledgerRecordGdCreate
	} from '@/api/ledger.js'
	import {
		purchaseOrderCancel,
		saleOrderCancel,
		purchaseReturnOrderCancel,
		saleReturnOrderCancel
	} from '@/api/user.js'
	
	export default {
		props: {
			type: {
				type: String,
				default: 'sales'
			},
			status: {
				type: Number,
				default: 0
			},
			title: {
				type: String,
				default: ''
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
					size: 20,
					status: 1,
					start_date: "",
					end_date: "",
					password: "",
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
				fileUrl: '',
				showPop3: false,
				uploadData: {
					company_id: "",
					order_id: "",
					order_goods_id: "",
					crop: "",
					name: "",
					buyer_type: 1,
					phone: "",
					cert_no: "",
					address: ""
				},
				allList: [],
				allIndex: 0,
				showPop4: false,
				isCancal: false,
				savePath: '',
				batch: false,
				allList: [],
				isBatch: false,
				list1: [{
					name: '全部',
				}, {
					name: '已上传'
				}, {
					name: '未上传'
				}],
				timer: null,
				upload_status: 1
			};
		},
		created() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.params.status = this.status
			this.paramsDownload.status = this.status
			this.params.page = 1
			this.getpurchaseLedgerList()
		},
		mounted() {
			this.isShowPop = true
		},
		deactivated() {
			this.allIndex = this.allList.length - 1
		},
		methods: {
			handleClickTab(item) {
				if(item.index + 1 !== 3){
					this.batch = false
				}
				this.upload_status = item.index + 1
				this.params.page = 1
				this.purchaseLedgerList = []
				this.loadStatus = 'loading'
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.getpurchaseLedgerList()
				},300)
			},
			handleBatchUpload(){
				let arr = this.purchaseLedgerList.filter(item => item.check)
				if(arr.length <= 0){
					uni.$u.toast('请选择要上传的台账');
					return
				}
				this.purchaseLedgerList.forEach(item => {
					if(item.check){
						delete item.check
					}
				})
				this.batch = false
				this.allList = arr
				this.showPop4 = true
				this.allIndex = 0
				this.forApi()
			},
			handleBatch(){
				this.isBatch = true
				this.batch = !this.batch
				this.purchaseLedgerList.forEach(item => {
					if(item.check){
						delete item.check
					}
				})
			},
			handleChange(index){
				if(this.purchaseLedgerList[index].check){
					delete this.purchaseLedgerList[index].check
				}else{
					this.purchaseLedgerList[index].check = 1
				}
			},
			handleAllUpload() {
				this.isBatch = false
				uni.showModal({
					title: '提示',
					content: '是否上传全部',
					success: (res) => {
						if (res.confirm) {
							this.batch = false
							this.getAllList()
						} else if (res.cancel) {

						}
					}
				});
			},
			getAllList() {
				let params = JSON.parse(JSON.stringify(this.params))
				params.size = 10000
				uni.showLoading({
					title: '获取台账中'
				});
				ledgerList(params).then(res => {
					uni.hideLoading();
					this.allList = res.list
					this.showPop4 = true
					this.allIndex = 0
					this.forApi()
				}).catch(err => {
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
			forApi() {
				// 已上传
				if (this.allList[this.allIndex].upload_status) {
					this.allIndex = ++this.allIndex
					if (this.allIndex <= this.allList.length - 1) {
						this.forApi()
					} else {
						// 更新列表
						this.params.page = 1
						this.purchaseLedgerList = []
						this.getpurchaseLedgerList()

						this.showPop4 = false
						if (!this.isCancal) {
							uni.$u.toast('上传完成');
						} else {
							uni.$u.toast('已取消');
							this.isCancal = false
						}
					}
					return
				}
				// 未上传
				let obj = {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					order_id: this.allList[this.allIndex].order_id,
					order_goods_id: this.allList[this.allIndex].order_goods_id,
					crop: "",
					name: this.type === 'sales' ? this.allList[this.allIndex].customer_name : this.allList[this
						.allIndex].supplier_name,
					buyer_type: 1,
					phone: this.type === 'sales' ? this.allList[this.allIndex].customer_phone : this.allList[this
						.allIndex].supplier_phone,
					cert_no: this.type === 'sales' ? this.allList[this.allIndex].customer_cert : this.allList[this
						.allIndex].supplier_cert,
					address: ""
				}
				ledgerRecordGdCreate(obj).then(res => {
					this.allIndex = ++this.allIndex
					if (this.allIndex <= this.allList.length - 1) {
						this.forApi()
					} else {
						// 更新列表
						this.params.page = 1
						this.purchaseLedgerList = []
						this.getpurchaseLedgerList()

						this.showPop4 = false
						if (!this.isCancal) {
							uni.$u.toast('上传完成');
						} else {
							uni.$u.toast('已取消');
							this.isCancal = false
						}
					}
				}).catch(err => {
					this.showPop4 = false
					if (err.msg === '台账平台企业信息不完整') {
						uni.$u.toast(err.msg + ',请前往完善');
						setTimeout(() => {
							uni.navigateTo({
								url: "/pages/ledger/gdView/setting"
							})
						}, 500)
					} else {
						uni.$u.toast(err.msg);
					}
				})
			},
			handleCancal() {
				uni.showModal({
					title: '提示',
					content: '是否停止上传',
					success: (res) => {
						if (res.confirm) {
							this.allIndex = this.allList.length - 1
							this.isCancal = true
						}
					}
				});
			},
			handleCommit() {
				if(this.type === 'sales' && this.uploadData.pesticide_info && this.uploadData.pesticide_info.limit_status){
					if(!this.uploadData.cert_no.trim()){
						uni.showModal({
							title: '提示',
							content: '证件号未填写',
							cancelText: '补全信息',
							confirmText: '仍要上传',
							success: (res) => {
								if (res.confirm) {
									this.uploadFun()
								}
							}
						});
						return
					}
				}
				this.uploadFun()
			},
			uploadFun(){
				delete this.uploadData.pesticide_info
				this.uploadData.company_id = uni.getStorageSync('userInfo').user_company_id
				uni.showLoading({
					title: '上传中'
				});
				console.log(this.uploadData);
				ledgerRecordGdCreate(this.uploadData).then(res => {
					uni.hideLoading();
					uni.$u.toast('上传成功');
					this.showPop3 = false
				
					// 更新列表
					this.params.page = 1
					this.purchaseLedgerList = []
					this.getpurchaseLedgerList()
				}).catch(err => {
					uni.hideLoading();
					if (err.msg === '台账平台企业信息不完整') {
						uni.$u.toast(err.msg + ',请前往完善');
						setTimeout(() => {
							uni.navigateTo({
								url: "/pages/ledger/gdView/setting"
							})
						}, 500)
					} else {
						uni.$u.toast(err.msg);
					}
				})
			},
			handleUpload(item) {
				console.log(item, 1);
				this.uploadData.order_id = item.order_id
				this.uploadData.order_goods_id = item.order_goods_id
				this.uploadData.name = this.type === 'sales' ? item.customer_name : item.supplier_name
				this.uploadData.phone = this.type === 'sales' ? item.customer_phone : item.supplier_phone
				this.uploadData.cert_no = this.type === 'sales' ? item.customer_cert : item.supplier_cert
				this.uploadData.crop = item.goods_crop
				this.uploadData.pesticide_info = item.pesticide_info ? item.pesticide_info : ''
				this.showPop3 = true
			},
			handleDel(item){
				uni.showModal({
					title: '请注意',
					content: '删除该记录会将同订单的记录全部删除',
					cancelText: '取消',
					confirmText: '确认删除',
					success: (res) => {
						if (res.confirm) {
							console.log(item);
							if(this.status === 1){
								purchaseOrderCancel({
									order_id: item.order_id,
									status: 0,
									company_id: uni.getStorageSync('userInfo').user_company_id
								}).then(res => {
									uni.$u.toast('删除成功');
									this.params.page = 1
									this.purchaseLedgerList = []
									this.getpurchaseLedgerList()
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							}else if(this.status === 2){
								purchaseReturnOrderCancel({
									order_id: item.order_id,
									status: 0,
									company_id: uni.getStorageSync('userInfo').user_company_id
								}).then(res => {
									uni.$u.toast('删除成功');
									this.params.page = 1
									this.purchaseLedgerList = []
									this.getpurchaseLedgerList()
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							}else if(this.status === 3){
								saleOrderCancel({
									order_id: item.order_id,
									status: 0,
									company_id: uni.getStorageSync('userInfo').user_company_id
								}).then(res => {
									uni.$u.toast('删除成功');
									this.params.page = 1
									this.purchaseLedgerList = []
									this.getpurchaseLedgerList()
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							}else if(this.status === 4){
								saleReturnOrderCancel({
									order_id: item.order_id,
									status: 0,
									company_id: uni.getStorageSync('userInfo').user_company_id
								}).then(res => {
									uni.$u.toast('删除成功');
									this.params.page = 1
									this.purchaseLedgerList = []
									this.getpurchaseLedgerList()
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							}
						}
					}
				});
			},
			lower() {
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
					title: '导出中',
					mask: true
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
					title: '加载中',
					mask: true
				});
				this.showPop2 = true
				this.$nextTick(async () =>{
					await uQRCode.make({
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
					}).catch(err => {
						uni.hideLoading();
						uni.$u.toast(err.msg);
					})
				})
			},
			handleSave() {
				let fileName = `广东农药台账${Date.now()}.xlsx`
				let fullDownloadPath = 'file:///storage/emulated/0/农药台账/' + fileName
				let filename = fullDownloadPath // 利用保存路径，实现下载文件的重命名
				let dtask = plus.downloader.createDownload(this.fileUrl, {
					filename
				}, function(d, status) { // d为下载的文件对象 status下载状态
					console.log('createDownload 下载成功', d)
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
					this.purchaseLedgerList = []
					this.getpurchaseLedgerList()
				}
			},
			handleConfirm2(e) {
				this.showTime2 = false
				this.time2 = this.getTime(e.value)
				this.value2 = e.value
				this.params.end_date = this.time2
				this.purchaseLedgerList = []
				this.getpurchaseLedgerList()
			},
			getpurchaseLedgerList() {
				if (this.params.end_date) {
					this.params.end_date = this.params.end_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				if (this.params.start_date) {
					this.params.start_date = this.params.start_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				this.loadStatus = 'loading'
				ledgerList(this.params).then(res => {
					if (this.params.page == 1) {
						this.allList = res.list
					} else {
						this.allList = [...this.allList, ...res.list]
					}
					if (this.allList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.allList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					
					if(this.allList.length <= 0) return
					
					if(this.upload_status === 1){
						this.purchaseLedgerList = this.allList
					}else if(this.upload_status === 2){
						this.purchaseLedgerList = this.allList.filter(item => item.upload_status === true)
						if(this.purchaseLedgerList.length <= 0){
							this.loadStatus = 'empty';
						} else if (this.purchaseLedgerList.length < this.params.size) {
						    this.loadStatus = 'nomore';
					    } else if (res.count === this.purchaseLedgerList.length) {
						    this.loadStatus = 'nomore';
					    }
					}if(this.upload_status === 3){
						this.purchaseLedgerList = this.allList.filter(item => item.upload_status === false)
						if(this.purchaseLedgerList.length <= 0){
							this.loadStatus = 'empty';
						} else if (this.purchaseLedgerList.length < this.params.size) {
						    this.loadStatus = 'nomore';
						} else if (res.count === this.purchaseLedgerList.length) {
						    this.loadStatus = 'nomore';
						}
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
		.select {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 220rpx;
			padding: 0rpx 0rpx;
			box-sizing: border-box;
			background-color: #f8f8f8;
			font-size: 26rpx;
			z-index: 999;
			/deep/ .u-tabs__wrapper__nav__item {
				width: 33% !important;
				height: 69rpx !important;
			}
			
			/deep/ .u-tabs__wrapper__nav__item__text {
				font-size: 24rpx !important;
			}
			
			/deep/ .u-tabs {
				width: 100% !important;
				background-color: #fff;
			}

			.time {
				padding: 15rpx 30rpx;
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
				margin-top: 10rpx;
				box-sizing: border-box;

				.search_btn {
					margin-left: 10rpx;
					padding: 5rpx 20rpx;
					box-sizing: border-box;
					background-color: #6cd12d;
					color: #fff;
					text-align: center;
					font-size: 25rpx;
					border-radius: 10rpx;
				}
			}
		}

		.content {
			padding: 0rpx 20rpx;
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
					background-color: #fdb201;
					color: #fff;
					font-size: 26rpx;
				}
			}
			.item {
				margin-bottom: 20rpx;
				width: 100%;
				color: #333;
				background-color: #fff;
				border-radius: 20rpx;
				box-shadow: 0rpx 0rpx 28rpx -14rpx;
				.title{
					padding: 15rpx 20rpx 0rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 10rpx;
					font-size: 28rpx;
					padding-bottom: 10rpx;
					border-bottom: 1rpx solid #f8f8f8;
					border-radius: 20rpx 20rpx 0rpx 0rpx;
					.tip{
						margin-right: 5rpx;
						padding: 0rpx 5rpx;
						background-color: red;
						color: #fff;
						font-size: 20rpx;
					}
					text{
						flex: 1;
					}
					view{
						display: flex;
						align-items: center;
						font-size: 25rpx;
						color: #92959b;
					}
				}
				
				.info {
					padding: 0rpx 25rpx 20rpx;
					width: 100%;
					font-size: 24rpx;
					color: #92959b;
					.info_item{
						margin-bottom: 5rpx;
						display: flex;
						width: 100%;
						view:nth-child(1){
						}
						view:nth-child(2){
							flex: 1;
							color: #333;
						}
						.nav{
							display: flex;
							// align-items: center;
							justify-content: space-between;
							.juli{
								flex: 1;
							}
							image{
								margin-left: 10rpx;
								width: 115rpx;
								height: 45rpx;
								box-shadow: 6rpx 6rpx 5rpx rgba(0, 0, 0, 0.1);
							}
						}
					}
				}
			}
		}

		.btn1 {
			position: fixed;
			right: 40rpx;
			bottom: 120rpx;
			font-size: 26rpx;
			padding: 15rpx 30rpx;
			border-radius: 50%;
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

		.boxs {
			padding: 20rpx 0rpx 30rpx 0rpx;
			box-sizing: border-box;
			width: 85vw;
			max-height: 850rpx;
			overflow-y: scroll;
			background-color: #fff;
			border-radius: 20rpx;

			.form {
				padding: 10rpx 30rpx;
				margin-bottom: 30rpx;
				box-sizing: border-box;
				width: 100%;
				background-color: #fff;
				font-size: 25rpx;

				.form-flex {
					padding: 15rpx 0rpx;
					box-sizing: border-box;
					border-bottom: 1rpx solid #f8f8f8;

					.title {
						width: 200rpx;
						color: #000;
					}

					.name {
						flex: 1;

						textarea {
							width: 100%;
						}
					}

					.upload {
						font-size: 25rpx;
						color: #666;
						margin-right: 20rpx;
					}
				}

				.form-item {
					padding: 20rpx 0rpx;
					box-sizing: border-box;
					border-bottom: 1rpx solid #f8f8f8;

					.title {
						margin-bottom: 10rpx;
						color: #000;
					}

					.name {
						textarea {
							flex: 1;
						}

						view {
							margin-left: 20rpx;
							padding: 10rpx;
							background-color: #6cd12d;
							border-radius: 10rpx;
							color: #fff;
							font-size: 24rpx;
						}
					}
				}
			}

			.boxs_btn {
				margin: 0 auto;
				width: 80%;
				height: 66rpx;
				line-height: 66rpx;
				text-align: center;
				background-color: #6cd12d;
				font-size: 24rpx;
				color: #fff;
			}
		}

		.loading {
			padding: 50rpx 20rpx;
			box-sizing: border-box;
			min-width: 550rpx;

			.text {
				margin-top: 40rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				font-size: 25rpx;
				color: #666;

				view:nth-child(1) {
					margin-right: 30rpx;
				}
			}

			.loading_btn {
				margin: 0 auto;
				margin-top: 20rpx;
				width: 80%;
				height: 66rpx;
				line-height: 66rpx;
				text-align: center;
				background-color: #6cd12d;
				font-size: 24rpx;
				color: #fff;
			}
		}
	}
</style>