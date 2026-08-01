<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="bc-p-20">
		<bc-title title="宝乡通协议" :showBack="true"></bc-title>
		<view slot="header-title" class="bc-line-1">
			{{name}}
		</view>
		<view class="box">
			<mp-html :content="strings" />
		</view>
	</view>
</template>

<script>
	import { getAgreementDetail } from '@/api/user.js'
	export default {
		data() {
			return {
				name: '',
				strings: ''
			}
		},
		onLoad(options) {
			this.getAgreementDetail(options.code)
		},
		methods:{
			getAgreementDetail(code){
				getAgreementDetail({article_id: Number(code)}).then(res =>{
					this.strings = res.content
					this.name = res.title
				}).catch(err =>{
					console.log(err);
				})
			}
		}
	}
</script>


<style lang="scss" scoped>
	view{
		margin: 20rpx 0;
		font-size: 26rpx;
		color: #515256;
	}
</style>
