<template>
	<view>
		<u-upload-permission :deletable="deletable" :disabled="dis" :fileList="imgList" @afterRead="afterRead" @delete="deletePic" name="1" :multiple="multiple"
			:maxCount="maxCount" :previewFullImage="preview"></u-upload-permission>
	</view>
</template>

<script>
	import { aliVerify } from '@/api/user.js'
	export default {
		props:{
			imgList: {
				type: Array,
				default: []
			},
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
					title: '上传中',
					mask: true
				});
				const {
					file
				} = item;
				console.log(file,1111111111111);
				if(Array.isArray(file)){
					file.forEach(item =>{
						this.uploadFlie(item.url)
					})
				}else{
					this.uploadFlie(file.url)
				}
			},
			uploadFlie(url){
				uni.uploadFile({
					url: this.$config.appUrl + 'api/upload_file/', // 仅为示例，非真实的接口地址
					filePath: url,
					header: {
						Token: uni.getStorageSync('auth_token')
					},
					name: "file",
					formData: {
						user: "test"
					},
					success: (res) => {
						const data = JSON.parse(res.data);
						aliVerify({
							user_id: 0,
							text: "",
							img_url: data.data.image_url,
							requests_type: 1
						}).then(res =>{
							this.$emit('uploadSuccess',data.data.image_url)
						}).catch(err =>{
							uni.$u.toast(err.msg);
						}).finally(() =>{
							uni.hideLoading();
						})
					},
					fail: (err) => {
						uni.hideLoading();
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			deletePic(event) {
				this.$emit('uploadDelete',event)
			},
		}
	}
</script>

<style>

</style>
