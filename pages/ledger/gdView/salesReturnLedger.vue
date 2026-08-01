<template>
	<view>
		<LedgerList title="农药销售退货台账" :status="4" type="sales"></LedgerList>
	</view>
</template>

<script>
	import LedgerList from '../component/LedgerList.vue'
	export default {
		components:{
			LedgerList
		},
		data() {
			return {
				
			}
		},
		methods: {
			
		}
	}
</script>

<style>
	page{
		background-color: #f8f8f8;
	}
</style>
