<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" v-if="showGoods">
		<bc-title title="统计" :text="ckName ? ('(' + ckName + ')') : ''" rightBtn="选择仓库" @rightClick="handleSelect" :showBack="false"></bc-title>
		<view class="content">
			<u-sticky :offsetTop="statusBarHeight + 44">
				<SelectTime @commit="handleCommit"></SelectTime>
			</u-sticky>
			<view class="tabs">
				<view class="cell">
					<view class="item1" @click="handleGo(1)">
						<view class="title1">
							采购账单
						</view>
						<view class="text">
						</view>
						<view class="icon">
							<u-icon name="arrow-right" color="#fff" size="36rpx"></u-icon>
						</view>
					</view>
				</view>
				<view class="cell">
					<view class="item1" @click="handleGo(2)">
						<view class="title1">
							销售账单
						</view>
						<view class="text">
						</view>
						<view class="icon">
							<u-icon name="arrow-right" color="#fff" size="36rpx"></u-icon>
						</view>
					</view>
				</view>
				<view class="cell">
					<view class="item1" @click="handleGo(3)">
						<view class="title1">
							财务统计
						</view>
						<view class="text">
						</view>
						<view class="icon">
							<u-icon name="arrow-right" color="#fff" size="36rpx"></u-icon>
						</view>
					</view>
				</view>
			</view>
			<!-- <view class="cell">
				<view class="item1" @click="handleGo(4)">
					<view class="title1">
						商品销售统计
					</view>
					<view class="text">
					</view>
					<view class="icon">
						<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
					</view>
				</view>
			</view> -->
			<view class="figure">
				<view class="echart">
					<view class="title">
						<view class="text">
							商品销售统计
						</view>
						<view class="btn" v-if="chartsData.sale_order_daily_info && chartsData.sale_order_daily_info.length > 0">
							{{chartsData.sale_order_daily_info[0].day.slice(0,4)}}
						</view>
					</view>
					<view class="sty" style="width: 100%;height: 500rpx;">
						<qiun-data-charts :loadingType="0" :ontouch='true' :reshow="true" type="line" :opts="opts" :chartData="chartData" />
					</view>
				</view>
				
				<view class="show">
					<view class="content">
						<view class="item">
							<view class="text">
								销售额
							</view>
							<view class="num">
								￥{{chartsData.sale_order_amount}}
							</view>
						</view>
						<view class="item">
							<view class="text">
								销售订单
							</view>
							<view class="num">
								{{chartsData.sale_order_count}}单
							</view>
						</view>
						<view class="item">
							<view class="text">
								已收款
							</view>
							<view class="num">
								￥{{chartsData.sale_order_pay_amount}}
							</view>
						</view>
						<view class="item">
							<view class="text">
								{{params.start_date !== '' ? '新增应收款' : '应收款余额'}}
								<!-- 全部改为应收款余额 -->
							</view>
							<view class="num">
								￥{{((!isNaN(chartsData.sale_order_amount - chartsData.sale_order_pay_amount)) && (chartsData.sale_order_amount - chartsData.sale_order_pay_amount) != 0) ?
								(chartsData.sale_order_amount - chartsData.sale_order_pay_amount).toFixed(2) : 
								!isNaN(chartsData.sale_order_amount - chartsData.sale_order_pay_amount) ? 0 : ''}}
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<view class="figure">
				<view class="echart">
					<view class="title">
						<view class="text">
							商品进货统计
						</view>
						<view class="btn" v-if="chartsData.supplies_order_daily_info && chartsData.supplies_order_daily_info.length > 0">
							{{chartsData.supplies_order_daily_info[0].day.slice(0,4)}}
						</view>
					</view>
					<view class="sty" style="width: 100%;height: 500rpx;">
						<qiun-data-charts :loadingType="0" :ontouch='true' :reshow="true" type="line" :opts="opts" :chartData="chartData1" />
					</view>
				</view>
				<view class="show">
					<view class="content">
						<view class="item">
							<view class="text">
								进货额(元)
							</view>
							<view class="num">
								￥{{chartsData.supplies_order_amount}}
							</view>
						</view>
						<view class="item">
							<view class="text">
								进货订单
							</view>
							<view class="num">
								{{chartsData.supplies_order_count}}单
							</view>
						</view>
						<view class="item">
							<view class="text">
								已付款
							</view>
							<view class="num">
								￥{{chartsData.supplies_order_pay_amount}}
							</view>
						</view>
						<view class="item">
							<view class="text">
								{{params.start_date !== '' ? '新增应付款' : '应付款余额'}}
								<!-- 全部改为应付款余额 -->
							</view>
							<view class="num">
								￥{{((!isNaN(chartsData.supplies_order_amount - chartsData.supplies_order_pay_amount)) && (chartsData.supplies_order_amount - chartsData.supplies_order_pay_amount) != 0) ? 
								(chartsData.supplies_order_amount - chartsData.supplies_order_pay_amount).toFixed(2) : 
								!isNaN(chartsData.supplies_order_amount - chartsData.supplies_order_pay_amount) ? 0 : ''}}
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<view class="figure">
				<view class="show" style="border-radius: 15rpx;">
					<view class="title">
						商品库存信息统计
					</view>
					<view class="content">
						<view class="item" @click="handleGoodsList">
							<view class="text">
								商品种类
							</view>
							<view class="num">
								{{chartsData.goods_kind_count}}
							</view>
						</view>
						<view class="item">
							<view class="text">
								商品总数量
							</view>
							<view class="num">
								{{chartsData.goods_total_count}}
							</view>
						</view>
						<view class="item">
							<view class="text">
								库存总值(售价)
							</view>
							<view class="num">
								￥{{chartsData.goods_total_sale_price}} 
							</view>
						</view>
						<view class="item">
							<view class="text">
								库存总值(进价)
							</view>
							<view class="num">
								￥{{chartsData.goods_total_cost_price}} 
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<bc-picker :defaultIndex="defaultIndex" v-if="isShowPop" keyName="warehouse_name" @cancel="showpicker = false" @confirm="handleConfirm3"
			:show="showpicker" :columns="warehouseData" @close="showpicker = false"></bc-picker>
		<Popover v-if="showPop" @close="handleClose" @handleGo="handleGoPage"></Popover>
		<bc-popup :show="showPass" mode="center" round="20rpx">
			<view class="pop">
				<view class="pop_box">
					<view class="pop_box_input">
						<input v-if="isShowPass" v-model="params.password" type="password" placeholder="请输入密码"></input>
						<input v-else v-model="params.password" placeholder="请输入密码"></input>
						<u-icon v-if="isShowPass" @click="handleChange" name="eye-off" color="#606266" size="45rpx"></u-icon>
						<u-icon v-else @click="handleChange" name="eye-fill" color="#606266" size="45rpx"></u-icon>
					</view>
					<view class="tip">
						{{tip}}
					</view>
					<view class="btn11" @click="addData">
						确认
					</view>
				</view>
			</view>
		</bc-popup>
	</view>
	<view class="box" v-else>
		<bc-title title="统计" rightBtn="" :showBtn="false" @rightClick="handleSelect" :showBack="false"></bc-title>
		<view class="isEmployee">
			<view class="item">
				<image src="/static/images/status/list-null.png" mode=""></image>
				<text>抱歉，暂无权限查看</text>
			</view>
		</view>
	</view>
