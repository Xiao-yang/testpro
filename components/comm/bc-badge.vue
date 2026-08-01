<template>
	<view  v-if="isShow" class="bc-badge" :class="{'bc-circle-badge' : isCircle,'bc-dot-badge': isDot,'bc-abso': absolute}"
	:style="badgeStyle">
		<template v-if="!isDot">
			<text style="font-size: 24rpx;">{{isShowMore ? 99 : count}}</text>
			<text style="font-size: 24rpx;" v-if="isShowMore">+</text>
		</template>
	</view>
</template>

<script>
	export default {
		props: {
			count: {
				type: [String,Number],
				default: '0'
			},
			isDot: {
				type: Boolean,
				default: false
			},
			absolute: {
				type: Boolean,
				default: true
			},
			showZero: {
				type: Boolean,
				default: false
			},
			offset: {
				type: Array,
				default: () => [-10,-10]
			}
		},
		computed: {
			isShowMore() {
				return parseInt(this.count) > 99
				// return Math.min(99,num) /// 不超过99
			},
			isCircle() {
				return parseInt(this.count) < 10
			},
			isShow() {
				// 大于0 或者 展示0
				return parseInt(this.count) > 0 || this.showZero
			},
			badgeStyle() {
				const [top,right] = this.offset
				return {
					top: top? `${top}rpx` : 0,
					right: right? `${right}rpx` : 0,
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.bc-badge {
		background-color: #F64E4E;
		height: 36rpx;
		line-height: 1;
		border: solid 2rpx #FFFFFF;
		color: #FFFFFF;
		font-size: 22rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 20rpx;
		padding: 0 10rpx;
		max-width: 48rpx;
		z-index: 78;
		font-weight: normal;
	}
	
	.bc-circle-badge {
		width: 36rpx;
		border-radius: 50%;
	}
	
	.bc-dot-badge {
		height: 16rpx;
		width: 16rpx;
		border-radius: 50%;
		padding: 0;
	}
</style>
