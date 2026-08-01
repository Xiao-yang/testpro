<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="票据" :showBack="true"></bc-title>
		<view class="content">
			<view class="img">
				<image src="/static/images/19469749.png" mode=""></image>
			</view>
			<view class="tip">
				温馨提示: 点击图片查看完整的票据，分享失败可以保存图片到相册，点击右上角可以设置票据。
			</view>
			<view class="btn">
				<view class="" @click="handleSave">
					保存到相册
				</view>
				<view class="" @click="handleShare">
					分享到微信
				</view>
			</view>
		</view>
	</view>
</template>

<script defer>
	export default {
		data() {
			return {
				statusBarHeight: 0,
				// 导航栏高度
				navBarHeight: 90,
			};
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
		},
		methods: {
			handleSave(){
				uni.downloadFile({
				        url:'https://img2.baidu.com/it/u=1616330664,3705213399&fm=253&fmt=auto&app=138&f=JPEG?w=586&h=500',
				        success: res => {
				            if (res.statusCode === 200) {
				                uni.saveImageToPhotosAlbum({
				                    filePath: res.tempFilePath,
				                    success: () => {
				                        uni.showToast({
				                        	title: '成功保存到相册',
				                        	duration: 2000,
				                        });
				                    },
				                    fail: () => {
				                        uni.showToast({
				                        	title: '保存到相册失败',
				                        	duration: 2000,
											icon: 'error'
				                        });
				                    }
				                });
				            } else {
				                uni.showToast({
				                	title: '保存到相册失败',
				                	duration: 2000,
				                	icon: 'error'
				                });
				            }
				        }
				    });
			},
			handleShare(){
				uni.share({
				  provider: "weixin",
				  scene: "WXSceneSession",
				  type:0,
				  href: "H5可访问的限定链接",
				  title: "uni-app分享111",
				  summary: "我正在使用HBuilderX开发uni-app，赶紧跟我一起来体验！111",
				  imageUrl: "https://bjetxgzv.cdn.bspapp.com/VKCEYUGU-uni-app-doc/d8590190-4f28-11eb-b680-7980c8a877b8.png",
				  success: function(res) {
				  },
				  fail: function(err) {
				  }
				})
			},
			goBack(){
				uni.navigateBack({data: 1})
			},
			handleGo(){
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse")
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100%;
		.content{
			padding: 20rpx;
			box-sizing: border-box;
			.img{
				width: 100%;
				image{
					width: 100%;
				}
			}
			.tip{
				font-size: 24rpx;
				color: #ccc;
			}
			.btn{
				padding: 20rpx;
				width: 100%;
				box-sizing: border-box;
				view{
					margin-bottom: 20rpx;
					width: 100%;
					height: 80rpx;
					background-color: #6cd12d;
					color: #fff;
					border-radius: 10rpx;
					font-size: 26rpx;
					text-align: center;
					line-height: 80rpx;
				}
			}
		}
	}
</style>