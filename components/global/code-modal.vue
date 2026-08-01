<template>
	<view v-if="show">
		<u-modal v-model="show" title="请输入验证码" :title-style="{fontSize: '36rpx', fontWeight: 'bold'}" :show-confirm-button="false" mask-close-able>
			<view class="bc-row-center bc-m-t-10 bc-fz-28">请输入手机收到的验证码</view>
			<!-- <view class="getCodebtn bc-row-center bc-m-t-10" v-if="showCodeButtom">
				<view class="getCodebtn" @click="getCode" v-if="time == 0">
					获取验证码
				</view>
				<view class="getCodebtn" v-else>{{ time }}秒后重新获取</view>
			</view> -->

			<view class="code" style="margin-top: 32rpx">
				<u-input v-model="codeValue" type="text" placeholder="请输入验证码" style="padding: 0 24rpx"  :disabled="true" @click="showKeyBoard = true" maxlength="6"/>
				<view class="getCodebtn bc-row-center bc-m-r-24" v-if="showCodeButtom">
					<view class="getCodebtn" @click="getCode" v-if="time == 0">
						获取验证码
					</view>
					<view class="getCodebtn" v-else>{{ time }}秒后重新获取</view>
				</view>
			</view>

			<view class="btn-box">
				<view class="submit bc-fz-32 bc-m-t-48 bc-m-b-48" @click="finish">确 定</view>
			</view>
			<!-- <view class="bc-p-col-30" @click="showKeyBoard = true">
				<u-message-input :focus="false" :disabled-keyboard="true" @change="finish" :value="codeValue"
					:width="60" :font-size="40" :maxlength="6"></u-message-input>
			</view> -->
		</u-modal>
		<u-keyboard ref="uKeyboard" v-model="showKeyBoard" :dot-enabled="false" :tooltip="false" :mask="false"
			:safe-area-inset-bottom="true" @change="clickKey" @backspace="backKey"></u-keyboard>
	</view>
</template>

<script>
	import {
		smsCode
	} from '@/api/account.js'
	import {
		mapGetters
	} from 'vuex';

	export default {
		data() {
			return {
				codeValue: '',
				showKeyBoard: true,
				time: 0,
			}
		},
		props: {
			showCodeButtom: {
				type: Boolean,
				default: false
			},
			value: {
				type: Boolean,
				default: false
			}
		},
		computed: {
			...mapGetters('user', {
				userInfo: 'info'
			}),
			show: {
				get() {
					return this.value
				},
				set(val) {
					if (val) {
						this.showKeyBoard = true
					}
					this.$emit('input', val)
				}
			}
		},
		watch: {
			show(val) {
				if (val) {
					this.showKeyBoard = true
				}
			}
		},
		methods: {
			finish(value) {
				// this.$emit('finish', value)
				this.$emit('finish', this.codeValue)
			},
			clickKey(val) {
				// this.codeValue += val;
				// if (this.codeValue.length === 6) {
				// 	this.finish(this.codeValue);
				// 	this.show = false;
				// 	this.codeValue = ''
				// }
				if (this.codeValue.length <= 5) {
					this.codeValue += val;
				}
			},
			backKey() {
				this.codeValue = this.codeValue.slice(0, this.codeValue.length - 1)
				console.log(this.codeValue, "this.codeValue")
			},
			getCode() {
				smsCode({
					org_id: this.userInfo.org_id
				}).then(res => {
					this.countDown()
				}).catch(err => {
					this.$toast(err)
				})
			},
			countDown() {
				if (this.time == 0) {
					this.time = 60;
					this.timer = setInterval(() => {
						if (this.time == 0) {
							clearInterval(this.timer);
						} else {
							this.time--;
						}
						//console.log(this.time);
					}, 1000);
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.getCodebtn {
		color: #00a0ac;
		font-size: 3.7333vw;
		text-align: center;
	}

	.code {
	width: 504rpx;
	height: 100rpx;
	background: #f3f4f6;
  border: 2rpx solid #ddd;
	border-radius: 8rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin: 0 48rpx;
}

.btn-box {
	display: flex;
	align-items: center;
	justify-content: center;
	.submit {
		width: 504rpx;
		height: 80rpx;
		background-color: #00A0AC;
		color: #FFFFFF;
		border-radius: 8rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}
}
</style>
