<!-- 商品属性-底部弹出层 -->
<template>
	<view >
		<u-popup z-index='9999' v-model='show' mode="bottom" :safe-area-inset-bottom="true" :mask="mask"
			:mask-close-able="maskCloseAble"  :border-radius="20" :closeable="closeable">
			<view class="bc-popup">
				<view class="bc-popup-title">
					{{title}}
				</view>
		
				<scroll-view :scroll-y="true" class="bc-popup-content">
				
					<view class="" v-for="(item, key) in dataList" :key="key">
						<view class="bc-m-row-32 bc-border-bottom bc-p-col-20" v-if="(baseChoice == '0' && item.insert_type == '3') || (baseChoice == '1' && item.insert_type == '2')">
							<view class="bc-color-grey bc-fz-32">
								{{ item.name }}
							</view>
							<view class="bc-row-start bc-align-start bc-flex-warp">
								<view :style="{'margin-right': index1 != 0 && index1 % 4 == 0 ? '':'16rpx'}"
									v-for="(item1,index1) in item.attr_value.split(',')" :key="index1"
									class="bc-rela bc-m-t-20" @click="preview(item,index1)">
									<bc-image :src="item1" height="124" width="124">
									</bc-image>
								</view>
							</view>
						</view>
						<view class="bc-row-between bc-align-center bc-m-row-32 row-item bc-border-bottom" v-else>
							<view class="bc-color-grey bc-fz-32">
								{{ item.name }}
							</view>
							<view class="bc-fz-36">
								{{ item.attr_value }}
							</view>
						</view>
						
					</view>
					
				</scroll-view>
				
				<view class="btn bc-flex-center bc-fz-32" @click="show = false">
					完成
				</view>
			</view>
			
		</u-popup>
		<!-- <bc-preview-image v-model="isShowPreview" :list="previewImgs" :current='current'></bc-preview-image> -->
	</view>
	
	
</template>

<script>
	export default {
		computed: {
			show: {
				get() {
					return this.value;
				},
				set(value) {
					this.$emit("input", value);
				}
			}
		},
		props: {
			value: {
				type: Boolean
			},
			title: {
				type: String,
				default: '商品属性'
			},
			mask: {
				type: Boolean,
				default: true
			},
			maskCloseAble: {
				type: Boolean,
				default: true
			},
			closeable:{
				type: Boolean,
				default: true
			},
			dataList: {
				type: Array,
				default: ()=>[]
			},
			baseChoice:{
				type: String,
				default: '0'
			}
			
		},
		data() {
			return {
				iconColor: this.$config.themeColor,
				isShowPreview:false,
				previewImgs:[],
				current:0,
			}
		},
		mounted() {
      console.log(this.dataList,this.baseChoice)
		},
		methods: {
			close() {
				this.$emit("cancel");
				this.show = false;
			},
			confirm() {
				this.$emit("confirm");
			},
			preview(item,index){
				this.current = index
				this.previewImgs = item.attr_value.split(',')
				this.isShowPreview = true
			}
		}
	}
</script>

<style lang="scss">
	.bc-popup {
		padding-top: 20rpx;
	}
	
	.bc-popup-title {
		color: #202122;
		font-size: 36rpx;
		font-weight: 600;
		text-align: center;
		padding: 0 30rpx;
	}

	.bc-popup-content {
		height: 800rpx;
		margin-top: 52rpx;
	}

	.row-item {
		height: 92rpx;
	}
	.btn {
		// position: fixed;
		// bottom: 0;
		width: 678rpx;
		height: 72rpx;
		background: #00a0ac;
		color: #fff;
		border-radius: 4px;
		margin: 20rpx auto;
	}
</style>
