<template>
	<view class="">
		<bc-popup :show="showExport" mode="bottom" :round="10" @close="handleClose1">
			<view class="lately_title">导出成功</view>
			<view class="pop_btn">
				<view class="pop_btn_item" @click="handleSave">
					<view class="img">
						<image src="/static/images/xs.png" mode=""></image>
					</view>
					保存到本地
				</view>
				<view class="pop_btn_item" @click="handleShare">
					<view class="img">
						<image src="/static/images/jh.png" mode=""></image>
					</view>
					分享
				</view>
			</view>
		</bc-popup>
		<view class="pops" v-show="showQr" @click="handleClose2">
			<view class="main_box" @click>
				<canvas canvas-id="qrcode" style="width: 450rpx; height: 450rpx;"></canvas>
			</view>
		</view>
	</view>
</template>

<script>
	import uQRCode from '@/assets/js/uqrcode.js'
	export default {
		props: {
			showExport: {
				type: Boolean,
				default: false
			},
			fileUrl:{
				type: String,
				default: ''
			},
			orderName:{
				type: String,
				default: '销售订单'
			}
		},
		data() {
			return {
				showQr: false
			}
		},
		methods:{
			handleClose1(){
				this.$emit('handleClose1')
			},
			handleClose2(){
				this.showQr = false
			},
			handleSave() {
				let fileName = `${this.orderName}${Date.now()}.xlsx`
				let fullDownloadPath = `file:///storage/emulated/0/${this.orderName}/` + fileName
				let filename = fullDownloadPath // 利用保存路径，实现下载文件的重命名
				let dtask = plus.downloader.createDownload(this.fileUrl, {
					filename
				}, (d, status) => { // d为下载的文件对象 status下载状态
					console.log('createDownload 下载成功', d)
					if (status === 200) {
						uni.showToast({
							title: '成功保存到' + this.orderName + '文件夹',
							icon: 'none',
							duration: 2000
						})
						let fileSaveUrl = plus.io.convertLocalFileSystemURL(d.filename)
						uni.openDocument({
							filePath: fileSaveUrl,
							success: (res2) => {
								console.log(res2);
							},
							fail: (err1) => {
								console.log(err1);
							},
						});
						console.log('fileSaveUrl', fileSaveUrl)
					} else {
						uni.$u.toast('下载失败,请重试');
						console.log('dtask.state 下载失败', dtask.state)
					}
				})
				dtask.start() //启用
			},
			handleShare() {
				uni.showLoading({
					title: '加载中'
				});
				this.showQr = true
				uQRCode.make({
					canvasId: 'qrcode',
					componentInstance: this,
					text: this.fileUrl,
					size: uni.upx2px(450),
					margin: 20,
					backgroundColor: '#ffffff', //背景颜色
					foregroundColor: '#000000',
					fileType: 'jpg',
					correctLevel: uQRCode.defaults.correctLevel,
				}).then(res => {
					uni.hideLoading();
					uQRCode.make({
						canvasId: 'qrcode',
						componentInstance: this,
						text: this.fileUrl,
						size: uni.upx2px(450),
						margin: 20,
						backgroundColor: '#ffffff', //背景颜色
						foregroundColor: '#000000',
						fileType: 'jpg',
						correctLevel: uQRCode.defaults.correctLevel,
					}).then(res => {
						uni.hideLoading();
					})
				}).catch(err => {
					uni.hideLoading();
					uni.$u.toast(err.msg);
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.lately_title {
		padding: 20rpx 0rpx;
		box-sizing: border-box;
		width: 100%;
		text-align: center;
		font-size: 28rpx;
		font-weight: bold;
		background-color: #fff;
		border-radius: 40rpx 40rpx 0rpx 0rpx;
	}
	
	.pop_btn {
		display: flex;
		align-items: center;
		justify-content: space-around;
		padding: 10rpx 30rpx 50rpx;
		box-sizing: border-box;
		width: 100%;
	
		// height: 200rpx;
		.pop_btn_item {
			padding: 20rpx;
			box-sizing: border-box;
			display: flex;
			align-items: center;
			justify-content: center;
			flex-direction: column;
			font-size: 26rpx;
	
			.img {
				width: 120rpx;
				height: 120rpx;
	
				image {
					width: 120rpx;
					height: 120rpx;
				}
			}
		}
	}
	.pops {
		position: fixed;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		background-color: rgba(0, 0, 0, 0.6);
		z-index: 999999;
	
		.main_box {
			position: fixed;
			left: 50%;
			top: 50%;
			transform: translate(-50%, -50%);
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			width: 100%;
			height: 600rpx;
			background-color: #fff;
	
			.tip {
				font-size: 24rpx;
			}
		}
	}
</style>