<template>
	<view class="bc-button" :style="buttonStyle" :class="buttonClass" @click="click">
		<view style="font-size: 28rpx;">
			<slot></slot>
		</view>
		<view class="bc-p-l-10" v-if="loading">
			<u-loading mode="circle"></u-loading>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			type: {
				type: String,
				default: 'theme',
				validator:function(val){
					return ['theme','text','warning','danger'].indexOf(val) !== -1;
				}
			},
			width: {
				type: [String,Number],
				default: '100%'
			},
			height: {
				type: [String,Number],
				default: '100%'
			},
			plain: {
				type: Boolean
			},
			loading: {
				type: Boolean
			},
			round: {
				type: Boolean
			},
			disabled: {
				type: Boolean
			},
			color: {
				type: String
			},
			router: {
				type: Object
			},
			light: {
				type: Boolean
			}
		},
		computed: {
			buttonStyle() {
				let width = Number(this.width);
				let height = Number(this.height);
				return {
					width: isNaN(width) ? this.width : width + 'rpx',
					height: isNaN(height) ? this.height : height + 'rpx',
					'border-radius': this.round ? '60rpx' : '10rpx',
					color: this.color
				}
			},
			buttonClass() {
				return [
					this.disabled ? 'bc-button-disabled': '',
					'bc-button-' + this.type,
					this.light ? 'bc-button-light': '',
					this.plain ? 'bc-button-plain' : ''
				]
			}
		},
		data() {
			return {

			}
		},
		methods: {
			click() {
				if (this.loading || this.disabled) {
					return;
				}
				
				if (this.router) {
					this.$Router.push(this.router);
				}
				this.$emit('click')
			}
		}
	}
</script>

<style lang="scss">
	.bc-button {
		display: flex;
		justify-content: center;
		align-items: center;
		line-height: 1;
		padding: 10rpx;
		font-size: 32rpx;
	}
	
	.bc-button-theme {
		background-color: $theme-color;
		border: $theme-color 2rpx solid;
		color:  #FFFFFF;
		
		&.bc-button-disabled {
			background-color: #C3E6E6;
			color: #FFFFFF;
			border: #C3E6E6 2rpx solid;
		}
		
		&.bc-button-light {
			background-color: #E3F2F3;
			border: #E3F2F3 2rpx solid;
			color: $theme-color;
		}
		
		&.bc-button-plain {
			background-color: rgba($color: #000000, $alpha: 0);
			border: $theme-color 2rpx solid;
			color: $theme-color;
		}
	}
	
	.bc-button-warning {
		background-color: coral;
		border: coral 2rpx solid;
		color:  #FFFFFF;
		
		&.bc-button-plain {
			background-color: rgba($color: #000000, $alpha: 0);
			border: coral 2rpx solid;
			color: coral;
		}
	}
	
	.bc-button-danger {
		background-color: red;
		border: red 2rpx solid;
		color:  #FFFFFF;
		
		&.bc-button-plain {
			background-color: rgba($color: #000000, $alpha: 0);
			border: red 2rpx solid;
			color: red;
		}
	}
	
	.bc-button-disabled {
		background-color: #a5a5a5;
		color: #FFFFFF;
		border: #a5a5a5 2rpx solid;
	}
</style>
