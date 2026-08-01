<template>
	<view class="img1">
		<view class="btn1" v-if="imgList.length > 0" @click="handleDel">
			<image src="/static/images/auth/426.png" mode=""></image>
		</view>
		<image class="image" v-if="imgList.length <= 0" :src="bgImg" mode=""></image>
		<image class="image" style="border: 1rpx solid #00a0ac;" v-else :src="imgList[0].url" mode="aspectFill"></image>
		<u-upload :previewFullImage="false" class="load" :fileList="imgList" @afterRead="afterRead" name="3"
			multiple :maxCount="1"></u-upload>
		<view class="btn1" v-if="imgList.length > 0" @click="handlePre">
			<image src="/static/images/auth/427.png" mode=""></image>
		</view>
	</view>
</template>

<script>
	import config from '@/api/config.js'
	import { wsUpload } from '@/api/user.js'
	export default {
		props:{
			imgList: {
				type: Array,
				default: []
			},
			bgImg: {
				type: String,
				default: require('@/static/images/auth/423.png')
			}
		},
		data() {
			return {
				
			}
		},
		methods: {
			handleDel(){
				this.$emit('uploadDel')
			},
			handlePre(){
				uni.previewImage({
					urls: [this.imgList[0].url],
					current: '',
					fail: (err) =>{
						uni.$u.toast(err)
					}
				})
			},
			afterRead(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url)
			},
			uploadFiles(url, index) {
				uni.uploadFile({
					url: config.appUrl + "api/upload_image_to_wechat/",
					filePath: url,
					name: "image",
					success: (res) => {
						let obj = JSON.parse(res.data)
						this.imgList.push({
							url: obj.data.image_url
						})
						this.$emit('uploadSuccess', this.imgList, url)
					},
					fail: (err) => {
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
		}
	}
</script>

<style lang="scss" scoped>
    .img1{
    	position: relative;
    	margin-bottom: 20rpx;
    	display: flex;
    	align-items: center;
    	justify-content: center;
    	width: 100%;
    	height: 270rpx;
    	image{
    		width: 60%;
    		height: 100%;
    	}
		.image{
			margin: 0rpx 20rpx;
		}
    	.btn1{
    		width: 75rpx;
    		height: 75rpx;
    		image{
    			width: 75rpx;
    			height: 75rpx;
    		}
    	}
    	.load{
    		position: absolute;
    		left: 50%;
    		top: 50%;
    		transform: translate(-50%,-50%);
    		width: 60%;
    		height: 100%;
    		opacity: 0;
    		/deep/ .u-upload__button{
    			width: 100% !important;
    			height: 100% !important;
    		}
    	}
    }
</style>
