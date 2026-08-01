<template>
	<view class='box'>
		<u-popup :show="show" mode="center" :round="10">
			<view class="pop">
				<view class="close" v-if="cancleBtn" @click="cancel">
					<u-icon name="close" color="#dedede" size="40rpx"></u-icon>
				</view>
				<view class="image">
					<image src="/static/icons/update-modal.png" mode=""></image>
				</view>
				<view class="info">
					<view class="title">
						{{updateData.last_version_str}}版本 更新内容
					</view>
					<view class="text">
						{{updateData.update_content}}
					</view>
				</view>
				<view class="btn" v-if="updateBtn">
					<view class="update" @click="confirm">
						立即更新
					</view>
					<view class="no_update" v-if="cancleBtn" @click="cancel">
						暂不更新
					</view>
				</view>
				<view class="progress" v-else>
					<progress class="progress" :border-radius="35" :percent="percent" activeColor="#6cd12d"
						stroke-width="8" />
					<view style="font-size: 24rpx;margin-top: 10rpx;">
						<text>正在下载，请稍后 ({{downloadedSize}}/{{packageFileSize}}M)</text>
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				percent: 0,
				updateBtn: true,
				cancleBtn: false,
				downloadedSize: 0,
				packageFileSize: 0
			}
		},
		computed: {
		    updateData() {
		        return this.$store.state.updateAppData
		    },
			show() {
			    return this.$store.state.isUpdateApp
			}
		},
		watch: {
			show: {
				handler(newVal, oldVal){
					if(newVal){
						uni.hideTabBar()
						if (this.updateData.version_type === 1 || this.updateData.version_type === 4) {
							this.cancleBtn = true;
						}
					}else{
						uni.showTabBar()
					}
				},
				immediate: true
			}
		},
		methods: {
			cancel() {
				this.$store.commit('closeUpdateApp');
			},
			confirm() {
				if (this.updateData.full_download_url.includes('.apk')) {
					this.updateBtn = false;
					this.cancleBtn = false;
					this.download();
				}else{
					uni.$u.toast('下载路径缺失，稍后再试！');
				}
			},
			download() {
				let platforms = uni.getSystemInfoSync().platform
				if(platforms === 'ios'){ // 判断是否为ios， ios跳转苹果商城下载更新
				    plus.runtime.launchApplication({
				    	action: "itms-apps://itunes.apple.com/cn/app/id6762761821"
				    });
				}else{
					let that = this;
					const downloadTask = uni.downloadFile({
						url: this.updateData.full_download_url,
						success: res => {
							if (res.statusCode === 200) {
								plus.runtime.install(
									res.tempFilePath, {
										force: true
									},(e) =>{
										// 非强制更新在下载完后关闭更新弹窗
										if (this.updateData.version_type === 1 || this.updateData.version_type === 4) {
											this.$store.commit('closeUpdateApp');
										}else{
											this.updateBtn = true;
										}
									}
								);
							}
						}
					});
					// 进度条
					downloadTask.onProgressUpdate(res => {
						this.percent = res.progress;
						this.downloadedSize = (res.totalBytesWritten / Math.pow(1024, 2)).toFixed(2);
						this.packageFileSize = (res.totalBytesExpectedToWrite / Math.pow(1024, 2)).toFixed(2);
					});
				}
			}
		}
	}
</script>

<style lang='scss' scoped>
	.box {
		.pop{
			position: relative;
			padding: 0rpx 40rpx 40rpx 40rpx;
			display: flex;
			align-items: center;
			flex-direction: column;
			text-align: center;
			width: 70vw;
			
			.close{
				position: absolute;
				right: 15rpx;
				top: 15rpx;
			}
			.image{
				display: flex;
				align-items: center;
				justify-content: center;
				width: 100%;
				height: 300rpx;
		        image{
					width: 200rpx;
					height: 200rpx;
				}
			}
			.info{
				.title{
					margin-bottom: 20rpx;
					color: $theme-color;
					font-weight: bold;
					font-size: 30rpx;
				}
				.text{
					margin-bottom: 10rpx;
					font-size: 26rpx;
				}
			}
			.btn{
				margin-top: 20rpx;
				width: 100%;
				.update{
					width: 100%;
					height: 76rpx;
					line-height: 76rpx;
					font-size: 28rpx;
					background-color: $theme-color;
					color: #fff;
					border-radius: 5rpx;
				}
				.no_update{
					margin-top: 20rpx;
					width: 100%;
					height: 76rpx;
					line-height: 76rpx;
					font-size: 28rpx;
					background-color: #fff;
					color: $theme-color;
					border: 1rpx solid $theme-color;
					border-radius: 5rpx;
				}
			}
			.progress{
				width: 100%;
				font-size: 26rpx;
			}
		}
	}
</style>