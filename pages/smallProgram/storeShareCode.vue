<template>
	<view class="box">
		<bc-title title="小程序分享码" :showBtn="false" :showBack="true"></bc-title>
		<view class="pops" v-if="isSuccess === 'success'">
			<view class="main_box" @click.stop>
				<QrCode ref="qrcode" onval :val="`https://erp.tevv.com.cn/p/?shop_id=` + shop_id" :size="400"
					:load-make="true" icon="/static/a.png" :icon-size="55" :onval="true" :src="imageUrl"
					background="#f8f8f8" @result="qrR" :showLoading="false"></QrCode>
			</view>
			<view class="btnss" @click="save" v-show="isShow">
				保存二维码到相册
			</view>
		</view>
		<view class="pops" v-else-if="isSuccess === 'error'">
			<view class="btnss" @click="getDetail" style="background-color: crimson;">
				加载失败，点击重试
			</view>
		</view>
	</view>
</template>

<script>
	import QrCode from '@/components/tki-qrcode/tki-qrcode.vue'
	import {
		miniShopConfigInfo
	} from '@/api/smallProgram.js'
	export default {
		components: {
			QrCode,
		},
		data() {
			return {
				shop_id: '',
				imageUrl: '',
				isShow: false,
				isSuccess: 'loading'
			}
		},
		onLoad() {
			this.getDetail()
		},
		methods: {
			qrR(item) {
				this.imageUrl = item
				uni.hideLoading();
				if(this.imageUrl){
					this.isShow = true
				}
			},
			save() {
				// this.saveHeadImgFile()
				uni.showLoading({
					title: '保存中',
					mask: true
				});
				const ref = this.$refs['qrcode'];
				ref._saveCode({
					success: res => {
						uni.hideLoading();
						uni.showToast({
							icon: 'success',
							title: '保存成功'
						});
					},
					fail: err => {
						uni.hideLoading();
						uni.showToast({
							icon: 'none',
							title: JSON.stringify(err)
						});
					}
				});
			},
			getDetail() {
				this.isSuccess = 'loading'
				uni.showLoading({
					title: '二维码生成中',
					mask: true
				});
				miniShopConfigInfo({
					company_id: uni.getStorageSync('userInfo').user_company_id
				}).then(res => {
					this.shop_id = res.id
					this.isSuccess = 'success'
				}).catch(err => {
					uni.hideLoading();
					uni.$u.toast(err.msg);
					this.isSuccess = 'error'
				})
			}
		}
	}
</script>

<style lang="less">
	.box {
		position: relative;
		width: 100%;
		height: 100%;

		.pops {
			display: flex;
			flex-direction: column;
			align-items: center;
			position: absolute;
			left: 50%;
			top: 40%;
			transform: translate(-50%, -50%);

			.main_box {
				font-size: 26rpx !important;
				image{
					width: 60%;
				}
			}

			.btnss {
				margin-top: 40rpx;
				width: 400rpx;
				height: 88rpx;
				background-color: #6cd12d;
				border-radius: 10rpx;
				font-size: 16px;
				text-align: center;
				line-height: 88rpx;
				color: #fff;
			}
		}
	}
</style>