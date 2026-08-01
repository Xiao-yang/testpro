<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="推广设置" :showBack="true"></bc-title>
		<view class="fn-box">
			<u-cell-group>
				<u-cell @click="handleClick2(1)" title="成为植保经理" :isLink="true" arrow-direction="right" value=""></u-cell>
				<u-cell @click="handleClick2(2)" title="推广转介绍信息" :isLink="true" arrow-direction="right" value=""></u-cell>
				<u-cell @click="handleClick2(3)" title="推广员列表" :isLink="true" arrow-direction="right" value=""></u-cell>
				<u-cell @click="handleClick2(4)" title="分润订单" :isLink="true" arrow-direction="right" value=""></u-cell>
			</u-cell-group>
		</view>
	</view>
</template>

<script defer>
	import { authInfo } from '@/api/user.js'
	export default {
		data() {
			return {
				promotionInfo: {}
			};
		},
		onLoad() {
			this.getUsrInfo()
		},
		methods: {
			handleClick2(index) {
				if(this.promotionInfo.id){
					if(index === 1){
						uni.navigateTo({
							url: "/pages/my/promotion"
						})
					}else if(index === 2){
						uni.navigateTo({
							url: "/pages/my/promotion/repostList"
						})
					}else if(index === 3){
						uni.navigateTo({
							url: "/pages/my/promotion/promoterList"
						})
					}else if(index === 4){
						uni.navigateTo({
							url: "/pages/my/promotion/shareOrder"
						})
					}
				}else{
					uni.$u.toast('您还未成为植保经理，即将前往申请');
					setTimeout(() =>{
						uni.navigateTo({
							url: "/pages/my/promotion"
						})
					},500)
				}
			},
			getUsrInfo(){
				authInfo().then(res=>{
					if(res.promotion_info?.id){ // 有推荐信息
						let newObj = uni.getStorageSync('userInfo')
						newObj.promotion_info = res.promotion_info
						uni.setStorageSync('userInfo', newObj)
						this.promotionInfo = res.promotion_info
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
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
        .fn-box {
        	width: 100%;
        	background: #fff;
        }
	}
</style>