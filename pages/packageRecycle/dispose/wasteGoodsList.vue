<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="固废列表" :showBack="true" :rightBtn="isAll ? '取消全选' : '全选'" @rightClick="handleCheckedAll"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search shape="square" v-model="params.keyword" @custom="handleSearch" @search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(110rpx)`}">
			<view class="item" v-for="(item, index) in wasteGoodsList" :key="item.id">
				<view class="title">
					<text class="bc-line-2">{{item.waste_name}}</text>
					<view>
						<image @click="handleNoCheck(item, index)" v-if="item.isChecked" style="width: 50rpx;height: 50rpx;" src="/static/icons/check.png" mode=""></image>
						<image @click="handleCheck(item, index)" v-else style="width: 50rpx;height: 50rpx;" src="/static/icons/no-check.png" mode=""></image>
					</view>
				</view>
				<view class="info">
					<view style="display: flex;">
						<view class="info_item">
							<view>形状：</view>
							<view>{{item.waste_shape}}</view>
						</view>
						<view class="info_item">
							<view>类型：</view>
							<view>{{item.waste_type}}</view>
						</view>
						<view class="info_item">
							<view>尺寸：</view>
							<view>{{item.waste_size}}</view>
						</view>
					</view>
					
					<view class="info_item">
						<view>回收数量：</view>
						<view>{{item.waste_count}} {{item.waste_count_unit}}</view>
					</view>
					<view class="info_item">
						<view>回收单价：</view>
						<view>{{item.waste_price}} 元</view>
					</view>
					<view class="info_item">
						<view>回收总价：</view>
						<view>{{item.waste_count * item.waste_price}} 元</view>
					</view>
					<view class="info_item">
						<view>创建时间：</view>
						<view>{{item.c_time}}</view>
					</view>
				</view>
			</view>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus" @load="load"></bc-loadmore>
		</view>
		<view class="btns">
		    <view class="">
		    	<text>已选：</text>
				{{checkList.length}}
		    </view>
			<view class="" @click="handleCommit">
				选好了
			</view>
		</view>
		<bc-popup :show="showPop" mode="bottom" :round="10" @close="showPop = false">
			<view class="pop_btn">
				<view class="pop_btn_item" @click="handleSelect('农膜',2)">
					<view class="img">
						<image src="../../../static/images/xs.png" mode=""></image>
					</view>
					农膜
				</view>
				<view class="pop_btn_item" @click="handleSelect('肥料',3)">
					<view class="img">
						<image src="../../../static/images/jh.png" mode=""></image>
					</view>
					肥料
				</view>
				<view class="pop_btn_item" @click="handleSelect('其他',4)">
					<view class="img">
						<image src="../../../static/images/jh.png" mode=""></image>
					</view>
					其他
				</view>
			</view>
		</bc-popup>
	</view>
</template>

<script defer>
	import {
		wasteGoodsList
	} from '@/api/packageRecycle.js'
	export default {
		data() {
			return {
				showPop: false,
				loadStatus: 'loading',
				statusBarHeight: 0,
				// 导航栏高度
				navBarHeight: 90,
				params: {
					keyword: "",
					desc: "",
					order_by: "",
					page: 1,
					size: 20,
					recycle_status: 1
				},
				wasteGoodsList:[],
				checkList: [],
				timer: null,
				selectArr: [],
				isAll: false
			};
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			if(options.selectArr){
				this.selectArr = JSON.parse(decodeURIComponent(options.selectArr))
			}
			this.getWasteGoodsList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getWasteGoodsList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getWasteGoodsList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			handleCheckedAll(){
				if(this.isAll){ // 取消全选
				    this.wasteGoodsList.forEach(item => item.isChecked = false)
				    this.checkList = []
					this.isAll = false
				}else{ // 全选
					this.wasteGoodsList.forEach(item => item.isChecked = true)
					this.checkList = JSON.parse(JSON.stringify(this.wasteGoodsList))
					this.isAll = true
				}
			},
			handleCommit(){
				var pages = getCurrentPages();
				var prevPage = pages[pages.length - 2]; //上一个页面
				prevPage.$vm.checkedData(this.checkList); // sendValue是A页面自定义的方法
				// uni.setStorageSync('checkedData', this.checkList)
				uni.navigateBack()
			},
			// handleChange(e){
			// 	clearTimeout(this.timer)
			// 	this.timer = setTimeout(() =>{
			// 		this.params.page = 1
			// 		this.getWasteGoodsList()
			// 	},300)
			// },
			handleSearch(){
				this.params.page = 1
				this.wasteGoodsList = []
				this.checkList = []
				this.isAll = false
				this.getWasteGoodsList()
			},
			handleCheck(val, index){
				this.wasteGoodsList[index].isChecked = true
				this.$forceUpdate()
				val.waste_total_price = val.waste_count * val.waste_price
				this.checkList.push(val)
				// 全选
				if(this.checkList.length === this.wasteGoodsList.length){
					this.isAll = true
				}
			},
			handleNoCheck(val, index){
				this.wasteGoodsList[index].isChecked = false
				this.$forceUpdate()
				let Index = this.checkList.findIndex(item => item.id === val.id)
				if(Index !== -1){
					this.checkList.splice(Index,1)
				}
				// 取消全选
				this.isAll = false
			},
			getWasteGoodsList() {
				this.loadStatus = 'loading'
				wasteGoodsList(this.params).then(res => {
					if (this.params.page == 1) {
						this.wasteGoodsList = res.list
					} else {
						this.wasteGoodsList = [...this.wasteGoodsList, ...res.list]
					}
					if (this.wasteGoodsList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.wasteGoodsList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					// 用于删除已选的值
					if(this.selectArr.length > 0){
						this.selectArr.forEach(item =>{
							let Index = this.wasteGoodsList.findIndex(item1 => item1.id === item)
							if(Index !== -1){
								this.wasteGoodsList.splice(Index,1)
							}
						})
					}
					// 遍历数组，将已选的值打勾
					if(this.checkList.length > 0){
						this.checkList.forEach(item =>{
							let Index = this.wasteGoodsList.findIndex(item1 => item1.id === item.id)
							if(Index !== -1){
								this.wasteGoodsList[Index].isChecked = true
							}
						})
					}
					// 判断是否为全选状态，全选状态将新拿的值全选中
					if(this.isAll){
						this.wasteGoodsList.forEach(item => item.isChecked = true)
						this.checkList = JSON.parse(JSON.stringify(this.wasteGoodsList))
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getWasteGoodsList()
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
		height: 100vh;
        .select{
        	padding: 0rpx 20rpx;
        	box-sizing: border-box;
        	display: flex;
        	align-items: center;
        	justify-content: center;
        	position: fixed;
        	left: 0;
        	top: 0;
        	width: 100%;
        	height: 90rpx;
        	box-sizing: border-box;
        	background-color: #fff;
        	z-index: 99;
        }
		.content {
			padding: 20rpx;
			width: 100%;
			.item {
				margin-bottom: 20rpx;
				padding: 20rpx 25rpx;
				width: 100%;
				color: #333;
				background-color: #fff;
				border-radius: 20rpx;
				// border: 1rpx solid #a8a7a8;
				.title{
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 15rpx;
					font-size: 28rpx;
					padding-bottom: 10rpx;
					border-bottom: 1rpx solid #f8f8f8;
					text{
						flex: 1;
					}
					view{
						margin-left: 50rpx;
						display: flex;
						align-items: center;
						font-size: 25rpx;
						color: #92959b;
						/deep/ .u-icon{
							margin-top: 8rpx;
							margin-left: 5rpx;
						}
					}
				}
			
				.info {
					padding: 0rpx 10rpx;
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
					}
				}
			}
		}
		.btns {
			display: flex;
			align-items: center;
			justify-content: center;
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 120rpx;
			
			view:nth-child(1) {
				padding-left: 30rpx;
				width: 70%;
				height: 90rpx;
				line-height: 90rpx;
				background-color: #000;
				color: #fff;
				font-size: 26rpx;
				border-radius: 45rpx 0rpx 0rpx 45rpx;
			}
		
			view:nth-child(2) {
				width: 25%;
				height: 90rpx;
				line-height: 90rpx;
				text-align: center;
				background-color: #eead1a;
				color: #fff;
				font-size: 26rpx;
				border-radius: 0rpx 45rpx 45rpx 0rpx;
			}
		}
	    .pop_btn {
	    	display: flex;
	    	align-items: center;
	    	justify-content: space-around;
	    	padding: 10rpx 30rpx 30rpx;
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
	    			width: 100rpx;
	    			height: 100rpx;
	    
	    			image {
	    				width: 100rpx;
	    				height: 100rpx;
	    			}
	    		}
	    	}
	    }
	}
</style>