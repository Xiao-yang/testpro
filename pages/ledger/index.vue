<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="监管平台" :showBtn="false" :showBack="true"></bc-title>
		<view class="item" @click="handleGo">
			<view style="display: flex;align-items: center;justify-content: space-between;">
				<view style="color: #fff;font-weight: bold;font-size: 45rpx;">
					宝秤®宝乡通®台帐系统
				</view>
				<u-icon name="arrow-right" color="#fff" size="40rpx"></u-icon>
			</view>
			<view style="color: #fff;font-size: 34rpx;margin-bottom: 20rpx;">
				已接入广东省农药数字监管平台
			</view>
			<view class="content">
				<view class="cell">
					<view class="title">
						企业名称:
					</view>
					<view class="text">
						{{companyInfo.company_name ? companyInfo.company_name : ''}}
					</view>
				</view>
				<view class="cell">
					<view class="title">
						法&emsp;&emsp;人:
					</view>
					<view class="text">
						{{companyInfo.legal_person_name ? companyInfo.legal_person_name : ''}}
					</view>
				</view>
				<view class="cell">
					<view class="title">
						状&emsp;&emsp;态:
					</view>
					<view class="text" :style="{color: updateTime ? '#1ba035' : 'red'}">
						{{updateTime ? '有效' : '无效 (请完善店铺信息和及时上传台账数据)'}}
					</view>
				</view>
				<view class="cell">
					<view class="title">
						最后一次上传时间:
					</view>
					<view class="text">
						{{updateTime}}
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { ledgerCompanyGdDetail, ledgerRecordGdList } from '@/api/ledger.js'
	export default {
		data() {
			return {
				companyInfo:{},
				params: {
					keyword: "",
					desc: "yes",
					order_by: "c_time",
					page: 1,
					size: 1,
					status: 0,
					start_date: "",
					end_date: "",
				},
				updateTime: ''
			}
		},
		onLoad() {
			this.getLedgerCompanyGdDetail()
			this.getLedgerRecordGdList()
		},
		methods: {
			handleGo(){
				uni.navigateTo({
					url: "/pages/ledger/gdLedger"
				})
			},
			getLedgerCompanyGdDetail(){
				ledgerCompanyGdDetail({
					company_id: uni.getStorageSync('userInfo').user_company_id
				}).then(res =>{
					this.companyInfo = res
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getLedgerRecordGdList() {
				ledgerRecordGdList(this.params).then(res => {
					if(res.list.length > 0){
						this.updateTime = res.list[0].c_time
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
		}
	}
</script>

<style>
	page{
		background-color: #f3f4f6;
	}
</style>
<style lang="scss">
    .box{
		padding: 20rpx 30rpx;
		width: 100%;
		.item{
			padding: 20rpx;
			width: 100%;
			border-radius: 25rpx 25rpx 0rpx 0rpx;
			background-size: 100% 100%;
			background-image: url('../../static/images/3.png');
			
			.content{
				background-color: #fff;
				padding: 5rpx 10rpx;
				border-radius: 10rpx;
				.cell{
					margin-bottom: 10rpx;
					display: flex;
					color: #333;
					font-size: 25rpx;
					.title{
						margin-right: 20rpx;
					}
					.text{
						flex: 1;
					}
				}
			}
		}
	}
</style>
