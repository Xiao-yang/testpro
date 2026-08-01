<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="创库列表" rightBtn="修改仓库" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="content">
			<view class="cell">
				<view class="item1">
					<view class="title1">
						仓库名称
					</view>
					<view class="text">
						{{warehouseData.warehouse_name}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						仓库地址
					</view>
					<view class="text">
						{{warehouseData.warehouse_address}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						仓库详情
					</view>
					<view class="text">
						{{warehouseData.warehouse_info}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						商品种类
					</view>
					<view class="text">
						11
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						商品数量
					</view>
					<view class="text">
						223
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						管理员工
					</view>
					<view class="text">
						{{warehouseData.warehouse_contact}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						冻结商品列表
					</view>
					<view class="text">
						可以恢复的商品
					</view>
					<view class="icon">
						<u-icon name="arrow-right" color="#92959b" size="30rpx"></u-icon>
					</view>
				</view>
			</view>
		    <view class="btn">
				<view class="" style="background-color: #e44d44;" @click="handleDel">
					删除该仓库
				</view>
		    </view>
		</view>
	</view>
</template>

<script defer>
	import {editWarehouse} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				// 导航栏高度
				navBarHeight: 90,
				warehouseData: {}
			};
		},
		onLoad(options) {
			this.warehouseData = JSON.parse(decodeURIComponent(options.Data));
		},
		methods: {
			goBack(){
				uni.navigateBack({data: 1})
			},
			handleGo(){
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse?Data=", encodeURIComponent(JSON.stringify(this.warehouseData)))
			},
			handleDel(){
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							this.warehouseData.status = '0'
							editWarehouse(this.warehouseData).then(result => {
								uni.$u.toast('删除成功!');
								setTimeout(() => {
									uni.navigateBack({
										data: 1
									})
								}, 500)
								if(uni.getStorageSync('warehouseInfo') && this.warehouseData.warehouse_id === uni.getStorageSync('warehouseInfo').id){
									uni.removeStorageSync('warehouseInfo')
									uni.removeStorageSync('warehouseList')
								}
								if(uni.getStorageSync('warehouseInfo1') && this.warehouseData.warehouse_id === uni.getStorageSync('warehouseInfo1').id){
									uni.removeStorageSync('warehouseInfo1')
									uni.removeStorageSync('warehouseList1')
								}
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100%;
		background-color: #f8f8f8;
		.content{
			.cell{
				background-color: #fff;
				width: 100%;
				font-size: 26rpx;
				color: #333;
				.item1{
					padding: 20rpx 30rpx 20rpx 20rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					box-sizing: border-box;
					border-bottom: 1rpx solid #f8f8f8;
					.text{
						margin: 0rpx 20rpx 0rpx 0rpx;
						flex: 1;
					}
					.title1{
						width: 200rpx;
					}
				}
			}
		    .btn{
				padding: 40rpx;
				width: 100%;
				box-sizing: border-box;
				view{
					margin-bottom: 20rpx;
					width: 100%;
					height: 80rpx;
					background-color: #6cd12d;
					border-radius: 10rpx;
					font-size: 26rpx;
					text-align: center;
					line-height: 80rpx;
					color: #fff;
				}
			}
		}
	}
</style>