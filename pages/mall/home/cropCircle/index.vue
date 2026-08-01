<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="作物圈" :showBack="true" bgColor="#00a0ac" color1="#fff" color2="#fff" :border="false"></bc-title>
		<view class="header">
			<view class="search">
				<view class="search_box">
					<u-search height="60rpx" bgColor="#fff" placeholder="请输入" @search="handleSearch" :showAction="false" v-model="keywords"></u-search>
					<view class="search_btn" @click="handleSearch">
						搜索
					</view>
				</view>
			</view>
			<view class="tab">
				<view class="tab_list" v-if="showTab">
					<view class="left" @click="showTab = false">
						<text>作物</text>
						<u-icon name="arrow-down" color="#333" size="20rpx"></u-icon>
					</view>
					<view class="center">
						<view :class="['item', classifyIndex1 === index ? 'active_all' : '']" v-for="(item, index) in secondList" :key="item.id" @click.stop="handleClickClassify2(item, index)">
							{{item.name}}
						</view>
					</view>
					<view class="right" @click="showTab = false">
						<u-icon name="list-dot" color="#333" size="45rpx"></u-icon>
					</view>
				</view>
				<view class="tab_all" v-else :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 80rpx)`}" @click="showTab = true">
					<view class="title">
						全部分类
					</view>
					<view class="tab_all_item">
						<view :class="['item', classifyIndex1 === index ? 'active_all' : '']" v-for="(item, index) in secondList" :key="item.id" @click.stop="handleClickClassify2(item, index)">
							{{item.name}}
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="content">
			<view class="left" :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 160rpx)`}">
				<view :class="['left_item', classifyIndex === index ? 'left_active' : '']" v-for="(item, index) in firstList" :key="item.id" @click="handleClickClassify(item, index)">
					{{item.name}}
				</view>
			</view>
			<view class="right" :style="{height: `calc(100vh - ${statusBarHeight + 44}px - 160rpx)`}">
				<view class="right_box">
					<view class="item" v-for="(item, index) in threeList" :key="item.id" @click="handleGo(item)">
						<view class="img">
							<image :src="item.images" mode=""></image>
						</view>
						<view class="info">
							{{item.name}}
						</view>
					</view>
				</view>
				<bc-loadmore :status="loadStatus"></bc-loadmore>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		cropCirclePlantList,
		cropCircleLinkageListView,
		dotLogListCreate
	} from '@/api/mall.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				showTab: true,
				classifyIndex: 0,
				classifyIndex1: 0,
				firstList: [],
				secondList: [],
				threeList: [],
				loadStatus: 'loading',
				keywords: '',
				enterTime: '',
				outTime: '',
				stayTime: '',
				dotId: '',
				activityId: ''
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.activityId = options.id
			this.getFirstList()
			this.handleCreatedLog(1)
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
		methods: {
			handleSearch(){
				cropCirclePlantList({
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					key_words: this.keywords
				}).then(res => {
					if(res.list <= 0){
						uni.$u.toast('暂无该作物信息');
						return
					}
					// 搜索结果默认拿第一个数据去回显
					let data = res.list[0]
					let Index1 = this.firstList.findIndex(item => item.id === data.crop_circle_classification.id)
					if(Index1 !== -1){
						let Index2 = this.firstList[Index1].child.findIndex(item => item.id === data.id)
						this.handleClickClassify(null, Index1,Index2)
						console.log(Index1, Index2);
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			handleClickClassify(item, index, pIndex){
				this.classifyIndex = index
				if(pIndex){
					this.classifyIndex1 = pIndex
				}else{
					this.classifyIndex1 = 0
				}
				this.secondList = this.firstList[index].child
				if(this.secondList.length > 0){
					this.threeList = this.secondList[this.classifyIndex1].child
				}else{
					this.threeList = []
				}
				
				if(this.threeList.length > 0){
					this.loadStatus = 'nomore'
				}else{
					this.loadStatus = 'empty';
				}
			},
			handleClickClassify2(item, index){
				this.showTab = true
				this.classifyIndex1 = index
				this.threeList = this.secondList[index].child
				if(this.threeList.length > 0){
					this.loadStatus = 'nomore'
				}else{
					this.loadStatus = 'empty';
				}
			},
			handleGo(item){
				uni.navigateTo({
					url: "/pages/mall/home/cropCircle/detail",
					success: function(res) {
					    res.eventChannel.emit('cropCircleDetail', item)
					}
				})
			},
			getFirstList(){
				cropCircleLinkageListView({
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 1000,
					key_words: "",
					depth: 0
				}).then(res => {
					this.firstList = res
					if(this.firstList.length > 0){
						this.secondList = this.firstList[0].child
						if(this.secondList.length > 0){
							this.threeList = this.secondList[0].child
						}
					}
					
					if(this.threeList.length > 0){
						this.loadStatus = 'nomore'
					}else{
						this.loadStatus = 'empty';
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			handleCreatedLog(time){
				dotLogListCreate({
					dot_id: this.dotId,
					order_id: '',
					goods_id: '',
					activity_id: this.activityId,
					dot_type: 4,
					path: this.$mp.page.route,
					context: '作物圈活动页面',
					hold_time: Number(time)
				}).then(res => {
					this.dotId = res.dot_id
				})
			}
		}
	}
</script>
<style>
	page {
		background-color: #f0f3f8;
	}
</style>
<style lang="scss" scoped>
	.box{
		.header{
			width: 100%;
			height: 160rpx;
			.search{
				padding: 0rpx 20rpx;
				display: flex;
				align-items: center;
				height: 80rpx;
				background-color: #00a0ac;
				
				.search_box{
					padding: 0rpx 10rpx;
					display: flex;
					align-items: center;
					width: 100%;
					background-color: #fff;
					border-radius: 30rpx;
					
					.search_btn{
						padding: 0rpx 30rpx;
						height: 50rpx;
						line-height: 50rpx;
						background-color: #ffd34e;
						color: #333;
						font-size: 24rpx;
						border-radius: 30rpx;
					}
				}
			}
		    
			.tab{
				position: relative;
				height: 80rpx;
				font-size: 25rpx;
				background-color: #fff;
				border-bottom: 1rpx solid #f5f5f5;
				.tab_list{
					display: flex;
					align-items: center;
					.left{
						display: flex;
						align-items: center;
						justify-content: center;
						width: 25vw;
						height: 80rpx;
					}
					.center{
						display: flex;
						align-items: center;
						overflow-x: scroll;
						height: 80rpx;
						flex: 1;
						.item{
							margin-right: 35rpx;
							flex-shrink:0;
							font-size: 24rpx;
						}
					}
					.right{
						padding: 0rpx 10rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						height: 80rpx;
					}
				}
				.tab_all{
					position: absolute;
					top: 0;
					left: 0;
					width: 100%;
					background-color: rgba(0, 0, 0, .5);
					z-index: 9;
					
					.title{
						padding: 20rpx;
						width: 100%;
						background-color: #fff;
						color: #000;
						font-weight: bold;
					}
					.tab_all_item{
						padding: 0rpx 20rpx 20rpx;
						display: flex;
						align-items: center;
						flex-wrap: wrap;
						background-color: #fff;
						border-radius: 0rpx 0rpx 20rpx 20rpx;
						
						.item{
							padding: 0rpx 30rpx;
							margin-bottom: 30rpx;
							min-width: 20%;
							text-align: center;
						}
					}
				}
				.active_all{
					color: #00a0ac;
					font-weight: bold;
				}
			}
		}
		
		.content{
			display: flex;
			width: 100%;
			.left{
				width: 25vw;
				overflow-y: scroll;
				background-color: #f3f4f6;
				.left_item{
					padding: 45rpx 10rpx;
					width: 100%;
					text-align: center;
					font-size: 22rpx;
				}
				.left_active{
					color: #00a0ac;
					background-color: #fff;
				}
			}
			.right{
				width: 75vw;
				background-color: #fff;
				overflow-y: scroll;
				.right_box{
					padding: 20rpx 60rpx;
					display: flex;
					justify-content: space-between;
					flex-wrap: wrap;
					
					.item{
						margin-bottom: 30rpx;
						padding: 20rpx 5rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						flex-direction: column;
						width: 44%;
						border: 1rpx solid #e7e7e7;
						border-radius: 20rpx;
						flex-shrink:0;
						.img{
							image{
								width: 120rpx;
								height: 120rpx;
							}
						}
						.info{
							margin-top: 20rpx;
							font-size: 24rpx;
							text-align: center;
						}
					}
				}
			}
		}
	}
</style>
