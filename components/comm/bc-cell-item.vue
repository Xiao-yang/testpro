<template>
	<view class="bc-cell" :class="{'bc-cell-border': border}" @click="clickCell">
		<view class="bc-cell-title">
			<text v-if="must" class="bc-must"></text>
			<view class="">
				<slot name="title">
					<view class="" style="font-size: 28rpx;">
						{{title}}
					</view>
				</slot>
				<slot name="label">
					<view class="bc-color-grey bc-m-t-20" v-if='label' style="font-size: 28rpx;">
						{{label}}
					</view>
				</slot>
			</view>
		</view>
		
		<view class="bc-cell-title">
			<slot>
				<text style="font-size: 28rpx;">{{value}}</text>
			</slot>
			<u-switch size='40' active-color='#00A0AC' v-if='isSwitch' v-model="checked"></u-switch>
			<text class="iconfont bc-jiantou_you" v-if="arrow"></text>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			title: {
				type: String
			},
			label: {
				type: String
			},
			arrow: Boolean,
			isSwitch: Boolean,
			value: String,
			border: {
				type: Boolean,
				default: true
			},
			must: Boolean
		},
		data() {
			return {
				checked:false
			}
		},
		methods: {
			clickCell() {
				this.$emit('click');
			}
		}
	}
</script>

<style lang="scss">
	.bc-cell {
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: #FFFFFF;
		padding: 36rpx 0;
		padding-right: 30rpx;
		line-height: 1;
		
		.bc-cell-title {
			font-size: 30rpx;
			color: #212123;
			display: flex;
			align-items: center;
		}
		
		.iconfont {
			color: #808388;
			font-size: 32rpx;
		}
	}
	
	.bc-cell-border {
		border-bottom:  2rpx #EEEEEE solid;
	}
</style>