</template>

<script defer>
	import SelectTime from './component/selectTime.vue'
	import {
		statistics
	} from "@/api/user.js"
	import {
		warehouseList
	} from '@/api/warehouse.js'
	export default {
		components:{
			SelectTime
		},
		data() {
			return {
				statusBarHeight: 0,
				defaultIndex: [0],
				tip: '',
				showPass: false,
				showPop: false,
				warehouseData: [{warehouse_id: '',warehouse_name: '全部'}],
				showpicker: false,
				warehouse_id: '',
				// 导航栏高度
				navBarHeight: 90,
				opts: {
					color: ["#1890FF", "#91CB74", "#FAC858", "#EE6666", "#73C0DE", "#3CA272", "#FC8452", "#9A60B4",
						"#ea7ccc"
					],
					padding: [15, 10, 0, 10],
					enableScroll: true,
					legend: {},
					xAxis: {
						disableGrid: true,
                        itemCount: 6
					},
					yAxis: {
						gridType: "dash",
						dashLength: 2
					},
					extra: {
						line: {
							type: "straight",
							width: 2,
							activeType: "hollow"
						}
					}
				},
				chartData: {},
				chartData1: {},
				chartsData: [],
				params:{
					start_date: "",
					end_date: "",
					warehouse_id: '',
					company_id: '',
					password: ''
				},
				isShowPop: false,
				isShowPass: true,
				ckName: '全部',
				isUpdate: false,
				showGoods: true
			}
		},
		onLoad() {
			// 判断是否为仓管身份
			if(uni.getStorageSync('warehouseKeeper')){
				uni.setTabBarItem({
				    index: 1,
					visible: false
				})
				uni.setTabBarItem({
				    index: 2,
					visible: false
				})
				uni.setTabBarItem({
				    index: 3,
					visible: false
				})
			}else{
				uni.setTabBarItem({
				    index: 1,
					visible: this.isPDA ? true : false
				})
				uni.setTabBarItem({
				    index: 2,
					visible: true
				})
				uni.setTabBarItem({
				    index: 3,
					visible: this.isPDA ? true : false
				})
			}
			
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.isUpdate = true
		},
		onReady(){
			this.isShowPop = true
		},
		onShow() {
			if(uni.getStorageSync('PermissionModuleList')){
 				let data = uni.getStorageSync('PermissionModuleList').find(item => Number(item.id) === 6)
 				if(data.allow){
 					this.showGoods = true
					this.getWarehouseList()
 				}else{
 					this.showGoods = false
 				}
 			}else{
 				this.showGoods = true
				this.getWarehouseList()
 			}
			if (!this.isLogin) {
				uni.$u.toast('未登录，请前往登录');
				setTimeout(() => {
					uni.redirectTo({
						url: '/pages/login/phoneLogin'
					})
				}, 500)
			}
			uni.$on('scancodedate', (data) => {
				this.code = data.code
				// 查看订单详情
				if(/^[a-zA-Z]*$/.test(this.code[0]) && this.code.trim().length === 20){
					uni.showLoading({
						title: '加载中'
					});
					uni.$off('scancodedate')
					uni.navigateTo({
						url: `/pages/order/orderDetail?order_code=${this.code}`
					})
				}else{
					this.showPop = true
				}
			})
			// 存在证明改了密码，清除之前的密码
			if(uni.getStorageSync('isEditPassword')){
				this.params.password = ''
				uni.removeStorageSync('isEditPassword')
			}
			if(uni.getStorageSync('isClearPassword')){
				this.showPass = false
				uni.removeStorageSync('isClearPassword')
			}
		},
		onHide() {
			// 移除监听事件      
			uni.$off('scancodedate')
			this.showPop = false
		},
		methods: {
			handleGoodsList(){
				uni.navigateTo({
					url: "/pages/statistics/goodsList"
				})
			},
			handleChange(){
				this.isShowPass = !this.isShowPass
			},
			handleCommit(data){
				console.log(data);
				this.params.end_date = data.end_date
				this.params.start_date = data.start_date
				this.getServerData()
			},
			addData(){
				if(!this.params.password.trim()){
					uni.$u.toast('请输入密码');
					return
				}
				this.getServerData(1)
			},
			handleClose() {
				this.showPop = false
			},
			handleGoPage(index) {
				this.showPop = false
				if (index === 1) {
					this.pageSkipCheck(7, false, "/pages/home/purchase?code=", encodeURIComponent(this.code))
				} else if (index === 2) {
					this.pageSkipCheck(10, false, "/pages/home/sales?code=", encodeURIComponent(this.code))
				} else if (index === 3) {
					this.pageSkipCheck(2, false, "/pages/home/inventory?code=", encodeURIComponent(this.code))
				}
			},
			getServerData(index) {
				if(this.params.end_date){
					this.params.end_date = this.params.end_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				if(this.params.start_date){
					this.params.start_date = this.params.start_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				this.params.company_id = uni.getStorageSync('userInfo').user_company_id
				statistics(this.params).then(res => {
					if(index){
						this.tip = ''
						this.showPass = false
					}
					this.chartsData = res
					let arr1 = []
					let arr2 = []
					let arr3 = []
					let arr4 = []
					let arr5 = []
					let arr6 = []
					res.sale_order_daily_info.forEach(item =>{
						arr1.push(item.day.slice(5,10))
						arr2.push(item.amount)
						arr3.push(item.count)
					})
					let data = {
						categories: arr1,
						series: [{
								name: "金额(元)",
								data: arr2
							}
						]
					};
					res.supplies_order_daily_info.forEach(item =>{
						arr4.push(item.day.slice(5,10))
						arr5.push(item.amount)
						arr6.push(item.count)
					})
					let data1 = {
						categories: arr4,
						series: [{
								name: "金额(元)",
								data: arr5
							}
						]
					};
					// this.$nextTick(() =>{
						this.chartData = JSON.parse(JSON.stringify(data));
						this.chartData1 = JSON.parse(JSON.stringify(data1));
					// })
					this.$forceUpdate()
				}).catch(err => {
					if(err.msg == '密码错误'){
						this.chartData = {}
						this.chartData1 = {}
						this.params.password = ''
						this.chartsData = []
						this.showPass = true
						if(index){
							this.tip = '密码错误请重试'
						}
					}else{
						uni.$u.toast(err.msg);
					}
				})
			},
			handleGo(index) {
				if(this.showPass) return
				if (index === 1) {
					uni.navigateTo({
						url: "/pages/statistics/merchandising"
					})
				} else if (index === 2) {
					uni.navigateTo({
						url: "/pages/statistics/salesStatistics"
					})
				} else if (index === 3) {
					uni.navigateTo({
						url: "/pages/statistics/finance?password=" + this.params.password
					})
				} else if(index === 4){
					uni.navigateTo({
						url: "/pages/statistics/goodsStatistics"
					})
				}
			},
			handleSelect() {
				this.showpicker = true
			},
			handleConfirm3(e,index) {
				this.defaultIndex = [index]
				this.warehouse_id = e.warehouse_id
				if(e.warehouse_name){
					if(e.warehouse_name.length > 5){
						this.ckName = e.warehouse_name.slice(0, 5) + '...'
					}else{
						this.ckName = e.warehouse_name
					}
				}
				this.params.warehouse_id = e.warehouse_id
				this.showpicker = false
				this.$nextTick(() => {
					this.getServerData()
				})
			},
			getWarehouseList() {
				warehouseList().then(res => {
					this.warehouseData = [...this.warehouseData,...res.list]
					this.getServerData()
				}).catch(err => {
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
		width: 100%;
		.content {
			padding-bottom: 20rpx;
			width: 100%;
			box-sizing: border-box;

			.buttons {
				padding: 10rpx 10rpx 0rpx 10rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				flex-wrap: wrap;
				width: 100%;
				background-color: #f8f8f8;
				box-sizing: border-box;

				.items {
					margin-bottom: 10rpx;
					display: flex;
					justify-content: center;
					align-items: center;
					width: 24%;
					height: 90rpx;
					font-size: 26rpx;
					color: #333;
					background-color: #fff;
				}
			}
			
			.tabs{
				padding: 20rpx 20rpx 0rpx;
				width: 100%;
				
				.cell {
					margin-bottom: 20rpx;
					background-color: #4a90e2;
					font-size: 26rpx;
					color: #fff;
					border-radius: 15rpx;
				
					.item1 {
						padding: 20rpx;
						display: flex;
						justify-content: space-between;
						align-items: center;
						box-sizing: border-box;
				
						.text {
							margin: 0rpx 20rpx 0rpx 0rpx;
							text-align: right;
							flex: 1;
						}
				
						.icon {
							display: flex;
							align-items: center;
							border-radius: 10rpx;
							font-size: 24rpx;
						}
					}
				}
			}
			
			.figure{
				margin-bottom: 20rpx;
				padding: 0rpx 20rpx;
				width: 100%;
				
				.echart {
					background-color: #fff;
					border-radius: 15rpx 15rpx 0rpx 0rpx;
					.title {
						padding: 20rpx 20rpx;
						display: flex;
						justify-content: space-between;
						align-items: center;
						.text{
							font-size: 26rpx;
							font-weight: 500;
						}
						.btn{
							font-size: 24rpx;
							color: #666;
						}
					}
				
					.maychar {
						width: 100%;
						height: 500rpx;
					}
				}
				
				.show {
					width: 100%;
					background-color: #fff;
					border-radius: 0rpx 0rpx 15rpx 15rpx;
					.content {
						display: flex;
						justify-content: space-between;
						flex-wrap: wrap;
				
						.item {
							padding: 20rpx;
							display: flex;
							flex-direction: column;
							justify-content: center;
							width: 50%;
							font-size: 26rpx;
							.text{
								font-size: 24rpx;
								color: #666;
							}
							.num{
								font-weight: bold;
								font-size: 28rpx;
								line-height: 70rpx;
							}
						}
						.item:nth-child(1){
							.num{
								color: #4a90e2;
							}
						}
						.item:nth-child(2){
							.num{
								color: #33335a;
							}
						}
						.item:nth-child(3){
							.num{
								color: #53af50;
							}
						}
						.item:nth-child(4){
							.num{
								color: #ff9800;
							}
						}
					}
				
					.title {
						padding: 20rpx;
						font-size: 26rpx;
						font-weight: 500;
					}
				}
			}
		}
	    .pop {
	    	padding: 50rpx 40rpx 40rpx 40rpx;
	    	width: 80vw;
	    	box-sizing: border-box;
	    
	    	.btn {
	    		display: flex;
	    		justify-content: space-around;
	    		align-items: center;
	    		margin-top: 100rpx;
	    
	    		view {
	    			padding: 10rpx 30rpx;
	    			background-color: #6cd12d;
	    			color: #fff;
	    			font-size: 26rpx;
	    			border-radius: 10rpx;
	    		}
	    	}
	    
	    	/deep/ .uni-textarea-compute {
	    		padding: 10rpx !important;
	    	}
	    	.pop_box{
	    		width: 100%;
	    		text-align: center;
				.pop_box_input{
					margin-bottom: 20rpx;
					display: flex;
					input{
						flex: 1;
						padding-left: 45rpx;
						box-sizing: border-box;
						height: 80rpx;
						border-bottom: 1rpx solid #f8f8f8;
					}
				}
	    		.title{
	    			font-size: 28rpx;
	    			font-weight: bold;
	    		}
	    		.text{
	    			margin: 40rpx 0rpx;
	    			font-size: 24rpx;
	    		}
				.tip{
					width: 100%;
					text-align: center;
					color: red;
					font-size: 24rpx;
				}
	    		.btn11{
	    			margin-top: 40rpx;
	    			width: 100%;
	    			height: 80rpx;
	    			line-height: 80rpx;
	    			text-align: center;
	    			color: #fff;
	    			background-color: #00a0ac;
	    			border-radius: 20rpx;
	    			font-size: 26rpx;
	    		}
	    	}
	    }
	    .isEmployee{
			position: relative;
			width: 100%;
			height: 80vh;
			font-size: 26rpx;
			background-color: #f8f8f8;
			.item{
				position: absolute;
				left: 50%;
				top: 45%;
				transform: translate(-50%,-50%);
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				color: #333;
			}
		}
	}
</style>