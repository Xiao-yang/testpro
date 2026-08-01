<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="title" :showBack="true"></bc-title>
		<view class="content">
			<view class="img">
				<image :src="banner" mode="widthFix"></image>
			</view>
			<view class="btn" @click="handleGo">
				<view class="">
					点 击 邀 请
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		memberDayDetail,
		dotLogListCreate
	} from '@/api/mall.js'
	export default {
		data() {
			return {
				title: '推广活动',
				banner: '',
				desc: '',
				enterTime: '',
				outTime: '',
				stayTime: '',
				dotId: '',
				activityId: ''
			}
		},
		onLoad(options) {
			this.activityId = options.id
			this.getActivityDetail(options.id)
			this.handleCreatedLog(1)
		},
		onShow(){
			this.enterTime = new Date();
		},
		onHide(){
			this.outTime = new Date();
			this.stayTime = this.outTime.getTime() - this.enterTime.getTime();
			this.handleCreatedLog((this.stayTime/1000).toFixed(2))
		},
		onUnload() {
			this.outTime = new Date();
			this.stayTime = this.outTime.getTime() - this.enterTime.getTime();
			this.handleCreatedLog((this.stayTime/1000).toFixed(2))
		},
		methods: {
			getActivityDetail(id) {
				memberDayDetail({id}).then(res => {
					this.title = res.name
					this.banner = res.banner
					this.desc = res.desc
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleGo(){
				uni.navigateTo({
					url: "/pages/mall/home/activity/extendDetail"
				})
			},
			handleCreatedLog(time){
				dotLogListCreate({
					dot_id: this.dotId,
					order_id: '',
					goods_id: '',
					activity_id: this.activityId,
					dot_type: 4,
					path: this.$mp.page.route,
					context: '推广活动',
					hold_time: Number(time)
				}).then(res => {
					this.dotId = res.dot_id
				})
			}
		}
	}
</script>

<style>
	page{
		background-color: #ff6d4b;
	}
</style>
<style lang="scss" scoped>
	.box {
		padding-bottom: 180rpx;
		width: 100vw;
		.content {
			width: 100%;
			.img{
				image{
					width: 100%;
				}
			}
			.btn{
				position: fixed;
				left: 50%;
				bottom: 80rpx;
				transform: translate(-50%, 0);
				view{
					padding: 5rpx 0rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					width: 65vw;
					color: #fff;
					font-size: 45rpx;
					font-weight: bold;
					border-radius: 50rpx;
					background: linear-gradient(90deg, #da1a15 25%, #da1a15 25%,#da1a15 25%, #e25a27 55%, #e25a27 25%);
					box-shadow: 0rpx 0rpx 24rpx -7rpx;
				}
			}
		}
	}
</style>
