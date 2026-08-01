<template>
	<view class="bc-subsection">
		<view :class="{active: value === index}" class="item" v-for="(item,index) in list" :key="index" @click="change(index)" style="font-size: 26rpx;">
			{{item.name}}
			<bc-badge :count="item.num"></bc-badge>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			value: {
				type: Number,
				default: 0
			},
			list: {
				type: Array,
				required: true
			}
		},
		data() {
			return {}
		},
		methods: {
			change(index) {
				if (index !== this.value) {
					this.$emit('input',index);
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.bc-subsection {
		width: 100%;
		display: flex;
		height: 60rpx;
		border-radius: 8rpx;
		border: 1px solid $theme-color;

		.item {
			position: relative;
			flex: 1;
			color: $theme-color;
			padding: 0 20rpx;
			display: flex;
			align-items: center;
			font-weight: bold;
			justify-content: center;
		}

		.active {
			color: #fff;
			background: $theme-color;
			border-radius: 4rpx;
		}
	}
</style>
