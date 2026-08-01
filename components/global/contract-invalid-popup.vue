<template>
	<u-popup v-model="isShow" mode="bottom" :border-radius="20" length="60%">
		<view class="header">
			<text class="title">部分商品库存不足</text>
			<text class="iconfont bc-guanbi" @click="isShow = false"></text>
		</view>
		<view class="info">
			以下商品卖光啦，是否继续下单购买其他有货商品？
		</view>
		<scroll-view class="content" scroll-y>
			<view class="list">
				<view class="item" v-for="item in failList" :key="item.unit_id">
					<bc-image :width="48" :height="48" :radius="8" :src="item.imgs"></bc-image>
					<view class="bc-line-1 bc-flex-11 bc-p-l-16">
						{{item.product_name}}
					</view>
				</view>
			</view>
		</scroll-view>

		<view class="footer">
			<view class="footer-botton" @click="isShow = false">
				我再想想
			</view>
			<view class="footer-botton theme-footer-botton" @click="createOrder">
				继续下单
			</view>
		</view>
	</u-popup>
</template>

<script>
	export default {
		data() {
			return {}
		},
		props: {
			value: Boolean,
			orgId: {
				type: String
			},
			list: {
				type: Array,
				default: () => []
			},
			failList: {
				type: Array,
				default: () => []
			},
			contractCode: {
				type: String
			}
		},
		computed: {
			isShow: {
				get() {
					return this.value
				},
				set(val) {
					this.$emit('input', val)
				}
			}
		},
		methods: {
			createOrder() {
				if (this.list.length) {
					this.$store.commit("page/setContractProduct", {
						org_id: this.orgId,
						product: this.list.map(el => {
							return {
								pro_sum: el.qty,
								seller_source: el.seller_source,
								unit_id: el.unit_id,
								contract_code: this.contractCode
							}
						})
					});

					this.isShow = false
					this.$Router.push({
						name: 'createContractOrder'
					})
					
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.header {
		height: 100rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0 32rpx;

		.title {
			font-size: 36rpx;
			font-weight: bold;
		}

		.iconfont {
			font-size: 40rpx;
		}
	}

	.info {
		color: #FF7816;
		padding: 4rpx 32rpx;
		padding-bottom: 20rpx;
	}

	.content {
		height: 450rpx;
	}

	.list {
		background-color: #F3F4F6;
		border-radius: 8rpx;
		padding-left: 24rpx;
		margin: 0 32rpx;

		.item {
			padding-right: 20rpx;
			height: 100rpx;
			display: flex;
			align-items: center;
			border-bottom: #DDDDDD 1rpx solid;
		}
	}

	.footer {
		display: flex;
		align-items: center;
		padding: 20rpx;
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;

		.footer-botton {
			height: 100rpx;
			border-radius: 8rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 32rpx;
			background-color: #F3F4F6;
			color: #505255;
			flex: 1;
		}

		.theme-footer-botton {
			background-color: $theme-color;
			color: #FFFFFF;
			margin-left: 16rpx;
		}
	}
</style>
