<template>
	<view>
		<u-upload accept="video" :deletable="deletable" :disabled="dis" @afterRead="afterRead" @delete="deletePic" name="1" :multiple="multiple"
			:maxCount="maxCount" :compressed="false"></u-upload>
	</view>
</template>

<script>
	export default {
		props:{
			// videoList: {
			// 	type: Array,
			// 	default: []
			// },
			maxCount: {
				type: Number,
				default: 1
			},
			preview: {
				type: Boolean,
				default: true
			},
			dis: {
				type: Boolean,
				default: false
			},
			deletable: {
				type: Boolean,
				default: true
			},
			multiple: {
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				
			}
		},
		methods: {
			afterRead(item) {
				uni.showLoading({
					title: '上传中'
				});
				const {
					file
				} = item;
				uni.uploadFile({
					url: this.$config.apiUrl + 'upload', // 仅为示例，非真实的接口地址
					filePath: file.url,
					name: "file",
					success: (res) => {
						uni.hideLoading();
						const data = JSON.parse(res.data);
						this.$emit('uploadVideoSuccess',data.data)
					},
					fail: (err) => {
						uni.hideLoading();
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			deletePic(event) {
				this.$emit('uploadVideoDelete',event)
			},
		}
	}
</script>

<style>

</style>
