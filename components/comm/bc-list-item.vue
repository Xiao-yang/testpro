<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<u-list>
		<u-list-item>
			<u-cell v-for="(item, index) in list" :key='index' :title="item.title" :titleStyle='titleStyle'>
				<view slot="icon">
					<!-- 图标只支持 uview ui 库的图标 -->
					<u-icon v-if="showIcon" :name="item.icon"></u-icon>
				</view>
				<view slot='value' :style="valueStyle">{{item.value}}</view>
				<view slot="right-icon">
					<!-- 图标只支持 uview ui 库的图标 -->
					<u-icon v-if="showRightIcon" :name="item.rightIcon || 'arrow-right'"></u-icon>
				</view>
			</u-cell>
		</u-list-item>
	</u-list>
</template>

<script>
	export default {
		props: {
			title: {
				type: String,
				default: () => ''
			},
			titleStyle: {
				type: Object,
				default: () => {}
			},
			valueStyle: {
				type: Object,
				default: () => {}
			},
			list: {
				type: Array,
				default: () => []
			},
			showIcon: Boolean,
			showRightIcon: Boolean
		}
	}
</script>

<style lang="scss" scoped>
    /deep/.u-cell__title-text{
		font-size: 25rpx;
	}
</style>
