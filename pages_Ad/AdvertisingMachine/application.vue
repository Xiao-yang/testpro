<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="add_content">
		<bc-title title="广告管理" :showBack="true"></bc-title>
		<!-- <view class="main" v-if="!isShowSet && showBlock">
			<view class="main_item" @click="handleDevicePlayAd">
				<view class="title">
					播放列表
				</view>
			</view>
			<view class="main_item" @click="handleStateAd">
				<view class="title">
					设备状态
				</view>
			</view>
			<view class="main_item" @click="handleProfitAd">
				<view class="title">
					收益管理
				</view>
			</view>
		</view> -->
		<!-- 设置列表 -->
		<view class="main">
			<view class="main_item" @click="handleProfitAd">
				<view class="title">
					广告设备管理
				</view>
			</view>
			<view class="main_item" @click="handleAdvertisement">
				<view class="title">
					广告列表
				</view>
			</view>
			<view class="main_item" @click="handleStreamAd">
				<view class="title">
					广告流播放列表
				</view>
			</view>
			<view class="main_item" @click="handleResourceAd">
				<view class="title">
					资源列表
				</view>
			</view>
			<view class="main_item" @click="handleRquipment">
				<view class="title">
					多设备设置
				</view>
			</view>
			<view class="main_item" @click="handleDevicePlayAd">
				<view class="title">
					播放列表
				</view>
			</view>
			<view class="main_item" @click="handleStateAd">
				<view class="title">
					设备状态
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data(){
			return{
				isShowSet :false,
				showBlock:true,
				AppId:''
				
			}
		},
		onLoad(options) {
			 // 从 URL 参数中获取 id 和 company_id
			 console.log(options);
			 if(options.name){
				 uni.setNavigationBarTitle({
				 	title:options.name
				 })
			 }
			 if(options.id){
				 this.AppId = options.id
			 }
			 if(options.isShowSet){
				this.isShowSet = true;
			 }else{
				 this.showBlock = true;
			 }
		},
		methods:{
			handleDevicePlayAd(){
				uni.navigateTo({
					url:'./devicePlay/List?id='+this.AppId
				})
			},
			handleStateAd(){
				uni.navigateTo({
					url:'./deviceStatus/List?id='+this.AppId
				})
			},
			handleProfitAd(){
				uni.navigateTo({
					url:'/pages_Ad/AdvertisingMachine/index'
				})
				// uni.showToast({
				// 	icon:'none',
				// 	title:'功能开发中...'
				// })
			},
			handleStreamAd(){
				uni.navigateTo({
					url:'./stream/List'
				})
			},
			handleAdvertisement(){
				console.log('222');
				uni.navigateTo({
					url:'./advertisement/List'
				})
			},
			handleResourceAd(){
				uni.navigateTo({
					url:'./resource/List'
				})
			},
			handleRquipment(){
				uni.navigateTo({
					url:'./equipment/index'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.add_content{
		width: 100%;
		background-color: #f1f1f1;
		min-height: 100vh;
	}
	page{
		background-color: #f1f1f1;
	}
.main {
	display: flex;
  flex-wrap: wrap;
  justify-content: space-between; /* 让每行两个正方形之间的间距均匀 */
  padding: 20rpx 20rpx; /* 设置左右内间距 */
  // margin-top:20rpx;
  .main_item {
		display: flex;
		align-items: center;
		flex-direction: column;
		width: calc(50% - 10rpx); /* 计算每个正方形的宽度为屏幕宽度的一半减去间距 */
		height: 200rpx; /* 计算每个正方形的高度为宽度的50%减去间距 */
		margin-bottom: 20rpx; /* 下方间距 */
		border-radius: 10rpx;
		box-sizing: border-box; /* 确保 padding 不会影响宽度 */
		line-height: 200rpx;
		background-color: #fff;
		font-size: 30rpx;
		// background-image: url(https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/2febed54a95e45068a2a5ac390a4f3fc.png);
		// background-size: cover; /* 背景图片尺寸为覆盖 */
		// background-repeat: no-repeat; /* 不重复背景图片 */
		.title{
			// font-weight: 700;
			font-size: 30rpx;
		}
  }
}




</style>