<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="宝乡通视频展示" :showBack="true"></bc-title>
		<view class="content">
			<view class="video">
				<view class="loading" v-if="!playData.resource_url">
					<image src="/static/icons/pause.png" mode=""></image>
				</view>
				<video 
				    v-else
				    :src="playData.resource_url"
					id="myVideo"
				    style="width: 100vw;height: 430rpx;">
				</video>
			</view>
			<view class="info">
				<view class="title">
				    <view class="">
				    	当前播放：
				    </view>
					<view style="flex: 1;">
						{{playData.name}}
					</view>
				</view>
			</view>
			<view class="list">
				<view class="count">
					<view class="">
						选集
					</view>
					<view style="display: flex;align-items: center;font-size: 26rpx;" @click="handleClick">
						<text>共{{videoList.length}}集</text>
						 <u-icon v-if="videoList.length > 3" :class="[isChange ? 'rotate-90' : 'rotate-0']"  name="arrow-right" color="#333" size="30rpx"></u-icon>
					</view>
				</view>
				<view :class="[isChange ? 'list_box2' : 'list_box1']" :style="{height: isChange ? `calc(100vh - 630rpx - ${statusBarHeight + 44}px)` : ''}">
					<view class="item" v-for="(item, index) in videoList" :key="item.stream_ad_id" @click="handleChange(item, index)">
						<view class="img">
							<image v-if="item.image" :src="handleImgUrl(item.image)" mode=""></image>
							<image v-else src="/static/images/status/noimg.png" mode=""></image>
						</view>
						<view class="text bc-line-1">
							{{item.name}}
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		publicStreamAdPlayList
	} from "@/api/advertisement.js"
	export default {
		data() {
			return {
				statusBarHeight: 0,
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
				listId: '',
				playData: {
					resource_url: ''
				},
				playIndex: '',
				videoList: [],
				videoContext: null,
				isChange: false
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.listId = options.id
			this.params.page = options.page
			this.getVideoList()
		},
		methods: {
			handleChange(item, index){
				this.playData = item
				this.playIndex = index
				this.$nextTick(() =>{
					this.videoContext.play()
				})
			},
			handleClick(){
				if(this.videoList.length <= 3) return
				this.isChange = !this.isChange
			},
			getVideoList() {
				publicStreamAdPlayList(this.params).then(res => {
					this.list = res.list.filter(item => item.id == this.listId)
					this.videoList = this.list[0].adv_list
					
					this.videoContext = uni.createVideoContext('myVideo')
					this.playIndex = 0
					this.playData = this.videoList[0]
					this.$nextTick(() =>{
						this.videoContext.play()
					})
				}).catch(err => {
			        uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
    .box{
		width: 100%;
		.content{
			width: 100%;
			.video{
				width: 100%;
				.loading{
					display: flex;
					align-items: center;
					justify-content: center;
					width: 100%;
					height: 430rpx;
					background-color: #000;
					image{
						width: 80rpx;
						height: 80rpx;
					}
				}
			}
			.info{
				padding: 20rpx;
				width: 100%;
				height: 100rpx;
				border-bottom: 1rpx solid #f8f8f8;
				.title{
					display: flex;
					width: 100%;
					font-size: 25rpx;
					color: #666;
				}
			}
			.list{
				padding: 0rpx 20rpx 0rpx;
				width: 100%;
				font-size: 25rpx;
				.count{
					padding: 30rpx 0rpx 10rpx;
					display: flex;
					justify-content: space-between;
					height: 90rpx;
				}
				.list_box1{
					display: flex;
					align-items: center;
					width: 100%;
					overflow-x: scroll;
					.item{
						margin-right: 20rpx;
						width: 38%;
						flex-shrink: 0;
						.img{
							width: 100%;
							image{
								width: 100%;
								height: 170rpx;
								border-radius: 10rpx;
								vertical-align: bottom;
							}
						}
						.text{
							color: #666;
							font-size: 24rpx;
						}
					}
				}
				.list_box2{
					display: flex;
					align-items: center;
					flex-wrap: wrap;
					width: 100%;
					overflow-y: scroll;
					.item{
						margin-bottom: 20rpx;
						padding: 0rpx 10rpx;
						width: 33%;
						flex-shrink: 0;
						.img{
							width: 100%;
							image{
								width: 100%;
								height: 145rpx;
								border-radius: 10rpx;
							}
						}
						.text{
							color: #666;
							font-size: 22rpx;
						}
					}
				}
				.rotate-90 {
				  transform: rotate(90deg);
				  transition: .3s;
				}
				.rotate-0 {
				  transform: rotate(0deg);
				  transition: .3s;
				}
			}
		}
	}
</style>
