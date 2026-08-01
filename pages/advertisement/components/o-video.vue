<template>
	<view>
		<video :ref="`playVideoRef-${index}`" class="video" :id="`video-${index}`" :autoplay="true" :src="item.video_url" :poster="item.video_image"
			preload="meta" :muted="muted" :show-loading="true"
			:enable-progress-gesture="controls" :controls="controls" :show-center-play-btn="false"
			:style="{'height': height +'px'}" :play-strategy="2" :key="key" @waiting="onWaiting" @play="onPlay"
			@pause="onPause" @ended="onEnded" @error="onError" @timeupdate="onTimeupdate"
			@fullscreenchange="onFullscreenchange" @tap.stop="change">
		</video>
		<!-- 暂停时播放按钮 -->
		<view class="play_btn" :style="{left:`${width/2}px`,top:`${height/2}px`}" v-if="showPlayBtn">
			<image src="/static/play.png" style="height: 28rpx;width: 28rpx;"></image>
		</view>
		<!-- loading -->
		<image class="loading" :style="{left:`${width/2}px`,top:`${height/2}px`}" src="/static/loading.gif"
			v-if="loading"></image>
		<!-- 标题及小标题 -->
		<view class="info">
			<view class="goods" v-if="item.goods_list.length > 0">
				<view style="flex-direction: row;margin: 20rpx 0rpx;background-color: #fff;padding: 8rpx;border-radius: 20rpx;" @click="handleGoDetail(1, item.goods[0])">
					<view style="">
						<image style="width: 120rpx;height: 120rpx;border-radius: 15rpx;" :src="item.goods_list[0].goods_image" mode=""></image>
					</view>
					<view style="padding: 10rpx 10rpx 0rpx 15rpx;justify-content: space-between;flex: 1;">
						<view class="width: 100%;">
							<text style="font-size: 30rpx;lines: 1;text-overflow: ellipsis;">
								{{item.goods_list[0].goods_name}}
							</text>
						</view>
						<view style="width: 100%;flex-direction: row;align-items: center;justify-content: space-between;color: #ff5301;font-weight: bold;">
							<view style="flex-direction: row;align-items: flex-end;">
								<text style="font-size: 26rpx;color: #ff5301;font-weight: bold;">￥</text>
								<text style="font-size: 36rpx;color: #ff5301;font-weight: bold;">
									{{item.goods_list[0].goods_sale_price}}
								</text>
							</view>
							<view style="background-color: #ff4b6e;border-radius: 20rpx;">
								<text style="padding: 10rpx 20rpx;font-size: 28rpx;color: #fff;">购买</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<text class="text title">{{item.title}}</text>
			<text class="text"
				style="margin-top: 15rpx;font-size: 26rpx;line-height: 30rpx;">{{item.video_note}}</text>
			
			<view class="coupon" v-if="item.coupon_list.length > 0" @click="handleGoDetail(2, item.coupon[0])"
			    style="flex-direction: row;align-items: center;justify-content: center;background-color: #ff4b6e;padding: 20rpx 0rpx;margin-top: 20rpx;">
				<text style="font-size: 30rpx;color: #fff;">立即领券</text>
				<image src="/static/right.png" style="height: 24rpx;width: 24rpx;margin-left: 8rpx;"
					mode="aspectFill"></image>
			</view>
		</view>
	</view>
</template>

