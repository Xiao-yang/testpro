<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="收款认证" :showBack="true"></bc-title>
		<!-- <view class="card">
			<view class="title">
				微信收款认证
			</view>
			<view class="content">
				<view class="item" @click="handleClick(1)">
					<view class="left">
						<view class="name">
							个体工商户
						</view>
						<view class="info">
							营业执照上的主体类型一般为个体户、个体工商户、
							个体经营
						</view>
					</view>
					<view class="right">
						<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
					</view>
				</view>
				<view class="item" @click="handleClick(2)" style="border-bottom: none">
					<view class="left">
						<view class="name">
							企业
						</view>
						<view class="info">
							营业执照上的主体类型一般为有限公司、有限责任公司
						</view>
					</view>
					<view class="right">
						<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
					</view>
				</view>
			</view>
		</view> -->
		<!-- <view class="card" style="margin-top: 40rpx;">
			<view class="title" style="background-color: rgba(0, 170, 238, .1); color: #00aaee;">
				支付宝云资金小程序收款认证
			</view>
			<view class="content">
				<view class="item" @click="handleClick(5)" style="border-bottom: none">
					<view class="left">
						<view class="name">
							小微商户
						</view>
						<view class="info">
							仅有身份证，依据法律规定免工商注册的商户
						</view>
					</view>
					<view class="right">
						<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
					</view>
				</view>
			</view>
		</view> -->
		<!-- <view class="card" style="margin-top: 40rpx;">
			<view class="title" style="background-color: #fff5eb; color: #ebb06c;">
				通联收款认证
			</view>
			<view class="content">
				<view class="item" @click="handleClick(6)" style="border-bottom: none">
					<view class="left">
						<view class="name">
							通联收款认证
						</view>
						<view class="info">
							个人/个体户/企业等认证
						</view>
					</view>
					<view class="right">
						<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
					</view>
				</view>
				<view class="item" @click="handleClick(7)">
					<view class="left">
						<view class="name">
							个体工商户
						</view>
						<view class="info">
							个体工商户认证
						</view>
					</view>
					<view class="right">
						<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
					</view>
				</view>
				<view class="item" @click="handleClick(8)" style="border-bottom: none">
					<view class="left">
						<view class="name">
							企业
						</view>
						<view class="info">
							企业认证
						</view>
					</view>
					<view class="right">
						<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
					</view>
				</view>
			</view>
		</view> -->
		<!-- <view class="card">
			<view class="title" style="background-color: rgba(46, 151, 222, .5); color: #fff;">
				收款认证
			</view>
			<view class="content">
				<view class="item" @click="handleClick(9)" style="border-bottom: none">
					<view class="left">
						<view class="name">
							认证申请
						</view>
						<view class="info">
							准备好身份证或营业执照等资料
						</view>
					</view>
					<view class="right">
						<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
					</view>
				</view>
			</view>
			<view class="btns">
				<view style="background-color: #93c8eb;" @click="handleGo(1)">我发起的认证</view>
			</view>
		</view> -->
		<view class="card">
			<view class="title" style="background-color: #ebb06c; color: #fff;">
				收款认证
			</view>
			<view class="content">
				<view class="item" @click="handleClick(10)" style="border-bottom: none">
					<view class="left">
						<view class="name">
							认证申请
						</view>
						<view class="info">
							准备好身份证或营业执照等资料
						</view>
					</view>
					<view class="right">
						<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
					</view>
				</view>
			</view>
			<view class="btns">
				<view @click="handleGo(2)">我发起的认证</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			handleClick(index){
				// uni.showLoading({
				// 	title: '加载中'
				// });
				if(index === 1){
					uni.navigateTo({
						url: "/pages/service/apply?type=" + 2
					})
				}else if(index === 2){
					uni.navigateTo({
						url: "/pages/service/apply?type=" + 1
					})
				}else if(index === 5){
					// uni.$u.toast('暂不支持小微商户');
					// return
					uni.navigateTo({
						url: "/pages/service/identity"
					})
				}else if(index === 6){
					uni.navigateTo({
						url: "/pages/service/tlPay/index"
					})
				}else if(index === 9){
					uni.navigateTo({
						url: "/pages/service/wangShangPay/index"
					})
				}else if(index === 10){
					uni.navigateTo({
						url: "/pages/service/smfPay/apply"
					})
				}
				// else if(index === 7){
				// 	uni.navigateTo({
				// 		url: "/pages/service/tlPay/firmApply?type=1"
				// 	})
				// }else if(index === 8){
				// 	uni.navigateTo({
				// 		url: "/pages/service/tlPay/firmApply?type=2"
				// 	})
				// }
			},
			handleGo(index){
				if(index === 1){
					uni.navigateTo({
						url: "/pages/service/wangShangPay/applyInfo"
					})
				}else if(index === 2){
					uni.navigateTo({
						url: "/pages/service/smfPay/applyInfo"
					})
				}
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
		padding-bottom: 180rpx;
		width: 100%;
		overflow-y: scroll;
		box-sizing: border-box;
		.card{
			width: 100%;
			font-size: 26rpx;
			box-shadow: 2rpx 0rpx 34rpx -30rpx #333;
			.title{
				padding: 20rpx;
				width: 100%;
				background-color: #ebfff4;
				color: #6ab794;
				box-sizing: border-box;
				border-radius: 10rpx 10rpx 0rpx 0rpx;
			}
			.content{
				padding: 0rpx 30rpx;
				background-color: #fff;
				box-sizing: border-box;
				.item{
					padding: 40rpx 0rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					border-bottom: 1rpx solid #ccc;
					box-sizing: border-box;
					.left{
						.name{
							margin-bottom: 20rpx;
							font-size: 32rpx;
							font-weight: bold;
							color: #333;
						}
						.info{
							color: #ccc;
							font-size: 24rpx;
						}
					}
					.right{
						margin-left: 20rpx;
					}
				}
			}
			.btns{
				padding: 0rpx 30rpx 20rpx;
				display: flex;
				justify-content: center;
				background-color: #fff;
				border-radius: 0rpx 0rpx 10rpx 10rpx;
				view{
					padding: 5rpx 20rpx;
					display: inline-block;
					font-size: 24rpx;
					background-color: #ebb06c;
					color: #fff;
					text-align: center;
					border-radius: 15rpx;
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
	    		background-color: #2e97de;
	    		color: #fff;
	    		font-size: 26rpx;
	    	}
	    }
	}
</style>
