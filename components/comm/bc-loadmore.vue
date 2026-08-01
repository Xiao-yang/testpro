<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="bc-load-more" :style="{color: color}">
		<view v-if="status === 'error'" class="bc-text-center" @click="load" style="font-size: 25rpx;">
			{{loadText ? (loadText.error || errorText) : errorText}}
		</view>
		<bc-null v-else-if="status === 'empty'" :text="loadText.empty || '暂无数据'"></bc-null>
		<view v-else-if="status === 'loading'" class="bc-color-theme bc-f-w-800">
			<view class="loading-circle">
				<text class="iconfont bc-circle-loading loading-circle1 bc-ani-rotate" :animation="loadingAnimationData"></text>
			</view>

			<view class="loading-circle">
				<text class="iconfont bc-circle-loading loading-circle2"></text>
			</view>
		</view>
		<view v-else-if="status === 'viewmore'" class="viewmore" @click="handleClick">
			<view class="">
				点击查看更多
			</view>
		</view>
		<u-loadmore :status="status" :load-text="loadText" v-else :color="color"/>
	</view>
</template>

<script>
	export default {
		name: 'BcLoadMore',
		data() {
			return {
				errorText: "获取失败，点击重新获取",
				loadingAnimation: null,
				loadingAnimationData: null
			};
		},
		props: {
			status: {
				type: String,
				required: true,
				validator: function(value) {
					return ['loadmore', 'loading', 'nomore', 'error', 'empty','noproduct', 'viewmore'].indexOf(value) !== -1
				}
			},
			loadText: {
				type: Object,
				default: () => {
					return {
						loadmore: '加载更多',
						loading: '正在加载...',
						nomore: '没有更多了',
						noproduct: '抱歉，未找到你想要的商品',
						viewmore: '点击查看更多',
					}
				}
			},
			color: {
				type: String,
				default: '#606266'
			}
		},
		methods: {
			load() {
				this.$emit("load");
			},
			handleClick(){
				this.$emit("handleClick");
			}
		}
	}
</script>

<style lang="scss">
	.bc-load-more {
		min-height: 120rpx;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		position: relative;
		
		@keyframes loading-rotate-1 {
		  from {
		    transform: rotate(0);
		  }
		  to {
		    transform: rotate(360deg);
		  }
		}
		
		@keyframes loading-rotate-2 {
		  from {
		    transform: rotate(0);
		  }
		  to {
		    transform: rotate(-360deg);
		  }
		}

		.loading-circle {
			position: absolute;
			left: 0;
			right: 0;
			top: 0;
			bottom: 0;
			display: flex;
			align-items: center;
			justify-content: center;
			height: 80rpx;

			.loading-circle1 {
				font-size: 40rpx;
				line-height: 40rpx;
				animation: loading-rotate-1 480ms infinite linear;
				transform-origin: center center;
			}

			.loading-circle2 {
				font-size: 24rpx;
				line-height: 24rpx;
				animation: loading-rotate-2 480ms infinite linear;
				transform-origin: center center;
			}
		}
		.viewmore{
			font-size: 24rpx;
		}
	}
</style>
