<template>
	<view class="bc-p-30" style="background: #fff;">
		<view class="bc-row-between bc-m-b-30">
			<text style="color: #000;" class="bc-fz-32 bc-f-w-4">商品金额</text>
			<view class="">
				<text class="bc-fz-24">￥</text>
				<text class="bc-fz-32">{{productionAmount}}</text>
			</view>
		</view>
		<view class="bc-row-between  bc-m-b-30">
			<text style="color: #000;" class="bc-fz-32 bc-f-w-4">商品优惠</text>
			<view class="">
				<text class="bc-fz-24">￥</text>
				<text class="bc-fz-32">{{orderDiscount}}</text>
			</view>
		</view>
		<view class="bc-row-end bc-align-center">
			<text style="color: #000;" class="bc-fz-26 bc-m-r-10">共<text class="bc-p-row-10">{{productionNum}}</text>件</text>
			<text style="color: #000;" class="bc-fz-26 bc-m-r-10">合计：</text>
			<view class="bc-color-price">
				<text class="bc-fz-26" style="font-weight: bold;">￥</text>
				<text class="bc-fz-36" style="font-weight: bold;">{{totalPrice}}</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props:{
			productionAmount:{
				type:String,
				default:''
			},
			orderDiscount:{
				type:String	,
				default:''
			},
			productionNum:{
				type:Number	
			},
			totalPrice:{
				type:String	,
				default:''
			},
		}
	}
	
</script>

<style>
</style>
