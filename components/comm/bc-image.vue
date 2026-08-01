<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view :style="{width: width,height: height}">
		<u--image :radius="radius" :shape="round?'circle':'square'" :width='width' :height='height' :src="src" v-if='src'>
			<template v-slot:error>
				<view :style="{width: width,height: height}">
					<u--image :src="errorImage" :radius="radius" :shape="round?'circle':'square'" :width='width'
						:height='height'>
					</u--image>
				</view>
			</template>
		</u--image>
		<u--image v-else :src="errorImage" :radius="radius" :shape="round?'circle':'square'" :width='width'
			:height='height'>
		</u--image>
	</view>
</template>

<script>
	export default {
		name: 'bc-image',
		data() {
			return {};
		},
		computed: {
			boxStyle() {
				return {
					width: Number(this.width) ? this.width + 'rpx' : this.width,
					height: Number(this.height) ? this.height + 'rpx' : this.height,
				}
			},
		},
		props: {
			src: {
				type: String,
				default: ''
			},
			height: {
				type: [String, Number],
				default: 100
			},
			width: {
				type: [String, Number],
				default: 100
			},
			round: Boolean,
			radius: [Number, String],
			errorImage: {
				type: String,
				default: require("@/static/images/status/noimg.png")
			}
		}
	}
</script>

<style lang="scss">
	
</style>
