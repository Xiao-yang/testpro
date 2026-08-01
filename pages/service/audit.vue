<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="认证列表" :showBack="true"></bc-title>
		<view class="item" v-for="(item,index) in list" :key="index" @click="handleGo(item.business_code)">
			<view class="left">
				<view class="">
					发起时间: {{item.apply_time}}
				</view>
				<view class="">
					审核状态: 
					<text :style="{color: item.applyment_state == 1 ? '#339ce1' : item.applyment_state == 2 ? '#59b181' : 'red'}">{{item.applyment_state_info}}</text>
				</view>
			</view>
			<view class="icon">
				<u-icon name="arrow-right" size="40rpx"></u-icon>
			</view>
		</view>
		<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
	</view>
</template>

<script>
	import { companyApplymentWechatPayList } from "@/api/pay.js"
	export default {
		data() {
			return {
				loadStatus: 'loading',
				list: [],
				params: {
					order_by: "",
					page: 1,
					size: 20
				},
			}
		},
		onLoad() {
			this.getList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getList()
			}, 100);
		},
		methods: {
			handleGo(code){
				uni.navigateTo({
					url: "/pages/service/auditResult?code=" + code
				})
			},
			getList(){
				companyApplymentWechatPayList(this.params).then(res => {
					if (this.params.page == 1) {
						this.list = res.list
					} else {
						this.list = [...this.list, ...res.list]
					}
					if (this.list.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.list.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getList()
			}
		}
	}
</script>

<style lang="scss" scoped>
    .box{
		.item{
			padding: 10rpx 20rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			box-sizing: border-box;
			background-color: #e8f5fe;
			font-size: 26rpx;
			border-bottom: 1rpx solid #fff;
			.left{
			}
		}
	}
</style>
