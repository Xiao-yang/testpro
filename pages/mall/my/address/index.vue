<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="收货地址" :showBack="true" rightBtn="添加地址" @rightClick="handleAdd"></bc-title>
		<view class="content">
			<view class="item1" v-for="(item, index) in addressList" :key="item.id">
				<view class="name">
					{{item.name}}
					<text>{{item.phone}}</text>
				</view>
				<view class="phone">
					<view class="text">
						{{item.province + item.city + item.district + item.town + item.address}}
					</view>
					<view class="btn" v-if="!isSelect">
						<u-icon name="trash" color="#00a0ac" size="45rpx" @click="handleDel(item)"></u-icon>
						<u-icon name="edit-pen-fill" color="#00a0ac" size="45rpx" @click="handleEdit(item)"></u-icon>
					</view>
					<view class="btn" v-else @click="Index = index">
						<view class="check" v-if="Index === index">
							<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/3b9a8ece26c545b1926e2e3b707eba7e.png" mode=""></image>
						</view>
						<view class="check" v-else>
							<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/files/37a3af809cd346dc8f4fdc98244c81a8.png" mode=""></image>
						</view>
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
		</view>
		<view class="btns" v-if="isSelect && addressList.length > 0">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>
	</view>
</template>

<script>
	import {
		userCompanyDeliverAddressList,
		userCompanyDeliverAddressUpdate
	} from "@/api/mall.js"
	export default {
		data() {
			return {
				loadStatus: 'loading',
				params: {
					desc: "123",
					order_by: "priority",
					page: 1,
					size: 15,
					status: 1,
					keyword: ""
				},
				addressList: [],
				isSelect: false,
				Index: 0,
				addressId: ''
			}
		},
		onLoad(options) {
			this.getAddressList()
			if(options.select){
				this.addressId = options.select
				this.isSelect = true
			}
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getAddressList()
			}, 100);
		},
		methods: {
			sendAddress() {
				this.params.page = 1
				this.addressList = []
				this.getAddressList('isChange')
			},
			handleCommit(){
				var pages = getCurrentPages();
				var prevPage = pages[pages.length - 2];
				prevPage.$vm.selectAddress(this.addressList[this.Index]);
				uni.navigateBack()
			},
			handleAdd() {
				uni.navigateTo({
					url: "/pages/mall/my/address/addAddress"
				})
			},
			handleEdit(item) {
				uni.navigateTo({
					url: "/pages/mall/my/address/addAddress?data=" + encodeURIComponent(JSON.stringify(item))
				})
			},
			handleDel(item) {
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							item.delivery_id = item.id
							item.status = -1
							userCompanyDeliverAddressUpdate(item).then(result => {
								uni.$u.toast('删除成功!');
								this.params.page = 1
								this.getAddressList('isChange')
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			getAddressList(isChange) {
				this.loadStatus = 'loading'
				userCompanyDeliverAddressList(this.params).then(res => {
					if (this.params.page == 1) {
						this.addressList = res.list
					} else {
						this.addressList = [...this.addressList, ...res.list]
					}
					if (this.addressList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.addressList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					if(this.isSelect){
						let Index = this.addressList.findIndex(item => item.id == this.addressId)
						if(Index !== -1){
							this.Index = Index
						}
					}
					// 当列表发生变化时，重新设置locationParams数据
					if(isChange){
						// 并且判断addressList是否有值
						if(this.addressList.length > 0){
							let obj = {
								province: this.addressList[0].province ? this.addressList[0].province : '',
								city: this.addressList[0].city ? this.addressList[0].city : '',
								district: this.addressList[0].district ? this.addressList[0].district : '',
								town: this.addressList[0].town ? this.addressList[0].town : '',
								longitude: this.addressList[0].longitude ? this.addressList[0].longitude : '',
								latitude: this.addressList[0].latitude ? this.addressList[0].latitude : ''
							}
							uni.setStorageSync('locationParams', obj)
						}else{
							uni.removeStorageSync('locationParams')
						}
						uni.setStorageSync('mallHome', 'isChange')
						uni.setStorageSync('homeHome', 'isChange')
					}
				}).catch(err => {
					this.$toast(err.msg)
				})
			},
			load() {
				this.getAddressList()
			}
		}
	}
</script>
<style>
	page {
		background-color: #f6f7f9;
	}
</style>
<style lang="scss">
	.box {
		width: 100%;

		.content {
			padding: 20rpx;

			.item1 {
				margin-bottom: 20rpx;
				width: 100%;

				.name {
					padding: 10rpx 20rpx;
					background-color: rgba(0, 160, 172, .5);
					font-size: 26rpx;
					color: #fff;
					border-radius: 5rpx 5rpx 0rpx 0rpx;

					text {
						margin-left: 20rpx;
						font-size: 24rpx;
					}
				}

				.phone {
					padding: 20rpx 0rpx 20rpx 20rpx;
					display: flex;
					background-color: #fff;
					border-radius: 0rpx 0rpx 10rpx 10rpx;
					font-size: 24rpx;

					.text {
						flex: 1;
					}

					.btn {
						display: flex;

						view {
							padding: 0rpx 20rpx 0rpx 0rpx;
						}
						.check{
							image{
								width: 40rpx;
								height: 40rpx;
							}
						}
					}
				}
			}
		}
	    
		.btns {
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 120rpx;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;
		
			view {
				margin: 0 auto;
				margin-top: 20rpx;
				width: 90%;
				height: 80rpx;
				line-height: 80rpx;
				text-align: center;
				background-color: #00a0ac;
				color: #fff;
				font-size: 26rpx;
			}
		}
	}
</style>