<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="小程序网店" :showBack="true"></bc-title>
		<view class="fn-box">
			<u-cell-group>
				<u-cell @click="handleClick2(5)" title="开通小程序网店" :isLink="true" arrow-direction="right" value=""></u-cell>
				<u-cell @click="handleClick2(6)" title="小程序网店申请列表" :isLink="true" arrow-direction="right" value=""></u-cell>
				<u-cell @click="handleClick2(1)" title="店铺设置" :isLink="true" arrow-direction="right" value=""></u-cell>
				<u-cell @click="handleClick2(2)" title="商品分类设置" :isLink="true" arrow-direction="right" value=""></u-cell>
				<!-- <u-cell @click="handleClick2(3)" title="店铺小程序码分享" :isLink="true" arrow-direction="right" value=""></u-cell> -->
				<u-cell @click="handleClick2(4)" title="小程序订单" :isLink="true" arrow-direction="right" value=""></u-cell>
			</u-cell-group>
		</view>
	</view>
</template>

<script defer>
	export default {
		data() {
			return {};
		},
		methods: {
			handleClick2(index) {
			    if(index === 1){
					uni.showLoading({
						title: '加载中'
					});
					uni.navigateTo({
						url: "/pages/smallProgram/shopSeting"
					})
				}else if(index === 2){
					uni.navigateTo({
						url: "/pages/smallProgram/categorySeting"
					})
				}else if(index === 3){
					uni.navigateTo({
						url: "/pages/smallProgram/storeShareCode"
					})
				}else if(index === 4){
					uni.navigateTo({
						url: "/pages/smallProgram/smallOrder"
					})
				}else if(index === 5){
					uni.navigateTo({
						url: "/pages/smallProgram/appletApply/apply"
					})
				}else if(index === 6){
					uni.navigateTo({
						url: "/pages/smallProgram/appletApply/index"
					})
				}
			}
		}
	}
</script>

<style>
	page{
		background-color: #f8f8f8;
	}
</style>
<style lang="scss" scoped>
	.box {
		height: 100%;
		background-color: #f8f8f8;
        .fn-box {
        	width: 100%;
        	background: #fff;
        }
	}
</style>