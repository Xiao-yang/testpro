<template>
	<view class="box">
		<bc-title title="资质证照" :showBack="true"></bc-title>
		<view style="font-size: 26rpx;">
			<u-cell v-for="(item, index) in list" :key='index' :title="item.title" @click="handleGoPage(item)">
				<view slot="icon">
				</view>
				<view slot='value'>{{item.value}}</view>
				<view slot="right-icon">
					<u-icon v-if="item.icon" :name="'arrow-right'"></u-icon>
				</view>
			</u-cell>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				list: [
					{ title: '营业执照', value: '', icon: true , url: [
						'https://static.suzi.com.cn/files/99516ff373bc45dda01f57fc607199bc.jpg'
					]},
					{ title: '增值电信业务经营许可证', value: '', icon: true, url: [
						'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20235901/17014211839158344304',
						'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20235901/17014211836056821040',
						'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20235901/17014211837603421750'
					]},
					{ title: '仅销售预包装食品备案', value: '', icon: true, url: [
						'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20235901/17014211830069236202'
					]},
					{ title: '质量管理体系认证证书', value: '', icon: true, url: [
						'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20230001/17014212394050098055'
					]},
					{ title: '高新技术企业证书', value: '', icon: true, url: [
						'https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20230001/17014212392925145008'
					]},
					{ title: '农药经营许可证', value: '', icon: true, url: [
						'https://static.suzi.com.cn/files/483d80c3c6834951be13c8c525f01815.jpg'
					]},
				],
			};
		},
		onLoad() {
		},
		methods: {
			handleGoPage(item){
				uni.navigateTo({
					url: `/pages-my/about/license?title=${item.title}&url=` + encodeURIComponent(JSON.stringify(item.url))
				})
			}
		}
	}
</script>
<style lang="scss">
	.box {
	}
</style>
