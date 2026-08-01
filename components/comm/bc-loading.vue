<template>
	<u-mask :show="show" :custom-style="{background: 'none'}">
		<view class="loading-mask">
			<view class="loading-content bc-col-center bc-align-center">
				<view class="loading bc-ani-rotate"></view>
				<!-- <text class="bc-p-t-10">{{text}}</text> -->
			</view>
		</view>
	</u-mask>
</template>

<script>
	export default {
		name: 'BcLoading',
		data() {
			return {}
		},
		computed: {
			show: {
				get() {
					return this.value;
				},
				set(val) {
					this.$emit("input", val);
				}
			}
		},
		props: {
			value: {
				type: Boolean,
				default: false
			},
			text: {
				type: String,
				default: "加载中"
			}
		},
		methods: {

		}
	}
</script>

<style lang="scss">
	.loading-mask {
		height: 100%;
		width: 100%;
		display: flex;
		justify-content: center;
		align-items: center;

		.loading-content {
			color: #FFFFFF;
			font-size: 24rpx;
			height: 100rpx;
			width: 100rpx;
			border-radius: 16rpx;
			background: rgba(0,0,0,0.40);

			.loading {
				height: 44rpx;
				width: 44rpx;
				border-radius: 50%;
				border: #fff 4rpx solid;
				border-top-color: $theme-color;
			}
		}
	}
</style>
