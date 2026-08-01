<template>
	<view class="box">
		<view class="top" :style="{ 
				'paddingTop': statusBarHeight + 'px',
				'height': (statusBarHeight + 44) + 'px'}">
			<!-- <view class="left"></view> -->
			<view class="center">
				<u-tabs :activeStyle="{
					color: '#18161c',
					fontWeight: '500',
					fontSize: '30rpx'
				}" :inactiveStyle="{
					color: '#686868',
					fontWeight: '500',
					fontSize: '30rpx'
				}" ref="scrollContainer" :class="['tabs',  tabsFill ? 'fill' : '']" keyName="title" lineWidth="60rpx" lineColor="#18161c" :current="current" :list="tabList" @click="handleClickTab"></u-tabs>
			</view>
			<view class="right" @click="handleGo" v-if="isPDA">
				<u-icon name="plus" color="#18161c" size="38rpx" bold></u-icon>
			</view>
		</view>
		<!-- 占位dom -->
		<view :style="{'paddingTop': statusBarHeight + 'px', 'height': (statusBarHeight + 44) + 'px'}"></view>
		<view class="content">
			<view :class="[item.adName ? 'adClass' : 'item']" v-for="item in list" :key="item.id">
				<view v-if="item.adName">
					<ad style="margin-bottom: 20rpx;" adpid="1411740958" @load="onload" @close="onclose" @error="onerror"></ad>
				</view>
				<view v-else @click="handleDetail(item)">
					<view class="image">
						<image v-if="item.video_image" :src="handleDetailImgUrl(item.video_image)" mode="aspectFill"></image>
						<image v-else src="/static/images/status/noimg.png" mode="aspectFill"></image>
					</view>
					<view class="info">
						<view class="title bc-line-2">
							{{item.title}}
						</view>
						<view class="desc bc-line-1">
							{{item.video_note}}
						</view>
					</view>
					<view class="tip" v-if="item.short_type === 1">
						<image src="/static/play.png" mode=""></image>
					</view>
				</view>
			</view>
		</view>
		<bc-loadmore :status="loadStatus"></bc-loadmore>
		<!-- <view class="AD">
			<ad adpid="1411740958" @load="onload" @close="onclose" @error="onerror"></ad>
		</view> -->
	</view>
</template>

