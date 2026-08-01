<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="申请详情" :showBack="true"></bc-title>
		<view class="content" v-if="applyInfo.MerchantId">
			<view class="apply" style="padding-bottom: 20rpx;">
				<view class="title">
					申请信息
				</view>
				<view class="cell">
					<view class="cell_title">
						商户号
					</view>
					<view class="cell_text">
						{{applyInfo.MerchantId}}
					</view>
				</view>
				<view class="cell">
					<view class="cell_title">
						商户类型
					</view>
					<view class="cell_text">
						{{applyInfo.MerchantType === '01' ? '自然人' : applyInfo.MerchantType === '02' ? '个体工商户' : '企业商户'}}
					</view>
				</view>
				<view class="cell">
					<view class="cell_title">
						商户简称
					</view>
					<view class="cell_text">
						{{applyInfo.Alias}}
					</view>
				</view>
				<view class="cell" v-if="applyInfo.MerchantType !== '01'">
					<view class="cell_title">
						统一社会信用代码
					</view>
					<view class="cell_text">
						{{applyInfo.BussAuthParam ? applyInfo.BussAuthParam.BussAuthNo : ''}}
					</view>
				</view>
				<view class="cell" v-if="applyInfo.MerchantType !== '01'">
					<view class="cell_title">
						工商注册名
					</view>
					<view class="cell_text">
						{{applyInfo.LegalPerson}}
					</view>
				</view>
				<view class="cell">
					<view class="cell_title">
						{{applyInfo.MerchantType === '01' ? '负责人姓名' : '法定代表人'}}
					</view>
					<view class="cell_text">
						{{applyInfo.PrincipalPerson}}
					</view>
				</view>
				<view class="cell">
					<view class="cell_title">
						联系人姓名
					</view>
					<view class="cell_text">
						{{applyInfo.ContactName}}
					</view>
				</view>
				<view class="cell">
					<view class="cell_title">
						联系人电话
					</view>
					<view class="cell_text">
						{{applyInfo.ContactMobile}}
					</view>
				</view>
			</view>
			<view class="apply" v-if="applyInfo.MerchantType !== '01'" style="padding-bottom: 150rpx;">
				<view class="title">
					提现卡信息
				</view>
				<view class="cell">
					<view class="cell_title">
						银行卡卡号
					</view>
					<view class="cell_text">
						{{applyInfo.BankCardNo}}
					</view>
				</view>
				<view class="cell">
					<view class="cell_title">
						开户名称
					</view>
					<view class="cell_text">
						{{applyInfo.BankCertName}}
					</view>
				</view>
				<view class="cell">
					<view class="cell_title">
						开户支行
					</view>
					<view class="cell_text">
						{{applyInfo.BranchName}}
					</view>
				</view>
			</view>
			<view class="apply_btn">
				<view class="" @click="handleEdit">
					银行卡换绑
				</view>
			</view>
		</view>
		<view class="content" v-else>
			<view class="tip">
				<view class="img">
					<image src="/static/images/my/goods_detail_no.png" mode=""></image>
				</view>
				<view class="text">
					暂无申请记录
				</view>
				<view class="btn" @click="handleGo">
					前往申请
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		wsMerchantInfoView
	} from '@/api/pay.js'
	export default {
		data() {
			return {
				applyInfo: {}
			}
		},
		onLoad() {
			this.getApplyInfo()
		},
		methods: {
			handleEdit(){
				if(this.applyInfo.MerchantType !== '01'){
					uni.$u.toast('暂不支持对公账户更换银行卡');
					return
				}
                // 因为对公账户更换银行卡需要进行银行卡打款操作, 而对公账户更换银行卡是小概率事件, 所以不支持app更换对公账户银行卡, 如果实在需要更换对公账户银行卡, 前端放开限制, 调用接口进行打款验证:
                // 对公打款申请接口merchant_kyb_apply
                // 对公打款验证接口merchant_kyb_match
				uni.navigateTo({
					url: "/pages/service/wangShangPay/applyUpdate"
				})
			},
			handleGo(){
				uni.navigateTo({
					url: "/pages/service/wangShangPay/index"
				})
			},
			getApplyInfo() {
				wsMerchantInfoView({
					company_id: uni.getStorageSync('userInfo').user_company_id,
				}).then(async res => {
					this.applyInfo = res
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style>
	page {
		background-color: #f8f8f8;
	}
</style>
<style lang="scss">
    .box{
		.content{
			.apply{
				width: 100%;
				font-size: 26rpx;
				.status{
					margin-bottom: 20rpx;
					padding: 20rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					background-color: #fff;
					view:nth-child(2){
						color: #6cd12d;
					}
				}
				.title{
					padding: 20rpx;
					background-color: #fff;
					border-bottom: 1rpx solid #f3f4f6;
				}
				.cell{
					padding: 20rpx;
					display: flex;
					justify-content: space-between;
					font-size: 25rpx;
					background-color: #fff;
					.cell_title{
						margin-right: 30rpx;
						color: #808388;
					}
					.cell_text{
						text-align: right;
						flex: 1;
					}
				}
			}
			.apply_btn{
				padding: 15rpx 20rpx;
				position: fixed;
				right: 0;
				bottom: 0;
				display: flex;
				justify-content: flex-end;
				background-color: #fff;
				border-top: 1rpx solid #f3f4f6;
				width: 100%;
				font-size: 25rpx;
				view{
					margin-left: 20rpx;
					padding: 10rpx 40rpx;
					background-color: #2e97de;
					color: #fff;
					flex-grow: 0;
					border-radius: 5rpx;
				}
			}
			.tip{
				padding-top: 200rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				.img{
					image{
						width: 300rpx;
						height: 300rpx;
					}
				}
				.text{
					font-size: 26rpx;
					color: #666;
				}
				.btn{
					margin-top: 20rpx;
					padding: 20rpx 100rpx;
					font-size: 26rpx;
					background-color: #2e97de;
					color: #fff;
					border-radius: 5rpx;
				}
			}
		}
	}
</style>