<script>
	// #ifndef MP-WEIXIN
	// 获取系统状态栏的高度
	let systemInfo = uni.getSystemInfoSync();
	// #endif
	export default {
		name: "o-video",
		model: {
			prop: 'value',
			event: 'input' // event 后的值必须是input,其他值无效。
		},
		props: {
			// 视频信息
			item: {
				type: Object,
				default: () => {}
			},
			// 下标
			index: {
				type: Number,
				default: -1
			},
			// 当前播放的第几项
			current: {
				type: Number,
				default: 0
			},
			isPlay: {
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				width: systemInfo.windowWidth,
				height: systemInfo.windowHeight,
				key: new Date().getTime(),
				videoContext: null,
				showPlayBtn: false,
				loading: false,
				lineWidth: 0,
				currentTime: 0,
				duration: 0,
				muted: false,
				playing: true,
				isZan: false,
				isSc: false,
				controls: false,
				isFullscreen: false,
				timer: null
			};
		},
		watch: {
			current: {
				handler(val) {
					val == this.index ? this.play() : this.pause()
				}
			},
			playing: {
				handler(val) {
					// 保持屏幕常亮
					uni.setKeepScreenOn({
						keepScreenOn: val
					});
				}
			},
			isPlay: {
				handler(val) {
					val ? this.play() : this.pause()
				}
			}
		},
		mounted() {
			this.videoContext = uni.createVideoContext(`video-${this.index}`)
		},
		methods: {
			handleGoDetail(type, id){
				if(type === 1){
					uni.navigateTo({
						url: "/pages/mall/home/goods/goodsDetail?id=" + id
					})
				}else if(type === 2){
					uni.navigateTo({
						url: "/pages/mall/home/coupon/couponDetail?id=" + id
					})
				}
			},
			change() {
				if (!this.isFullscreen) {
					this.playing ? this.pause() : this.play()
				}
			},
			play() {
				this.videoContext.play()
			},
			pause() {
				this.videoContext.pause()
			},
			seek(){
			    this.videoContext.seek(0)	
			},
			fullScreen() {
				this.videoContext.requestFullScreen()
			},
			onFullscreenchange(e) {
				this.isFullscreen = e.detail.fullScreen
				this.controls = e.detail.fullScreen
			},
			onEnded() {
				console.log("onEnded");
				this.currentTime = 0
				this.videoContext.exitFullScreen()
				this.$emit('ended')
				setTimeout(() => {
					this.key = new Date().getTime()
				}, 150)
			},
			onError() {
				console.log("onError");
				if (this.current == this.index) {
					uni.showToast({
						title: '播放失败',
						duration: 1000,
						icon: 'none'
					})
					setTimeout(() => {
						this.key = new Date().getTime()
						this.onEnded()
					}, 1000)
				}
			},
			onPlay() {
				if (this.current != this.index) {
					this.videoContext.pause()
					this.playing = false
				} else {
					this.playing = true
					this.showPlayBtn = false
					this.loading = false
				}
			},
			onPause() {
				this.showPlayBtn = true
				this.playing = false
			},
			onWaiting() {
				this.loading = true
			},
			onTimeupdate(e) {
				if (this.loading) this.loading = false
				if (!this.playing) this.playing = true
				if (!this.duration || this.duration == '00:00') this.duration = this.secondToTime(e.detail.duration, 1)
				this.currentTime = this.secondToTime(e.detail.currentTime)
				this.lineWidth = e.detail.currentTime / e.detail.duration * this.width
			},
			secondToTime(s, n) {
				const t = parseInt(s)
				const hours = Math.floor(t / (60 * 60));
				const seconds = t % (60 * 60)
				const minutes = Math.floor(seconds / 60);
				const seconds2 = seconds % 60
				if (hours > 0) {
					return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds2.toString().padStart(2, '0')}`;
				} else {
					return `${minutes.toString().padStart(2, '0')}:${seconds2.toString().padStart(2, '0')}`;
				}
			}
		},
	}
</script>

<style lang="scss" scoped>
	.video {
		width: 750rpx;
		background-color: #000000;
	}

	.text {
		color: #fff;
		font-size: 28rpx;
	}

	.info {
		position: absolute;
		z-index: 100;
		left: 0;
		bottom: 0;
		width: 750rpx;
		padding: 30rpx 140rpx 50rpx 30rpx;

		.title {
			font-size: 32rpx;
			max-width: calc(750rpx - 140rpx - 60rpx);
		}

		.des {
			background-color: rgba(255, 255, 255, .1);
			border-radius: 10rpx;
			padding: 15rpx 20rpx;

			.text {
				font-size: 24rpx;
			}
		}
		
		.goods{
			.goods_btn{
				padding: 18rpx 0rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				width: 500rpx;
				background-color: #ff5301;
			}
		}
	}

	.play_btn {
		height: 68rpx;
		width: 68rpx;
		border-radius: 50%;
		background-color: rgba(0, 0, 0, .5);
		position: absolute;
		margin-left: -34rpx;
		margin-top: -34rpx;
		align-items: center;
		justify-content: center;
		padding-left: 10rpx;
	}

	.loading {
		position: absolute;
		height: 60rpx;
		width: 60rpx;
		margin-left: -30rpx;
		margin-top: -30rpx;
	}
</style>