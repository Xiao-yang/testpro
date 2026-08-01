<template>
	<view class="bc-taost" :class="toastClass">
		<slot>
			{{text}}
		</slot>
	</view>
</template>

<script>
	export default {
		computed: {
			toastClass() {
				return [this.isShowToast? 'bc-taost-' + this.type + '-active': '','bc-taost-' + this.type]
			}
		},
		data() {
			return {
				isShowToast: false,
				type: 'center',
				text: ''
			}
		},
		methods: {
			show(value) {
				if (value) {
					this.isShowToast = true;
					this.type = value.position || this.type;
					this.text = value.title;
					setTimeout(() => {
						this.isShowToast = false;
					}, 2120)
				}
			}
		}
	}
</script>

<style lang="scss">
	
	@keyframes scaleShow {
		0% {
			transform: translate(-50%, -50%) scale(0, 0);
			opacity: 1;
		}
		
		9% {
			transform: translate(-50%, -50%) scale(1, 1);
			opacity: 1;
		}
		
		90% {
			transform: translate(-50%, -50%) scale(1, 1);
			opacity: 1;
		}
	
		100% {
			transform: translate(-50%, -50%) scale(1, 1);
			opacity: 0;
		}
	}
	
	@keyframes topShow {
		0% {
			transform: translate(-50%, 0);
		}
		
		9% {
			transform: translate(-50%, 72rpx);
		}
		
		90% {
			transform: translate(-50%, 72rpx);
		}
	
		100% {
			transform: translate(-50%, 0);
		}
	}
	
	@keyframes bottomShow {
		0% {
			transform: translate(-50%, 0);
		}
		
		9% {
			transform: translate(-50%, -72rpx);
		}
		
		90% {
			transform: translate(-50%, -72rpx);
		}
		
		100% {
			transform: translate(-50%, 0);
		}
	}

	.bc-taost {
		background: rgba(0, 0, 0, 0.70);
		border-radius: 8rpx;
		font-size: 28rpx;
		color: #FFFFFF;
		padding: 16rpx 32rpx;
		position: fixed;
		left: 50%;
		z-index: 99999999;
		animation-fill-mode: forwards;
		max-width: 400rpx;
		text-align: center;
	}

	.bc-taost-center {
		top: 50%;
		transform: translate(-50%, -50%) scale(0, 0);
	}
	
	.bc-taost-top {
		top: 0;
		transform: translate(-50%, -100%)
	}
	
	.bc-taost-bottom {
		transform: translate(-50%, 100%);
		bottom: 0;
	}
	
	.bc-taost-center-active {
		animation: scaleShow 2320ms ease;
	}
	
	.bc-taost-top-active {
		animation: topShow 2320ms ease;
	}
	
	.bc-taost-bottom-active {
		animation: bottomShow 2320ms ease;
	}
</style>
