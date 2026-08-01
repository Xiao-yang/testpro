<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="法律法规详情" :showBack="true"></bc-title>
		<view class="content">
			<view class="info">
				<view class="info_title">
					<view></view>
					<view>详情信息</view>
				</view>
				<view class="info_crad">
					<div class="item">
						<view class="">标&emsp;&emsp;题：</view>
						<view class="">{{lawDetail.title}}</view>
					</div>
					<div class="item">
						<view class="">类&emsp;&emsp;型：</view>
						<view class="">{{lawDetail.type_name}}</view>
					</div>
					<div class="item">
						<view class="">发&ensp;布&ensp;人：</view>
						<view class="">{{lawDetail.org_name}}</view>
					</div>
					<div class="item">
						<view class="">发布时间：</view>
						<view class="">{{lawDetail.create_time}}</view>
					</div>
					<div class="item">
						<view class="">简&emsp;&emsp;介：</view>
						<view class="">{{lawDetail.remark}}</view>
					</div>
					<div class="item">
						<view class="">图&emsp;&emsp;片：</view>
						<view v-if="lawDetail.image" @click="handlePreview(lawDetail.image)">
							<image :src="lawDetail.image" mode="widthFix"></image>
						</view>
						<view v-else>
							-
						</view>
					</div>
					<div class="item">
						<view class="">内&emsp;&emsp;容：</view>
					</div>
					<view v-if="lawDetail.content" style="background-color: #f8f8f8;padding: 20rpx;border-radius: 5rpx;">
						<mp-html :content="lawDetail.content" />
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script defer>
	export default {
		data() {
			return {
				lawDetail: {}
			};
		},
		onLoad(options) {
			this.lawDetail = JSON.parse(decodeURIComponent(options.data.replace(/%/g, '%25')))
		},
		methods: {
			handlePreview(item){
				uni.previewImage({
					urls: [item]
				})
			}
		}
	}
</script>
<style>
	page {
		background-color: #f8f8f8;
	}
</style>
<style lang="scss" scoped>
	.box {
		.content{
			.info {
				padding: 0rpx 20rpx;
			
				.info_title {
					margin-top: 20rpx;
					display: flex;
					align-items: center;
			
					view:nth-child(1) {
						width: 10rpx;
						height: 45rpx;
						background-color: #025335;
					}
			
					view:nth-child(2) {
						margin-left: 15rpx;
						font-size: 28rpx;
					}
				}
			
				.info_crad {
					margin-top: 20rpx;
					padding: 20rpx;
					background-color: #fff;
					font-size: 25rpx;
			
					.item {
						padding: 5rpx 0rpx;
						margin-bottom: 10rpx;
						display: flex;
			
						view:nth-child(2) {
							flex: 1;
							image{
								width: 50%;
							}
						}
			
						.navigation {
							margin-left: 20rpx;
							padding: 0rpx 15rpx;
							height: 60rpx;
						}
					}
				}
			}
		}
	}
</style>