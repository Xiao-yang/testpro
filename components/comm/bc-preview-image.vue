<template>
	<u-mask :show="show" @click="show = false">
		<!-- <swiper disable-programmatic-animation class="bc-preview-image" :current="current">
			<swiper-item class="swiper-item" v-for="(item,index) in images" :key="index" >
				<movable-area scale-area class="movable-area">
					<movable-view direction="all"  scale-min="1" scale-max="4" :scale-value="scale" scale class="movable-view">
						<image style="width: 100%;" :src="item.image" mode="widthFix"></image>
					</movable-view>
				</movable-area>
			</swiper-item>
		</swiper> -->
		<view class="" v-if='show'></view>
	</u-mask>
	
</template>

<script>
	export default {
		props: {
			value: {
				type: Boolean,
				default: false
			},
			list: {
				type: [Array, Object, String],
				required: true
			},
			current: {
				type: Number,
				default: 0
			}
		},
		watch:{
			show(){
				if(this.show){
					uni.previewImage({
						urls: this.images.map(item => {
							return item.image
						}),
						current:this.current,
						longPressActions: {
							itemList: ['发送给朋友', '保存图片', '收藏'],
							success: function(data) {
								console.log('选中了第' + (data.tapIndex + 1) + '个按钮,第' + (data.index + 1) + '张图片');
							},
							fail: function(err) {
								console.log(err.errMsg);
							}
						},
						success:() => {
							this.$emit('input', false)
						},
						fail:() => {
							this.$emit('input', false)
						}
					});
				}
			}
		},
		data(){
			return {
				scale:1
			}
		},
		
		computed: {
			show: {
				get() {
					return this.value
				},
				set(val) {
					this.$emit('input', val)
				}
			},
			images() {
				if (Array.isArray(this.list)) {
					// 数组
					return this.list.map(el => {
						if (el.constructor === Object) {
							return el
						} else {
							return {
								image: el
							}
						}
					})
				} else if (this.list.constructor === Object) {
					// 对象
					return [this.list]
				} else {
					// 字符串
					return [{
						image: this.list
					}]
				}
			}
		}
	}
</script>

<style lang="scss">
	.bc-preview-image {
		height: 100%;
		background-color: #000;

		.movable-area {
			width: 100%;
			height: 100%;

			.movable-view {
				width: 100%;
				height: 100%;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}
	}
</style>
