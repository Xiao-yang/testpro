<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="设置" :showBack="true"></bc-title>
		<view class="card">
			<view class="card_title">
				字体大小设置:
			</view>
			<view class="card_content">
				<view class="titleBox">
				    <view style="font-size:25rpx">小号</view>
				    <view style="font-size:30rpx">标准</view>
				    <view style="font-size:37rpx">大号</view>
					<view style="font-size:42rpx">特大号</view>
				</view>
				<view class="slider">
				    <slider min="4" max="5.5" :value="fontValue" @change="sliderChange" step="0.5"/>
				</view>
			</view>
		</view>
		<view class="card" v-if="isPDA">
			<view class="card_title">
				扫码设置:
			</view>
			<view class="card_content">
				<view class="scan">
					<view class="image">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20235717/17002006213861524103" mode=""></image>
					</view>
					<view class="check">
						<u-checkbox-group v-model="checkboxValue1" placement="column" @change="checkboxChange">
							<u-checkbox :customStyle="{marginBottom: '40rpx'}" label="进货" name="one"></u-checkbox>
							<u-checkbox :customStyle="{marginBottom: '40rpx'}" label="销售" name="two"></u-checkbox>
							<u-checkbox label="盘点" name="three"></u-checkbox>
						</u-checkbox-group>
					</view>
				</view>
				<view class="tip">
					<view style="color: #333; margin-right: 10rpx;">提示：</view>
					<view>选择对应的快捷操作后，在TabBar页面扫码时弹窗只会出现你选择的功能</view>
				</view>
			</view>
		</view>
		<view class="card" v-if="isPDA">
			<view class="card_title">
				销售打单设置:
			</view>
			<view class="card_content">
				<view class="print">
					<view class="image">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20235717/17002006355334469748" mode=""></image>
					</view>
					<view class="radio">
						<u-radio-group v-model="radioValue" placement="column">
						    <u-radio shape="square" style="margin-bottom: 40rpx;" label="开单不打印" :name="2"></u-radio>
						    <u-radio shape="square" style="margin-bottom: 40rpx;" label="开单后自动打印" :name="1"></u-radio>
							<u-radio shape="square" label="开单后手动打印" :name="3"></u-radio>
						</u-radio-group>
					</view>
				</view>
				<view class="tip">
					<view style="color: #333; margin-right: 10rpx;">提示：</view>
					<view>请选择自己需要的单据打印快捷操作</view>
				</view>
			</view>
		</view>
		<view class="btn">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				fontValue:5,
				checkboxValue1: uni.getStorageSync('Operation') ? uni.getStorageSync('Operation') : ["one", "two", "three"],
				radioValue: uni.getStorageSync('salesPrint') ? uni.getStorageSync('salesPrint') : 1
			}
		},
		onLoad() {
		    this.fontValue = this.$store.state.scaleFontSize
		},
		methods: {
			sliderChange(e) {
				this.fontValue = e.detail.value
			},
			checkboxChange(n) {
				this.checkboxValue1 = n
			},
			handleCommit(){
				if(this.checkboxValue1.length < 1){
					return this.$toast('至少选择一个扫码快捷操作')
				}
				// 扫码设置
				uni.setStorageSync('Operation', this.checkboxValue1)
				// 销售打单设置
				uni.setStorageSync('salesPrint', this.radioValue)
				
				if(this.fontValue != this.$store.state.scaleFontSize){
					uni.reLaunch({
					    url:"/pages/home/home"
					})
				}else{
				    uni.navigateBack()
				}
				// 字体大小设置
				this.$store.commit('setScaleFontSize',this.fontValue)
				uni.setStorageSync("fontSize", this.fontValue);
			}
		}
	}
</script>

<style lang="scss" scoped>
    .box{
		padding-bottom: 140rpx;
		box-sizing: border-box;
		width: 100%;
		.card{
			width: 100%;
			padding: 20rpx;
			box-sizing: border-box;
			color: #333;
			.card_title{
				font-size: 26rpx;
				font-weight: bold;
			}
			.card_content{
				.tip{
					display: flex;
					justify-content: space-between;
					padding: 0rpx 30rpx;
					box-sizing: border-box;
					font-size: 20rpx;
					color: #666;
					view:nth-child(2){
						flex: 1;
					}
				}
				// 字体设置
				.titleBox{
				    width: 100%;
				    display: flex;
				    align-items: center;
				    justify-content: space-between;
				    padding: 20rpx 30rpx 20rpx 40rpx;
					box-sizing: border-box;
				}
				.slider{
					padding: 0rpx 60rpx 0rpx 30rpx;
					box-sizing: border-box;
				}
				// 扫码设置
				.scan{
					padding: 20rpx 30rpx;
					box-sizing: border-box;
					display: flex;
					align-items: center;
					justify-content: space-between;
					.image{
						image{
							width: 200rpx;
							height: 200rpx;
						}
					}
					.check{
						flex: 1;
						margin-left: 40rpx;
					}
				}
				// 打单设置
				.print{
					padding: 20rpx 30rpx;
					box-sizing: border-box;
					display: flex;
					align-items: center;
					justify-content: space-between;
					.image{
						image{
							width: 200rpx;
							height: 200rpx;
						}
					}
					.radio{
						flex: 1;
						margin-left: 40rpx;
					}
				}
			}
		}
		.btn{
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 120rpx;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;
			
			view{
				margin: 0 auto;
				margin-top: 20rpx;
				width: 90%;
				height: 80rpx;
				line-height: 80rpx;
				text-align: center;
				background-color: #6cd12d;
				color: #fff;
				font-size: 26rpx;
			}
		}
	}
</style>
