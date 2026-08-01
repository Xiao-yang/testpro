<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<u-modal :show="show" :show-confirm-button="false">
		<view class="dialog-content">
			<view style="text-align: right;" @click="closeMsgDialog">
				<u-icon name="close" size="22" />
			</view>
			<view class="dialog-msg-title">请输入验证码</view>
			<view class="dialog-msg-input">
				<input type="number" placeholder="请输入验证码" focus maxlength="6" v-model="sms_code"
					placeholder-style="color: #cbcbcb" />
				<view class="dialog-sms-button" @click="getCode">
					{{countdown ?  '重新获取（' + countdown + '）' : '获取验证码'}}
				</view>
			</view>
			<view class="dialog-footer">
				<view class="dialog-footer-button button-confirm" @click="confirm">确 定</view>
			</view>
		</view>
	</u-modal>
</template>

<script>
	import {
		getSmsCode
	} from '@/api/index'

	export default {
		props: {
			value: {
				type: Boolean,
				default: false
			},
			mobile: {
				type: String,
				default: () => ''
			}
		},
		data() {
			return {
				sms_code: '',
				countdown: 0,
				timer: null
			}
		},
		computed: {
			show: {
				get() {
					return this.value
				},
				set(val) {
					this.$emit('input', val)
				}
			}
		},
		methods: {
			closeMsgDialog() {
				this.show = false
			},
			startGetCode() {
				this.countdown = 60
				this.timer = setInterval(() => {
					const countdown = this.countdown - 1
					if (countdown <= 0) {
						clearInterval(this.timer)
						this.countdown = 0
						this.timer = null
					} else {
						this.countdown = countdown
					}
				}, 1000)

				this.$once('hook:destroyed', () => {
					clearInterval(this.timer)
					this.timer = null
				})
			},
			getCode() {
				if (this.countdown) {
					return
				}

				uni.showLoading({
					title: '短信发送中',
					icon: 'none'
				})
				
				const { mobile } = uni.getStorageSync('userInfo') || {}
				
				getSmsCode({
					phone_number: this.mobile || mobile,
					template_id: '5'
				}).then(res => {
					uni.hideLoading()
					this.startGetCode()
				}).catch(err => {
					uni.hideLoading()
					uni.showToast({
						title: err.msg || '短信发送失败，请稍后重试',
						icon: 'none'
					})
				})
			},
			confirm() {
				if (this.sms_code === '') {
					return uni.showToast({
						title: '请输入短信验证码',
						icon: 'none'
					})
				}
				
				this.$emit('finish', this.sms_code)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.dialog-content {
		padding: 48rpx;
		padding-top: 0;
		text-align: center;
		color: #505255;
		font-size: 26rpx;
	}

	.dialog-msg-title {
		font-size: 36rpx;
		font-weight: 500;
		padding-bottom: 30rpx;
	}

	.dialog-msg-input {
		background-color: #F3F4F6;
		border: 1rpx solid #cbcbcb;
		border-radius: 8rpx;
		color: #808388;
		height: 100rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 20rpx;
	}

	.dialog-msg-input input {
		text-align: left;
	}

	.dialog-sms-button {
		flex-shrink: 0;
		padding-left: 20rpx;
		color: $theme-color;
	}

	.dialog-footer {
		display: flex;
		margin-top: 48rpx;
	}

	.dialog-footer-button {
		flex: 1;
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 32rpx;
		border-radius: 8rpx;
		height: 80rpx;
	}

	.button-confirm {
		background-color: #6FCB28;
		color: #fff;
	}
</style>