<script>
	import { shortVideoListView, shortVideoClassificationList } from '@/api/advertisement.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				loadStatus: 'loading',
				list: [],
				params: {
					desc: "yes",
					key_word: "",
					order_by: "id",
					page: 1,
					size: 10,
					keyword: "",
					classification_id: "",
					platform: 1
				},
				isHide: false,
				tabList: [],
				current: 0,
				tabsFill: false
			}
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.handleGetTab()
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
		},
		onShow() {
			// 进入页面后刷新isHide用于判断点击tabbar按钮是否要刷新视频
			setTimeout(() =>{
				this.isHide = true
			},500)
		},
		onHide() {
			this.isHide = false
		},
		onTabItemTap(e){
			// 点击tabbar按钮刷新视频
			if(e.pagePath === 'pages/advertisement/showList' && this.isHide){
				uni.pageScrollTo({
					scrollTop: 0,
					duration: 300
				});
			}
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.handleGetList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.list = []
				this.$nextTick(() =>{
					this.handleGetList()
				})
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			onload(e) {
			  console.log(e,"onload");
			},
			onclose(e) {
			  console.log("onclose: " + e.detail);
			},
			onerror(e) {
			  console.log("onerror: " + e.detail.errCode + " message:: " + e.detail.errMsg);
			},
			handleDetail(item){
				if(item.short_type === 1){ // 视频
					uni.navigateTo({
						url: '/pages/advertisement/index?id=' + item.id
					})
				}else{
					uni.navigateTo({
						url: '/pages/advertisement/article?id=' + item.id
					})
				}
			},
			handleGo(){
				uni.navigateTo({
					url: "/pages/advertisement/shortVideoList"
				})
			},
			handleClickTab(e){
				if(e.title === '推荐'){
					this.params.classification_id = ''
				}else{
					this.params.classification_id = e.id
				}
				this.params.page = 1
				this.list = []
				this.$nextTick(() =>{
					this.handleGetList()
				})
			},
			handleGetList(){
				this.loadStatus = 'loading';
				shortVideoListView(this.params).then(res=>{
					if (this.params.page == 1) {
						this.list = res.list
					} else {
						this.list = [...this.list, ...res.list]
					}
					if (this.list.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.list.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					// 让文章类型把第一张图当封面
					this.list.forEach((item =>{
						if(item.short_type === 2){
							item.video_image = item.img_list[0]
						}
					}))
					
					if(this.list.length > 0){
						this.list.push({
							id: 'ad' + Date.now(),
							adName: '广告'
						})
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			handleGetTab(){
				shortVideoClassificationList({
					hide_status: 1,
					desc: '111',
					order_by: 'priority',
					page: 1,
					size: 10000,
			        platform: 1
				}).then(res=>{
					this.tabList = res.list.reverse()
					this.current = this.tabList.length - 1
					this.handleGetList()
					
					let centerWidth = ''
					const query = uni.createSelectorQuery().in(this);
					query.select('.center').boundingClientRect(rect => {
						if (rect) {
							centerWidth = rect.width
						}
					}).exec();
					this.$nextTick(() => {
						const query = uni.createSelectorQuery().in(this);
						query.select('.tabs').boundingClientRect(rect => {
							if (rect) {
								this.tabsFill = rect.width > centerWidth ? true : false
								const container = this.$refs.scrollContainer;
								if (container) {
								    container.scrollLeft = rect.width - centerWidth;
								}
							}
						}).exec();
					})
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style>
	page{
		background-color: #ededed;
	}
</style>
<style lang="scss" scoped>
    .box{
		padding: 15rpx;
		.top{
			position: fixed;
			top: 0;
			left: 0;
			width: 100%;
			background-color: #fff;
			border-bottom: 1rpx solid #f8f8f8;
			z-index: 9;
			
			display: flex;
			align-items: center;
			
			.left{
				padding: 0rpx 20rpx;
			}
			.center{
				margin-right: 20rpx;
				display: flex;
				justify-content: flex-end;
				flex: 1;
			}
			.right{
				padding: 0rpx 20rpx 0rpx 0rpx;
				background-color: #fff;
			}
			
			.fill{
				width: 100%;
			}
			/deep/ .u-tabs{
				overflow-x: scroll;
			}
			/deep/ .u-tabs__wrapper__nav{
				// justify-content: flex-end;
			}
		}
		
		.content {
			display: flex;
			flex-wrap: wrap;
			justify-content: space-between;
		
			.adClass{
				width: calc(100vw - 40rpx) !important;
			}
		
			.item {
				position: relative;
				width: 47vw;
				margin-bottom: 15rpx;
				border-radius: 10rpx;
		
				.image {
					width: 47vw;
					height: 70vw;
					image{
						width: 47vw;
						height: 70vw;
						border-radius: 10rpx 10rpx 0rpx 0rpx;
					}
				}
		
				.info {
					padding: 10rpx;
					display: flex;
					flex-direction: column;
					justify-content: space-between;
					height: 130rpx;
					background-color: #fff;
					border-radius: 0rpx 0rpx 10rpx 10rpx;
					.title{
						font-size: 24rpx;
						font-weight: 500;
						color: #333;
					}
					.desc{
						margin-top: 5rpx;
						font-size: 18rpx;
						color: #666;
					}
				}
				.tip{
					position: absolute;
					top: 15rpx;
					right: 15rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					background-color: rgba(0, 0, 0, .35);
					border-radius: 50%;
					width: 45rpx;
					height: 45rpx;
					image{
						margin-left: 5rpx;
						width: 20rpx;
						height: 20rpx;
					}
				}
			}
		}
		
		// .AD{
		// 	position: fixed;
		// 	bottom: 0;
		// 	left: 0;
		// 	width: 100vw;
		// }
	}
</style>