<template>
	<view class="box">
		<bc-title title="广东农药采购台账" rightBtn="设置" @rightClick="handleGo" :showBack="true"></bc-title>
		<ledger title="广东" @handleClick="handleClick"></ledger>
	</view>
</template>

<script>
	import ledger from './component/ledger.vue'
	export default {
		components:{
			ledger
		},
		data() {
			return {
			}
		},
		onLoad() {
		},
		methods: {
			handleGo(){
				uni.navigateTo({
					url: "/pages/ledger/gdView/setting"
				})
			},
			handleClick(index){
				if(index === 1){
					uni.navigateTo({
						url: "/pages/ledger/gdView/purchaseLedger"
					})
				}else if(index === 2){
					uni.navigateTo({
						url: "/pages/ledger/gdView/salesLedger"
					})
				}else if(index === 3){
					uni.navigateTo({
						url: "/pages/ledger/gdView/purchaseReturnLedger"
					})
				}else if(index === 4){
					uni.navigateTo({
						url: "/pages/ledger/gdView/salesReturnLedger"
					})
				}else if(index === 5){
					uni.navigateTo({
						url: "/pages/law/index"
					})
				}else if(index === 6){
					uni.navigateTo({
						url: "/pages/ledger/suggest/index"
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
    .box{
		padding: 20rpx;
	}
</style>
