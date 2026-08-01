<template>
	<view class="bc_title">
		<view class="navBarBox"
			:style="{ 
				'paddingTop': statusBarHeight + 'px',
			    'backgroundColor': bgColor, 
				'height': (statusBarHeight + 44) + 'px' , 
				'borderBottom': border ? '1rpx solid #f8f8f8' : ''}">
			<view class="navBar">
				<view class="back" :style="{opacity: showBack ? 1 : 0}">
					<u-icon @click="$goBack()" v-show="showBack" name="arrow-left" :color="color1"
						size="36rpx" style="margin-top: 7rpx;"></u-icon>
				</view>
				<view class="title" :style="{'color': color2}">{{title}} <text>{{text}}</text></view>
				<view class="btn" :style="{'color': color}">
					<view v-show="showBtn" @click="handleGo">{{rightBtn}}</view>
					<u-icon v-if="iconName" :name="iconName" color="#606266" size="40rpx" @click="handleGo"></u-icon>
				</view>
			</view>
		</view>
		<!-- 占位dom -->
		<view :style="{'paddingTop': statusBarHeight + 'px', 'height': (statusBarHeight + 44) + 'px'}">
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			title: {
				type: String,
				default: ''
			},
			text: {
				type: String,
				default: ''
			},
			rightBtn: {
				type: String,
				default: ''
			},
			showBack: {
				type: Boolean,
				default: false
			},
			showBtn: {
				type: Boolean,
				default: true
			},
			color: {
				type: String,
				default: ''
			},
			color1: {
				type: String,
				default: '#92959b'
			},
			color2: {
				type: String,
				default: ''
			},
			bgColor: {
				type: String,
				default: '#fff'
			},
			iconName: {
				type: String,
				default: ''
			},
			border: {
				type: Boolean,
				default: true
			},
		},
		data() {
			return {
				statusBarHeight: 0
			}
		},
		created() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
		},
		methods: {
			handleGo() {
				this.$emit('rightClick')
			}
		}
	}
</script>

<style lang="scss" scoped>
	.bc_title {
		.navBarBox {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			display: flex;
			background-color: #fff;
			// border-bottom: 1rpx solid #f8f8f8;
			z-index: 999;

			.navBar {
				width: 100%;
				padding: 0rpx 20rpx;
				display: flex;
				flex-direction: row;
				justify-content: space-between;
				align-items: center;

				.back {
					min-width: 100rpx;
				}

				.btn {
					min-width: 100rpx;
					font-size: 14px;
					display: flex;
					align-items: center;
					justify-content: flex-end;
				}

				.title {
					font-size: 16px;
					font-weight: 600;

					text {
						font-size: 12px;
						font-weight: 400;
					}
				}
			}
		}

		/deep/ .uicon-arrow-left {
			font-size: 18px !important;
		}
	}
</style>