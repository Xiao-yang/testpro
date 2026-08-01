<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="帮助中心" rightBtn="" iconName="server-man" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class=""></view>
		<view class="item" @click="handleVideo(item)" v-for="(item,index) in list" :key="item.id">
			<image :src="item.pic_url" mode="aspectFill" :lazy-load="true"></image>
			<!-- <view class="title">
				使用教程{{index + 1}}
			</view> -->
		</view>
		<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus" @load="load"></bc-loadmore>
	</view>
</template>

<script defer>
	import {
		helpVideo
	} from "@/api/user.js"
	export default {
		data() {
			return {
				list:[],
				params: {
					desc: "",
					order_by: "",
					page: 1,
					size: 20,
					keyword: ""
				},
				loadStatus: 'loading'
			}
		},
		onLoad() {
			this.getHelpVideo()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getHelpVideo()
			}, 100);
		},
		methods: {
			handleVideo(item){
				uni.navigateTo({
					url: "/pages/home/video?video=" + encodeURIComponent(JSON.stringify(item))
				})
			},
			handleGo(){
				uni.navigateTo({
					url: '/pages/home/customerService'
				})
			},
			getHelpVideo(index) {
				this.loadStatus = 'loading'
				helpVideo(this.params).then(res => {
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
				}).catch(err => {
			        uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getHelpVideo()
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
    .box{
		padding: 20rpx;
		box-sizing: border-box;
		width: 100%;
		color: #333;
		overflow-y: scroll;
		.item{
			position: relative;
			margin-bottom: 20rpx;
			width: 100%;
			height: 300rpx;
			box-shadow: 0px 0px 24rpx -14rpx;
			border-radius: 20rpx;
			
			image{
				width: 100%;
				height: 100%;
				border-radius: 20rpx;
			}
			.title{
				padding: 10rpx 20rpx;
				position: absolute;
				left: 0;
				bottom: 0;
				width: 100%;
				background-color: rgba(0, 0, 0, 0.3);
				border-radius: 0rpx 0rpx 20rpx 20rpx;
				font-size: 25rpx;
				color: #fff;
			}
		}
	}
</style>
