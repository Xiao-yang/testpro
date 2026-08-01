<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="content">
		<bc-title title="云打印" :showBack="true"></bc-title>
		<view class="box" v-if="cloudList.length <= 0">
			<view class="img">
				<image src="../../static/images/my/goods_detail_no.png" mode=""></image>
			</view>
			<view class="text">
				云打印列表为空
			</view>
		</view>
		<view class="list"  v-if="cloudList.length > 0">
			<view class="tip">
				搜索到的附近云打印(点击连接)
			</view>
			<view v-for="(item) in cloudList" :key="item.device_hash" @tap="bindViewTap(item)">
				<view class="item">
					<image v-if="hashData && hashData.device_hash === item.device_hash" class="image2" src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20235026/16957146424494972609" mode=""></image>
					<view class="deviceId block">{{item.device_hash}}</view>
					<view class="name block">{{item.device_name}}</view>
				</view>
			</view>
		</view>
		<view class="next" v-if="hashData.device_hash" @click="handleNext">
			下一步
		</view>
		<bc-popup :show="show" mode="bottom" :round="20"  @close="show = false">
			<view class="pop">
				<view class="info">
					<view class="name">
						<view class="title">
							设备名称:
						</view>
						<view class="text1">
							{{printData.device_name ? printData.device_name : ''}}
						</view>
					</view>
					<view class="name">
						<view class="title">
							设备hash:
						</view>
						<view class="text1">
							{{printData.device_hash ? printData.device_hash : ''}}
						</view>
					</view>
					<view class="name">
						<view class="title">
							订单ID:
						</view>
						<view class="text1">
							{{this.orderData.order_id ? this.orderData.order_id : ''}}
						</view>
					</view>
				</view>
				<view class="btn" @tap="handleStart">
					创建任务
				</view>
			</view>
		</bc-popup>
	</view>
</template>

<script defer>
	import { cloudPrintList, cloudPrintTaskCreate } from "@/api/print.js"
	export default {
		data() {
			return {
				cloudList: [],
				list1: [],
				orderData: {},
				type: '',
				goodsData: {},
				show: false,
				printData: {},
				params: {
                    device_hash: "",
                    order_id: ""
                },
				hashData: {}
			};
		},
		onLoad(options) {
			// 打印标签
			if(options.goodsObj){
				this.goodsData = JSON.parse(decodeURIComponent(options.goodsObj.replace(/%/g, '%25')))
			}else{
			    this.type = options.type
			    this.orderData = JSON.parse(decodeURIComponent(options.order.replace(/%/g, '%25')))
			}
			this.getCloudPrintList()
		},
		methods: {
			handleNext(){
				this.printData = this.hashData
				// this.handleStart()
				this.show = true
			},
			handleStart(){
				if(this.printData.device_hash){
					this.params.device_hash = this.printData.device_hash
					this.params.order_id = this.orderData.order_id
					uni.showLoading({
						title: '创建中'
					})
					cloudPrintTaskCreate(this.params).then(res =>{
						uni.hideLoading()
						uni.$u.toast('创建成功');
						this.show = false
						uni.setStorageSync('hashData', this.printData)
						setTimeout(() =>{
							uni.navigateBack({
								delta: 2
							})
						},500)
					}).catch(err =>{
						uni.hideLoading()
						uni.$u.toast(err.msg);
					})
				}else{
					uni.$u.toast('获取设备信息失败');
				}
			},
			bindViewTap(item){
				this.show = true
				this.printData = item
				this.hashData = item
			},
			getCloudPrintList(){
				cloudPrintList().then(res =>{
					this.cloudList = res
					// 判断是否存在之前打印过的device_hash
					if(uni.getStorageSync('hashData') && this.cloudList.length > 0){
						let Index = this.cloudList.findIndex(item => item.device_hash === uni.getStorageSync('hashData').device_hash)
						if(Index !== -1){
							this.hashData = uni.getStorageSync('hashData')
						}
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style lang="less">
	.content{
		.box{
			padding: 50rpx 0rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			box-sizing: border-box;
			border-top: 1rpx solid #f8f8f8;
			.img{
				image{
					width: 400rpx;
					height: 350rpx;
				}
			}
			.text{
				font-size: 26rpx;
				color: #666;
			}
		}
		.list{
			padding-bottom: 280rpx;
			box-sizing: border-box;
			.tip{
				padding: 10rpx 20rpx;
				color: #666;
				font-size: 24rpx;
				box-sizing: border-box;
				border-top: 1rpx solid #f8f8f8;
			}
			.btn {
				margin-top: 50rpx;
				height: 40px;
				width: 600rpx;
				line-height: 40px;
				font-size: 25rpx;
			}
			
			.item {
				position: relative;
				display: block;
				font-family: Arial, Helvetica, sans-serif;
				font-size: 14px;
				margin: 0 30px;
				margin-top: 10px;
				background-color: rgba(47, 119, 241, .8);
				border-radius: 5px;
				border-bottom: 2px solid #6ec6f9;
				.image2{
					position: absolute;
					right: -20rpx;
					top: -20rpx;
					width: 80rpx;
					height: 80rpx;
				}
			}
			
			.block {
				display: block;
				color: #ffffff;
				padding: 5px;
			}
		}
		.next{
			position: fixed;
			left: 50%;
			bottom: 0;
			transform: translate(-50%,0);
			background-color: #68baea;
			color: #fff;
			font-size: 26rpx;
			width: 100%;
			height: 88rpx;
			text-align: center;
			line-height: 88rpx;
		}
		.pop{
			padding: 60rpx 30rpx 60rpx 50rpx;
			box-sizing: border-box;
			.info{
				font-size: 26rpx;
				color: #333;
				.name{
					margin-bottom: 25rpx;
					display: flex;
					.title{
						width: 200rpx;
						font-size: 28rpx;
						flex-shrink: 0; 
					}
					.text1{
						width: calc(100vw - 300rpx);
						word-wrap: break-word;
						overflow-wrap: break-word;
					}
				}
			}
			.btn{
				margin: 0 auto;
				margin-top: 60rpx;
				width: 70%;
				height: 100rpx;
				border-radius: 30rpx;
				font-size: 26rpx;
				text-align: center;
				line-height: 100rpx;
				background-color: #68BAEA;
				color: #fff;
			}
		}
	}
</style>