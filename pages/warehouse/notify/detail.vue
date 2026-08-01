<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class='box'>
		<bc-title title="通知详情" :showBack="true"></bc-title>
		<view class="content" v-if="messageDetail">
			<view class="title">
				{{messageDetail.title}}
			</view>
			<view class="provenance" v-if="messageDetail && messageDetail.sender">
				<text>{{messageDetail.sender.name}}</text>
				<text>{{messageDetail.u_time}}</text>
			</view>
			<view class="text">
				<mp-html :content="messageDetail.content" />
			</view>
			<view class="note" v-if="messageDetail.note">
				备注：{{messageDetail.note}}
			</view>
			<!-- 附件 -->
			<view class="other" v-if="fileList.length > 0">
				<view class="tip">
					附件: <text>{{'共' + fileList.length + '个文件'}}</text>
				</view>
				<view class="file">
					<view class="file_item" v-for="(item, index) in fileList" :key="index">
						<view class="img" v-if="item.type === 'image'" @click="handlePerview(item.url)">
							<image :src="item.url" mode=""></image>
						</view>
						<view class="other1" v-else-if="item.type === 'video'" @click="handleVideo(item.url)">
							<text>视频</text>
						</view>
						<view class="other1" v-else-if="item.type === 'audio'" @click="handleAudio(item.url)">
							<text>音频</text>
						</view>
						<view class="other1" v-else @click="handleOther(item.url)">
							<text>其他</text>
						</view>
					</view>
				</view>
			</view>
		</view>
		<u-popup mode="center" :show="show" @close="handleClose">
			<view class="pop" v-if="videoUrl">
				<video id="myVideo" :src="videoUrl" :autoplay="true"></video>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import { EventBus } from '@/util/eventBus.js';
	import {
		merchantMyNotifyMessageDetail
	} from '@/api/warehouse.js'

	export default {
		data() {
			return {
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					keyword: "",
					read_status: 0,
					notify_type: 0,
					sender: ""
				},
				messageDetail: {},
				fileList: [],
				fileTypeMap: {
					'mp4': 'video',
					'avi': 'video',
					'mov': 'video',
					'png': 'image',
					'jpg': 'image',
					'jpeg': 'image',
					'gif': 'image',
					'mp3': 'audio',
					'wav': 'audio',
					'zip': 'other',
					'pdf': 'other',
					'doc': 'other',
					'docx': 'other'
				},
				show: false,
				videoUrl: '',
				videoBox: null,
			};
		},
		onLoad(options) {
			this.getMerchantMyNotifyMessageDetail(options.id)
		},

		methods: {
			handlePerview(url) {
				uni.previewImage({
					urls: [url]
				});
			},
			handleVideo(url) {
				this.videoUrl = url
				this.show = true
			},
			handleAudio(url) {
				plus.runtime.openURL(url, res => {
					uni.$u.toast('打开当前地址出错啦，请稍后再试');
				})
			},
			handleOther(url) {
				plus.runtime.openURL(url, res => {
					uni.$u.toast('打开当前地址出错啦，请稍后再试');
				})
			},
			handleClose() {
				this.videoUrl = ''
				this.show = false
			},
			getMerchantMyNotifyMessageDetail(id) {
				merchantMyNotifyMessageDetail({
					notify_id: id
				}).then(res => {
					this.messageDetail = res

					if (res.file_list && res.file_list.length > 0) {
						this.fileList = res.file_list.map(item => ({
							type: this.getFileType(item),
							url: item
						}));
					}
					
					// 通知首页刷新
					EventBus.$emit('notifyUpdate');
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getFileType(url) {
				const extension = url.split('.').pop().toLowerCase(); // 获取扩展名并转为小写
				return this.fileTypeMap[extension] || 'other'; // 如果找不到匹配，返回 'other'
			}
		}
	}
</script>

<style lang='scss' scoped>
	.box {
		width: 100%;

		.content {
			padding: 20rpx;
			width: 100%;

			.title {
				margin-bottom: 20rpx;
				font-size: 40rpx;
				font-weight: 500;
			}

			.provenance {
				margin-bottom: 20rpx;
				font-size: 26rpx;
				color: #b6b7b8;

				text:nth-child(1) {
					margin: 0rpx 15rpx;
					color: #60739b;
				}
			}
			
			.note{
				margin-bottom: 30rpx;
				font-size: 26rpx;
				color: red;
			}

			.text {
				margin-bottom: 60rpx;
				font-size: 25rpx;
			}

			.other {
				.tip {
					margin-bottom: 20rpx;
					font-size: 35rpx;
					color: #333;

					text {
						font-size: 22rpx;
						color: #666;
					}
				}

				.file {
					display: flex;
					align-items: center;
					flex-wrap: wrap;

					.file_item {
						.img {
							margin: 0rpx 15rpx 15rpx 0rpx;

							image {
								width: 160rpx;
								height: 160rpx;
								border-radius: 5rpx;
							}
						}

						.other1 {
							margin: 0rpx 15rpx 15rpx 0rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							width: 160rpx;
							height: 160rpx;
							background-color: #f3f4f6;
							border-radius: 5rpx;

							text {
								font-size: 24rpx;
								color: #3981f4;
							}
						}
					}
				}
			}
		}

		.pop {
			video {
				width: 100vw;
				height: 420rpx;
				vertical-align: bottom;
			}
		}
	}
</style>