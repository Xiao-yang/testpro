<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="pop">
	    <view class="box">
	    	<view class="title">
	    		请选择你要的操作
	    	</view>
			<view class="btn" v-if="showList.length > 0">
				<view class="item" @click="handleClick(1)" v-if="showList.find(item => item==='one')">
					<image src="/static/images/xs.png" mode=""></image>
					<view class="">
						进货
					</view>
				</view>
				<view class="item" @click="handleClick(2)" v-if="showList.find(item => item==='two')">
					<image src="/static/images/jh.png" mode=""></image>
					<view class="">
						销售
					</view>
				</view>
				<view class="item" @click="handleClick(3)" v-if="showList.find(item => item==='three')">
					<image src="/static/images/ck.png" mode=""></image>
					<view class="">
						盘点
					</view>
				</view>
			</view>
			<view class="btn" v-else>
				<view class="item" @click="handleClick(1)">
					<image src="/static/images/xs.png" mode=""></image>
					<view class="">
						进货
					</view>
				</view>
				<view class="item" @click="handleClick(2)">
					<image src="/static/images/jh.png" mode=""></image>
					<view class="">
						销售
					</view>
				</view>
				<view class="item" @click="handleClick(3)">
					<image src="/static/images/ck.png" mode=""></image>
					<view class="">
						盘点
					</view>
				</view>
			</view>
			<view class="close" @click="handleClose">
				取消
			</view>
	    </view>
	</view>
</template>

<script>
	export default {
		name:"popover",
		data() {
			return {
				showList: []
			};
		},
		created() {
			if(uni.getStorageSync('Operation')){
				this.showList = uni.getStorageSync('Operation')
				if(uni.getStorageSync('Operation').length <= 1){
					let data = uni.getStorageSync('Operation')[0]
					// one进货two销售three盘点
					if(data === 'one'){
						this.$emit('handleGo', 1)
					}else if(data === 'two'){
						this.$emit('handleGo', 2)
					}else{
						this.$emit('handleGo', 3)
					}
				}
			}
		},
		methods:{
			handleClick(index){
				this.$emit('handleGo', index)
			},
			handleClose(){
				this.$emit('close')
			}
		}
	}
</script>

<style lang="scss" scoped>
    .pop{
		width: 100%;
		height: 100%;
		position: fixed;
		left: 0;
		top: 0;
		background-color: rgba(0, 0, 0, 0.5);
		z-index: 99999999999999999999; 
		
		.box{
			padding: 40rpx 0rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			position: absolute;
			left: 50%;
			top: 50%;
			transform: translate(-50%,-50%);
			width: 90%;
			font-size: 26rpx;
			background-color: #fff;
			border-radius: 20rpx;
			box-sizing: border-box;
			.title{
				
			}
			.btn{
				padding: 40rpx 60rpx 20rpx;
				display: flex;
				justify-content: space-evenly;
				align-items: center;
				width: 100%;
				box-sizing: border-box;
				.item{
					margin: 0rpx 40rpx;
					image{
						width: 100rpx;
						height: 100rpx;
					}
					view{
						text-align: center;
					}
				}
			}
			.close{
				margin-top: 40rpx;
				width: 90%;
				height: 90rpx;
				color: #fe650f;
				text-align: center;
				line-height: 90rpx;
				border-top: 1rpx solid #f8f8f8;
			}
		}
	}
</style>