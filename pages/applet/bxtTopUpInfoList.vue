<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="充值信息列表" :showBack="true"></bc-title>
		<view class="content">
			<view class="item" v-for="item in bxtDevicePayList" :key="item.order_id" @click="handleClick(item.order_id)">
				<view class="num">
					<text>订单编号：{{item.order_no}}</text>
				</view>
				<view class="name">
					付款类型：{{item.pay_type === 1 ? '押金' : item.pay_type === 2 ? '购买' : '充值'}}
				</view>
				<view class="name">
					支付状态： <text :style="{color: item.pay_status == 1 ? 'red' : '#2ba245'}">{{item.pay_status_info}}</text>
				</view>
				<view class="money">
					订单金额：{{item.amount}}元
				</view>
				<view class="time">
					下单时间：{{item.c_time}}
				</view>
			</view>
			<bc-loadmore style="background-color: #f3f4f6;" :status="loadStatus" @load="load"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import {
		bxtDevicePayList
	} from '@/api/applet.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				// 导航栏高度
				navBarHeight: 90,
				params: {
					desc: "1",
					order_by: "",
					page: 1,
					size: 15
				},
				bxtDevicePayList:[],
				timer: null
			};
		},
		onLoad() {
			this.BxtDevicePayList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.BxtDevicePayList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.BxtDevicePayList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			sendValue(){
 				this.params.page = 1
 				this.bxtDevicePayList = []
 				this.BxtDevicePayList()
 			},
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.params.page = 1
					this.BxtDevicePayList()
				},300)
			},
			handleSearch(){
				this.BxtDevicePayList()
			},
			handleClick(id){
				// this.pageSkipCheck(4, false, "/pages/personnel/addSupplier?id=", id)
			},
			BxtDevicePayList() {
				this.loadStatus = 'loading'
				bxtDevicePayList(this.params).then(res => {
					if (this.params.page == 1) {
						this.bxtDevicePayList = res.list
					} else {
						this.bxtDevicePayList = [...this.bxtDevicePayList, ...res.list]
					}
					if (this.bxtDevicePayList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.bxtDevicePayList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				})
			},
			load() {
				this.BxtDevicePayList()
			}
		}
	}
</script>
<style>
	page{
		background-color: #f3f4f6;
	}
</style>
<style lang="scss" scoped>
	.box {
        .select{
        	padding: 0rpx 20rpx;
        	box-sizing: border-box;
        	display: flex;
        	align-items: center;
        	justify-content: center;
        	position: fixed;
        	left: 0;
        	top: 0;
        	width: 100%;
        	height: 90rpx;
        	box-sizing: border-box;
        	background-color: #fff;
        	z-index: 99;
        }
		.content {
			width: 100%;
			.item {
				padding: 20rpx 30rpx;
				background-color: #FFFFFF;
				margin-bottom: 16rpx;
				
				.num {
					font-size: 28rpx;
					display: flex;
					justify-content: space-between;
				
					.list_type {
						color: #6FCB28;
					}
				}
				
				.name,
				.count,
				.money,
				.time {
					font-size: 24rpx;
					color: #515256;
					margin-top: 5rpx;
				}
			}
		}
	}
</style>