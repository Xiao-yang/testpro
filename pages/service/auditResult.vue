<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="认证结果" :showBack="true"></bc-title>
		<view class="tip" v-if="!Data.applyment_id">
			<view class="img">
				<image src="/static/images/fail.png" mode=""></image>
			</view>
			<view class="text">
				{{Data.message}}
			</view>
		</view>
		<view class="result" v-else>
			<view class="img" v-if="Data.applyment_state == 'APPLYMENT_STATE_AUDITING' 
			|| Data.applyment_state == 'APPLYMENT_STATE_TO_BE_CONFIRMED' 
			|| Data.applyment_state == 'APPLYMENT_STATE_TO_BE_SIGNED'
			|| Data.applyment_state == 'APPLYMENT_STATE_SIGNING'">
				<image src="../../static/images/my/money/wait.png" mode=""></image>
			</view>
			<view class="img" v-if="Data.applyment_state == 'APPLYMENT_STATE_FINISHED'">
			    <image src="../../static/images/qrSuccess.png" mode=""></image>
			</view>
			<view class="img" v-if="Data.applyment_state == 'APPLYMENT_STATE_CANCELED' 
			|| Data.applyment_state == 'APPLYMENT_STATE_EDITTING'">
		        <image src="../../static/images/fail.png" mode=""></image>
			</view>
			<view class="text">
				{{Data.applyment_state_msg}}
			</view>
			<view class="btn" @click.stop="handleGenerate">
				查看二维码
			</view>
		</view>
		<view class="pops" v-show="showPop2" @click="handleClose2">
			<view class="main_box" @click.stop>
				<image :src="Data.sign_url" mode="widthFix"></image>
			</view>
		</view>
	</view>
</template>

<script>
    import { companyApplymentWechatPayResult } from "@/api/pay.js"
	export default {
		data() {
			return {
	           Data: {},
			   showPop2: false,
			}
		},
		onLoad(options) {
			console.log(options.code);
			this.getResult(options.code)
			uni.showLoading({
				title: '查询中'
			});
		},
		methods: {
			getResult(code){
				companyApplymentWechatPayResult({
					business_code: code
				}).then(res => {
					this.Data = res
					console.log(res);
					this.$nextTick(() =>{
						uni.hideLoading();
					})
				}).catch(err => {
					uni.$u.toast(err.msg);
					this.$nextTick(() =>{
						uni.hideLoading();
					})
				})
			},
			handleGenerate() {
				this.showPop2 = true
			},
			handleClose2() {
				this.showPop2 = false
			}
		}
	}
</script>

<style lang="scss" scoped>
    .box{
		.tip{
			padding: 100rpx 0rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			box-sizing: border-box;
			.img{
				width: 200rpx;
				image{
					width: 200rpx;
					height: 200rpx;
				}
			}
			.text{
				padding: 30rpx;
				font-size: 26rpx;
				color: #333;
				text-align: center;
				box-sizing: border-box;
			}
		}
		.result{
			padding: 100rpx 0rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			box-sizing: border-box;
			.img{
				width: 200rpx;
				image{
					width: 200rpx;
					height: 200rpx;
				}
			}
			.text{
				padding: 30rpx;
				font-size: 26rpx;
				color: #333;
				text-align: center;
				box-sizing: border-box;
			}
			.btn{
				padding: 20rpx 50rpx;
				background-color: #6cd12d;
				color: #fff;
				font-size: 25rpx;
			}
		}
		.pops {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background-color: rgba(0, 0, 0, 0.6);
			z-index: 9999;
		
			.main_box {
				position: fixed;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				width: 100%;
				height: 600rpx;
				background-color: #fff;
			}
		}
	}
</style>
