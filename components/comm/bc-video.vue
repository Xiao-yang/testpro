<template>
	<view class="video">
		<view class="video_item" v-for="(item, index) in videoList" :key="index" @click="handlePre(item)">
			<view class="video_item_close" @click.stop="handleDel(index)" v-show="disClose">
				<u-icon name="close-circle-fill" color="#fd0002" size="22"></u-icon>
			</view>
			<u-icon name="play-right-fill" color="#81cbf8" size="25"></u-icon>
			视频
		</view>
		<view class="video_btn" @click="handleClick" v-if="videoList.length < maxCount">
			<u-icon name="camera-fill" color="#d3d4d6" size="26"></u-icon>
		</view>
		<bc-popup mode="center" :show="showVideo" :round="20" @close="handleCloseVideo">
			<view class="showVideo">
				<video :src="videoUrl" :autoplay="true" id="videoId"></video>
			</view>
		</bc-popup>
	</view>
</template>

<script>
	export default {
		props: {
			videoList: {
				type: Array,
				default: []
			},
			maxCount: {
				type: Number,
				default: 3
			},
			disClose: {
				type: Boolean,
				default: true
			},
			disShow: {
				type: Boolean,
				default: true
			},
			durationTime: {
				type: Number,
				default: 10
			}
		},
		data() {
			return {
				showVideo: false,
				videoUrl: ''
			}
		},
		methods: {
			handleClick() {
				if(!this.disShow) return
				plus.nativeUI.actionSheet({
					title: '',
					cancel: '取消',
					buttons: [{
						title: '拍摄'
					}, {
						title: '从相册选择'
					}]
				}, (e) => {
					if (e.index == 1) {
						this.shoot()
					} else if (e.index == 2) {
						this.album()
					}
				});
			},
			shoot() {
				plus.android.requestPermissions(['android.permission.CAMERA'],
					(e) => {
						if (e.deniedAlways.length > 0) {
							// 弹出提示框解释为何需要权限，引导用户打开设置页面开启  
							uni.showModal({
								title: '提示',
								content: '请打开手机相机相册功能（点击确定后在权限中授权相机相册功能）',
								// showCancel: false, // 不显示取消按钮
								success: (res) => {
									if (res.confirm) {
										this.getUrl()
									}
								}
							});
						} else if (e.deniedPresent.length > 0) { //权限被临时拒绝  
							// 弹出提示框解释为何需要权限，可再次调用plus.android.requestPermissions申请权限  
							uni.showModal({
								title: '提示',
								content: '请打开手机相机功能（点击确定后在权限中授权相机功能）',
								// showCancel: false, // 不显示取消按钮
								success: (res) => {
									if (res.confirm) {
										this.getUrl()
									}
								}
							});
						} else {
							plus.android.requestPermissions(['android.permission.READ_EXTERNAL_STORAGE'], (e) => {
								if (e.deniedAlways.length > 0) { //权限被永久拒绝  
									// 弹出提示框解释为何需要权限，引导用户打开设置页面开启  
									uni.showModal({
										title: '提示',
										content: '请打开相册存储功能（点击确定后在权限中授权相册存储功能）',
										// showCancel: false, // 不显示取消按钮
										success: (res) => {
											if (res.confirm) {
												this.getUrl()
											}
										}
									});
								} else if (e.deniedPresent.length > 0) { //权限被临时拒绝  
									// 弹出提示框解释为何需要权限，可再次调用plus.android.requestPermissions申请权限  
									uni.showModal({
										title: '提示',
										content: '请打开相册存储功能（点击确定后在权限中授权相册存储功能）',
										// showCancel: false, // 不显示取消按钮
										success: (res) => {
											if (res.confirm) {
												this.getUrl()
											}
										}
									});
								} else {
									//在此处可以进行操作可以使用uni.chooseImage()
									this.getUrl()
								}
							})
						}
					})


			},
			getUrl() {
				const VIDEOZOOM = 200;
				let MediaStore = plus.android.importClass('android.provider.MediaStore');
				let Intent = plus.android.importClass('android.content.Intent');
				let intent = new Intent('android.media.action.VIDEO_CAPTURE');
				intent.putExtra('android.intent.extra.videoQuality', 1);
				intent.putExtra('android.intent.extra.durationLimit', this.durationTime);
				let main = plus.android.runtimeMainActivity();
				main.startActivityForResult(intent, VIDEOZOOM);
				//获取返回参数  
				main.onActivityResult = (requestCode, resultCode, data) => {
					let context = main;
					plus.android.importClass(data);
					let uri = data.getData();
					let resolver = context.getContentResolver();
					plus.android.importClass(resolver);
					let cursor = resolver.query(uri, null, null, null, null);
					plus.android.importClass(cursor);
					cursor.moveToFirst();
					let column = cursor.getColumnIndexOrThrow(MediaStore.Video.Media.DATA);
					let filePath = cursor.getString(column);

					this.afterRead(filePath)
				};
			},
			album() {
				uni.chooseVideo({
					sourceType: ['album'],
					compressed: false,
					success: (res) => {
						this.afterRead(res.tempFilePath)
					}
				});
			},
			afterRead(file) {
				uni.showLoading({
					title: '上传中'
				});
				uni.uploadFile({
					url: this.$config.appUrl + 'api/upload_file/', // 仅为示例，非真实的接口地址
					filePath: file,
					header: {
						Token: uni.getStorageSync('auth_token')
					},
					name: "file",
					success: (res) => {
						uni.hideLoading();
						const data = JSON.parse(res.data);
						this.$emit('handleSus', data.data.image_url)
					},
					fail: (err) => {
						uni.hideLoading();
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			handleDel(event) {
				console.log(event);
				this.$emit('handleDel', event)
			},
			handlePre(item){
				this.videoUrl = item.url
				this.showVideo = true
			},
			handleCloseVideo(){
				this.videoUrl = ''
				this.showVideo = false
			}
		}
	}
</script>

<style lang="scss" scoped>
	.video {
		.video_item {
			margin: 0px 8px 8px 0px;
			position: relative;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			width: 80px;
			height: 80px;
			background-color: #f4f5f7;
			font-size: 22rpx;
			color: #a1a1a1;

			.video_item_close {
				position: absolute;
				right: 0;
				top: 0;
			}
		}

		.video_btn {
			margin: 0px 8px 8px 0px;
			display: flex;
			align-items: center;
			justify-content: center;
			width: 80px;
			height: 80px;
			background-color: #f4f5f7;
		}
		.showVideo{
			width: 100vw;
			height: 400rpx;
			video{
				width: 100%;
				height: 500rpx;
			}
		}
	}
</style>