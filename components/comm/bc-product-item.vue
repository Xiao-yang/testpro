<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="bc-row-start bc-full-x" @click="toProduct">
		<bc-image class="bc-m-r-10" :src='item.compress_img || item.img' width="100"
			height="100"></bc-image>
		<view class="bc-col-between bc-flex-1">
			<view>
				<view class="u-line-2 bc-m-b-10" style="font-size: 26rpx;">
					{{ item.product_name }}
				</view>
				<view class="bc-flex-warp bc-m-b-10">
					<text class="bc-fz-24 bc-m-r-10"
						style="background: #f3f3f3;color: #999;padding: 0rpx 8rpx;font-size: 24rpx;">{{ item.desc }}</text>
				</view>
			</view>
			<view class=" bc-row-between bc-align-center">
				<view class="bc-color-price">
					<text style="font-size: 28rpx;">￥</text>
					<text style="font-size: 26rpx;">{{item.price}}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props:{
			item:{
				type:Object
			},
			type:{
				type:String,
				default:'number',
				validator:function(val){
					return ['number','checkbox','null','amount'].indexOf(val) !== -1;
				}
			}
		},
		data(){
			return {
				
			}
		},
		methods: {
			toProduct() {
				uni.navigateTo({
					url: `/pages/nongzi/product/publicProductDetail?product_id=${this.item.product_id}&org_id=${this.item.org_id}&unit_id=${this.item.unit_id}`,
				})
			}
		}
	}
</script>

<style>
</style>
