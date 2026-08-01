<template>
	<view class="order-item bc-white bc-radius-10 bc-p-20 bc-m-b-20" @click="toUpdatePurchaseOrder(item)">
		<view class="order-item-header bc-row-between bc-align-center">
			<view class="order-item-header-left bc-align-center bc-fz-28 bc-l-h">
				<bc-image class="bc-m-r-4" src="/static/images/icon/9241.png" height="32" width="32"></bc-image>
				<view class="bc-line-1">{{item.order_seller_org_name}}</view>
				<bc-image src="/static/images/icon/8537.png" height="32" width="32"></bc-image>
			</view>
			<view class="bc-row-between bc-align-center">
				<u-tag text="合同订单" type="success" v-if="item.contract_code" size="mini" shape="circle" :border-color="activeColor" :color="activeColor" bg-color="#fff"/>
				<view :class="item.cls" class="bc-m-l-10">{{item.order_status_text}}</view>
			</view>
		</view>

		<view class="order-product bc-align-center">
			<view class="order-product-left">
				<bc-image :src="item.product_img" height="90" width="90" :radius="10" error-image='/static/icons/1613.png'></bc-image>
				<view class="order-product-header bc-line-2">
					{{item.product_name}}
				</view>
			</view>
			<view class="bc-text-right bc-flex-noshrink bc-flex-1">
				<view class="grey-txt bc-fz-24">{{item.shipping_method}}</view>
				<!-- <view>￥{{titleIndex === 0 ? item.production_amount :item.amount}}</view> -->
				<view>￥{{item.production_amount}}</view>
			</view>
		</view>

		<view class="bc-row-between">
			<view class="grey-txt bc-fz-24">
				商品数量: {{item.order_production}}
			</view>

			<view>
				<view class="grey-txt bc-fz-24 bc-text-right">下单时间: {{item.order_time}}</view>
				<view class="grey-txt bc-fz-24 bc-text-right bc-p-t-12">采购单号: {{item.order_code}}</view>
			</view>
		</view>
		<view class="bc-row-start bc-m-t-20" style="width: 100%;border: 1px solid #dddddd;"
			v-if="['0','1','4'].indexOf(item.order_status) == -1">

			<view class="bc-flex-5" style="border-right: 1px solid #dddddd">
				<view class="bc-fz-26 bc-text-center bc-p-col-10" style="background-color: #F8F8F8;">
					支付状态
				</view>
				<view class="bc-fz-24 bc-color-price bc-p-10">
					<view class="bc-row-between " style="line-height: 50rpx;">
						<text>累计支付货款</text><text>￥{{parseFloat(item.paid_amount) || '0'}}</text>
					</view>
					<view class="bc-row-between " style="line-height: 50rpx;">
						<text>剩余货款金额</text><text>￥{{parseFloat(item.received_amount) || '0'}}</text>
					</view>
					<view class="bc-row-between" style="line-height: 50rpx;"
						v-if="item.express_show == '1' && item.shipping_method != '自提'">
						<text>已支付运费</text><text>￥{{parseFloat(item.express_amount) || '0'}}</text>
					</view>
				</view>
			</view>

			<view class="bc-flex-3" style="border-right: 1px solid #dddddd">
				<view class="bc-fz-26 bc-text-center bc-p-col-10" style="background-color: #F8F8F8;">
					物流状态
				</view>
				<view class="bc-fz-24 bc-color-price bc-p-10">
					<view class="bc-text-center">
						<text class="bc-p-row-10 bc-radius-8"
							:style="{lineHeight:'50rpx',background: '#E7F5F6',color:activeColor}">{{item.shipping_method}}</text>
					</view>
					<view class="bc-text-center" style="line-height: 50rpx;">
						{{item.express_status_text}}
					</view>
					<view class="bc-text-center" style="line-height: 50rpx;">
						{{item.express_payment_status}}
					</view>
				</view>
			</view>

			<view class=" bc-flex-3">
				<view class="bc-fz-26 bc-text-center bc-p-col-10" style="background-color: #F8F8F8;">
					售后状态
				</view>
				<view class="bc-fz-24  bc-p-10">
					<view class="bc-text-center" style="line-height: 50rpx;">
						售后:{{item.after_sale_status || '暂无'}}
					</view>
					<view class="bc-text-center" style="line-height: 50rpx;">
						货损:{{item.express_loss_status || '暂无'}}
					</view>
				</view>
			</view>
		</view>
		<view class="bc-row-end bc-align-center bc-p-t-20" v-if="item.order_status == '2' || item.order_status == '3'">
			<!-- 不是合同单或者合同单生效中 -->
			<view class="more-order" @click.stop="moreOrder" v-if="!item.contract_code || item.contract_status === '3'">
				再来一单
			</view>
			
		</view>
	</view>
</template>

<script>
	
	export default {
		data() {
			return {
				activeColor: this.$config.themeColor,
			}
		},
		props: {
			item: {
				type: Object,
				default: () => {
					return {}
				}
			}
		},
		methods: {
      toUpdatePurchaseOrder(item){
				this.$emit('toUpdatePurchaseOrder',item)
			},
			moreOrder(){
				if (this.item.contract_code) {
					const list = this.item.order_production_list.filter(el => el.status !== '2')
					const failList = this.item.order_production_list.filter(el => el.status === '2')
					console.log(list,failList)
					if (!list.length || failList.length) { // 商品全部失效或部分失效
						this.$emit('invalid',list,failList,this.item.order_seller_org_id,this.item.contract_code)
					} else { // 没有失效
						this.$store.commit("page/setContractProduct", {
							org_id: this.item.order_seller_org_id,
							product: list.map(el => {
								return {
									pro_sum: el.qty,
									seller_source: el.seller_source,
									unit_id: el.unit_id,
									contract_code: this.item.contract_code
								}
							})
						});
						
						this.$Router.push({
							name: 'createContractOrder'
						})
					}
				} else {
					this.$Router.push({
						path: '/pages/purchase/quick',
						query:{
							order_code:this.item.order_code
						}
					})
				}
			}
		}
	}
</script>

<style lang="scss">
	.order-item {
		.order-item-header {
			.order-item-header-left {
				display: flex;
				max-width: 70%;
			}
		}

		.order-product {
			display: flex;
			height: 130rpx;

			.order-product-left {
				display: flex;

				.order-product-header {
					margin-left: 14rpx;
					width: 376rpx;
					line-height: 44rpx;
				}
			}
		}
	}
	.red-txt {
		color: #ff3e16;
	}
	
	.orange-txt {
		color: #ff9b0d;
	}
	
	.yellow-txt {
		color: #ffbf40;
	}
	
	.gray-txt {
		color: #999;
	}
	
	.grey-txt {
		color: #333;
	}
	.more-order{
		padding: 10rpx 20rpx;
		background: $theme-color;
		color: #fff;
		border-radius: 8rpx;
		font-size:28rpx;
	}
</style>
