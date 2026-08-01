<template>
	<view class="box">
		<bc-title title="视频教程" :showBack="true"></bc-title>
		<video 
			:loop="true" 
			:title="videoTitle" 
			id="myVideo" 
			:src="videoUrl" 
			autoplay 
			controls 
			show-loading 
			:page-gesture="true">
		</video>
	</view>
</template>

<script defer>
	export default {
		data() {
			return {
				videoUrl: '',
				videoTitle: ''
			}
		},
		onLoad(options) {
			let data = JSON.parse(decodeURIComponent(options.video.replace(/%/g, '%25')))
			this.videoUrl = data.video_url
			this.videoTitle = data.title
		},
		methods: {
			
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		width: 100vw;
		height: 100vh;

		video {
			width: 100%;
			object-fit: fill;
			height: 100%;
			display: block;
		}
	}
</style>