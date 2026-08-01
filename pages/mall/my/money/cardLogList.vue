<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="储值卡消费记录" :showBack="true"></bc-title>
		<view class="content">
			<view class="tip">
				共{{ total }}条记录
			</view>
			<view class="item" v-for="item in cardLogList" :key="item.id">
				<view class="text">
					<text>订单号:</text>
					<text>{{item.order_sn}}</text>
				</view>
				<view class="text">
					<text>使用日期:</text>
					<text>{{item.c_time}}</text>
				</view>
				<view class="text">
					<text>储值卡:</text>
					<text>{{item.value_card_name}}</text>
				</view>
				<view class="text">
					<text>类型:</text>
					<text :style="{color: item.log_type == 1 ? '#00bf56' : item.log_type == 2 ? 'red' : '#00bf56'}">{{item.log_type_info}}</text>
				</view>
				<view class="text">
					<text>{{item.log_type == 1 ? '本金' : item.log_type == 2 ? '本金抵扣' : '本金退款'}}:</text>
					<text>{{item.used_principal}}元</text>
				</view>
				<view class="text">
					<text>{{item.log_type == 1 ? '赠送金额' : item.log_type == 2 ? '优惠抵扣' : '优惠退款'}}:</text>
					<text>{{item.used_bonus}}元</text>
				</view>
				<view class="text">
					<text>{{item.log_type == 1 ? '总金额' : item.log_type == 2 ? '总抵扣金额' : '总退款金额'}}:</text>
					<text>{{item.amount}}元</text>
				</view>
			</view>
			<bc-loadmore :status="loadStatus"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import {
		mallUserValueCardLogList
	} from '@/api/mall.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					user_values_card_id: ''
				},
				cardLogList:[],
				total: ''
			};
		},
		onLoad(options) {
			this.params.user_values_card_id = Number(options.id)
			this.getCardLogList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getCardLogList()
			}, 100);
		},
		methods: {
			getCardLogList() {
				this.loadStatus = 'loading'
				mallUserValueCardLogList(this.params).then(res => {
					this.total = res.count
					if (this.params.page == 1) {
						this.cardLogList = res.list
					} else {
						this.cardLogList = [...this.cardLogList, ...res.list]
					}
					if (this.cardLogList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.cardLogList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		.content {
			.tip {
				padding: 15rpx 20rpx;
				font-size: 24rpx;
				color: #a8a7a8;
				box-sizing: border-box;
				border-bottom: 1rpx solid #f8f8f8;
			}
			.item {
				padding: 20rpx;
				font-size: 26rpx;
				color: #333;
				box-sizing: border-box;
				border-bottom: 1rpx dashed #ccc;

				.text {
					box-sizing: border-box;
					font-size: 25rpx;

					text:nth-child(1) {
						display: inline-block;
						width: 200rpx;
					}
				}
			}
		}
	}
</style>