<template>
	<view>
		<LedgerList title="农药采购台账" :status="1" type="purchase"></LedgerList>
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
