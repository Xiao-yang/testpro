<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="视频列表" :showBack="true"></bc-title>
		<view class="item" @click="handleVideo(item, index)" v-for="(item,index) in list" :key="item.id">
			<view class="title bc-line-1">
				{{item.name}}
			</view>
			<image :src="handleDetailImgUrl(item.image)" :lazy-load="true"></image>
		</view>
		<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus"></bc-loadmore>
	</view>
</template>

<script defer>
	import {
		publicStreamAdPlayList
	} from "@/api/advertisement.js"
	export default {
		data() {
			return {
				list:[],
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					keyword: "",
					screen_type: 2,
					status: 1,
					tag_list: []
				},
				loadStatus: 'loading'
			}
		},
		onLoad() {
			this.getVideoList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getVideoList()
			}, 100);
		},
		methods: {
			handleVideo(item, index){
				uni.navigateTo({
					url: `/pages/advertisement/streamDetail?id=${item.id}&page=${this.params.page}` 
				})
			},
			getVideoList(index) {
				this.loadStatus = 'loading'
				publicStreamAdPlayList(this.params).then(res => {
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
		width: 100%;
		.item{
			position: relative;
			margin-bottom: 20rpx;
			width: 100%;
			border-radius: 10rpx;
			
			.title{
				padding: 10rpx 20rpx;
				position: absolute;
				left: 0;
				bottom: 0;
				width: 100%;
			    font-size: 26rpx;	
				color: #fff;
				z-index: 99;
				background-color: rgba(255, 255, 255, 0.3);
				backdrop-filter: blur(10px);
				-webkit-backdrop-filter: blur(10px);
			}
			
			image{
				width: 100%;
				height: 300rpx;
				border-radius: 10rpx;
			}
		}
	}
</style>
