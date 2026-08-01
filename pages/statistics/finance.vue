<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="财务统计" :showBack="true"></bc-title>
		<u-sticky>
			<SelectTime @commit="handleCommit"></SelectTime>
		</u-sticky>
		<view class="content">
			<view class="crad1">
				<view class="item" style="border-radius: 30rpx 30rpx 0rpx 0rpx;">
					<view class="left">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20232418/16950182703136427261" mode=""></image>
					</view>
					<view class="right">
						<view class="top">
							销售额(元):
						</view>
						<view class="bottom">
							{{chartData.sale_order_amount}}
						</view>
					</view>
				</view>
				<view class="item">
					<view class="left">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20231818/16950215071148939798" mode=""></image>
					</view>
					<view class="right">
						<view class="top">
							已收款(元):
						</view>
						<view class="bottom">
							{{chartData.sale_order_pay_amount}}
						</view>
					</view>
				</view>
				<view class="item" style="margin-bottom: 0rpx;border-radius: 0rpx 0rpx 30rpx 30rpx;">
					<view class="left">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20232418/16950182555718244076" mode=""></image>
					</view>
					<view class="right">
						<view class="top">
							{{params.start_date !== '' ? '新增欠款(元):' : '欠款余额(元):'}}
						</view>
						<view class="bottom">
							{{(chartData.sale_order_amount - chartData.sale_order_pay_amount) != 0 ? (chartData.sale_order_amount - chartData.sale_order_pay_amount).toFixed(2) : 0}}
						</view>
					</view>
				</view>
			</view>
			<view class="crad2">
				<view class="item" style="border-radius: 30rpx 30rpx 0rpx 0rpx;">
					<view class="left">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20232418/1695018267897330258" mode=""></image>
					</view>
					<view class="right">
						<view class="top">
							成本(元):
						</view>
						<view class="bottom">
							{{chartData.sale_order_cost_amount}}
						</view>
					</view>
				</view>
				<view class="item">
					<view class="left">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20232418/16950182585139544795" mode=""></image>
					</view>
					<view class="right">
						<view class="top">
							利润(元):
						</view>
						<view class="bottom">
							{{(chartData.sale_order_amount - chartData.sale_order_cost_amount) != 0 ? (chartData.sale_order_amount - chartData.sale_order_cost_amount).toFixed(2) : 0}}
						</view>
					</view>
				</view>
				<view class="item" style="margin-bottom: 0rpx;border-radius: 0rpx 0rpx 30rpx 30rpx;">
					<view class="left">
						<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20232418/16950182471342798703" mode=""></image>
					</view>
					<view class="right">
						<view class="top">
							毛利率(%):
						</view>
						<view class="bottom">
							{{(chartData.sale_order_amount - chartData.sale_order_cost_amount) != 0 ? (((chartData.sale_order_amount - chartData.sale_order_cost_amount) / chartData.sale_order_amount * 100).toFixed(2)) : 0}}
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import SelectTime from './component/selectTime.vue'
	import {
		statistics
	} from "@/api/user.js"
	export default {
		components:{
			SelectTime
		},
		data() {
			return {
				params:{
					start_date: "",
					end_date: "",
					warehouse_id: '',
					company_id: '',
					password: ''
				},
				chartData: []
			};
		},
		onLoad(options) {
			this.params.password = options.password
			this.getServerData()
		},
		methods:{
			handleCommit(data){
				this.params.end_date = data.end_date
				this.params.start_date = data.start_date
				this.getServerData()
			},
			getServerData(index) {
				if(this.params.end_date){
					this.params.end_date = this.params.end_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				if(this.params.start_date){
					this.params.start_date = this.params.start_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				this.params.company_id = uni.getStorageSync('userInfo').user_company_id
				statistics(this.params).then(res => {
					this.chartData = res
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
		}
	}
</script>

<style>
	page{
		background-color: #f8f8f8;
	}
</style>
<style lang="scss">
.box{
	box-sizing: border-box;
	.content{
		padding: 20rpx;
		box-sizing: border-box;
		background-color: #f8f8f8;
	}
	.crad1{
		margin-bottom: 20rpx;
		padding: 25rpx;
		box-sizing: border-box;
		background-color: #fff;
		border-radius: 30rpx;
	}
	.crad2{
		padding: 25rpx;
		box-sizing: border-box;
		background-color: #fff;
		border-radius: 30rpx;
	}
	.item{
		padding: 10rpx 0rpx;
		display: flex;
		width: 100%;
		background-color: #fff;
		box-sizing: border-box;
		.left{
			image{
				width: 120rpx;
				height: 120rpx;
			}
		}
		.right{
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 10rpx 10rpx 10rpx 0rpx;
			margin-left: 20rpx;
			box-sizing: border-box;
			width: 100%;
			.top{
				font-size: 28rpx;
				margin-right: 20rpx;
			}
			.bottom{
				font-size: 28rpx;
			}
		}
	}
}
</style>
