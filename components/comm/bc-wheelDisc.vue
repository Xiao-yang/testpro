<template>
	<view class="">
		<view class="tip" @click="handleClickTip" :style="{'bottom': bottom}">
			<image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20234011/16970136372367073957" mode=""></image>
			<!-- <text>查找</text> -->
			<!-- <image src="https://bcmarket.obs.cn-south-1.myhuaweicloud.com/20234011/16970136408250128496" mode=""></image> -->
			<view class="tip_item item1" :class="isTip ? 'frame_active1' : 'frame_close1'"
				@click.stop="handleClickTipItem(1)">
				分类
			</view>
			<view class="tip_item item2" :class="isTip ? 'frame_active2' : 'frame_close2'"
				@click.stop="handleClickTipItem(2)">
				作物
			</view>
			<view class="tip_item item5" :class="isTip ? 'frame_active5' : 'frame_close5'"
				@click.stop="handleClickTipItem(3)">
				品牌
			</view>
			<view class="tip_item item3" :class="isTip ? 'frame_active3' : 'frame_close3'"
				@click.stop="handleClickTipItem(4)">
				成分
			</view>
			<view class="tip_item item4" :class="isTip ? 'frame_active4' : 'frame_close4'"
				@click.stop="handleClickTipItem(5)">
				虫害
			</view>
		</view>
		<bc-popup :show="showTip" mode="center" :round="10"  @close="handleClose">
			<view class="suggest">
				<view class="suggest_title">
					快捷搜索
				</view>
				<view class="suggest_content">
					<scroll-view @touchmove.stop.prevent="() => {}" scroll-y="true" class="item" v-if="suggestList.length > 0">
						<view class="suggest_item" v-for="(item,index) in suggestList" :key="index" @click="handleClickSuggest(item)">
							{{item}}
						</view>
					</scroll-view>
					<view class="none" v-else>
						<image src="../../static/images/status/list-null.png" mode="widthFix"></image>
						<view class="">
							暂无关键词
						</view>
					</view>
				</view>
			</view>
		</bc-popup>
	</view>
</template>

<script>
	import {
		goodsSuggest
	} from '@/api/goods.js'
	export default {
		props: {
			isTip: {
				type: Boolean,
				default: false
			},
			ckId: {
				type: [String, Number],
				default: ''
			},
			bottom: {
				type: String,
				default: '150rpx'
			}
		},
		data() {
			return {
				showTip: false,
				params: {
					company_id: '',
					warehouse_id: ''
				},
				suggestList: []
			}
		},
		methods: {
			handleClickTip() {
				this.$emit('clickTip')
			},
			handleClickTipItem(index) {
				this.$emit('closeTip')
				this.showTip = true
				this.getGoodsSuggest(index)
			},
			handleClickSuggest(item){
				this.showTip = false
				this.$emit('searchTip', item)
				this.suggestList = []
			},
			handleClose(){
				this.showTip = false
				this.suggestList = []
			},
			getGoodsSuggest(index){
				this.params.warehouse_id = this.ckId
				this.params.company_id = uni.getStorageSync('userInfo').user_company_id
				goodsSuggest(this.params).then(res => {
					if(index === 1){
						this.suggestList = res.category_list
					}else if(index === 2){
						this.suggestList = res.crop_list
					}else if(index === 3){
						this.suggestList = res.brand_list
					}else if(index === 4){
						this.suggestList = res.component_list
					}else if(index === 5){
						this.suggestList = res.indication_list
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.tip {
		position: fixed;
		// bottom: 150rpx;
		right: 50rpx;
		
		// text-align: center;
		// line-height: 130rpx;
		// background: rgba(108, 209, 45, 0.6);
		// -webkit-backdrop-filter: blur(8px);
		// backdrop-filter: blur(8px);
		// border-radius: 25px;
		// box-shadow: inset 0 0 6px rgba(108, 209, 45, 0.6);
		// color: #000;
		// border-radius: 50%;
		font-size: 14px;
		z-index: 999;
        
		image{
			width: 130rpx;
			height: 130rpx;
		}
		// text{
		// 	position: absolute;
		// 	left: 50%;
		// 	bottom: 10rpx;
		// 	transform: translate(-50%,0);
		// }
		.tip_item {
			width: 90rpx;
			height: 90rpx;
			text-align: center;
			line-height: 90rpx;
			position: absolute;
			border-radius: 50%;

			background: rgba(33, 108, 255, 0.6);
			-webkit-backdrop-filter: blur(8px);
			backdrop-filter: blur(8px);
			border-radius: 25px;
			box-shadow: inset 0 0 6px rgba(33, 108, 255, 0.6);
			color: #fff;
			font-size: 12px;
			z-index: 99;
		}

		.item1 {
			left: 10rpx;
			top: 10rpx;
		}

		.item2 {
			left: 10rpx;
			top: 10rpx;
		}

		.item5 {
			left: 10rpx;
			bottom: 10rpx;
		}

		.item3 {
			left: 10rpx;
			bottom: 10rpx;
		}

		.item4 {
			left: 10rpx;
			bottom: 10rpx;
		}

		.frame_active1 {
			animation-name: frame1;
			animation-duration: .2s;
			animation-fill-mode: both;
			display: block;
		}

		.frame_active2 {
			animation-name: frame2;
			animation-duration: .2s;
			animation-fill-mode: both;
			display: block;
		}

		.frame_active3 {
			animation-name: frame3;
			animation-duration: .2s;
			animation-fill-mode: both;
			display: block;
		}

		.frame_active4 {
			animation-name: frame4;
			animation-duration: .2s;
			animation-fill-mode: both;
			display: block;
		}

		.frame_active5 {
			animation-name: frame5;
			animation-duration: .2s;
			animation-fill-mode: both;
			display: block;
		}

		.frame_close1 {
			animation-name: close_frame1;
			animation-duration: .2s;
			animation-fill-mode: both;
			display: none;
		}

		.frame_close2 {
			animation-name: close_frame2;
			animation-duration: .2s;
			animation-fill-mode: both;
			display: none;
		}

		.frame_close3 {
			animation-name: close_frame3;
			animation-duration: .2s;
			animation-fill-mode: both;
			display: none;
		}

		.frame_close4 {
			animation-name: close_frame4;
			animation-duration: .2s;
			animation-fill-mode: both;
			display: none;
		}

		.frame_close5 {
			animation-name: close_frame5;
			animation-duration: .2s;
			animation-fill-mode: both;
			display: none;
		}

		@keyframes frame1 {
			form {
				left: 10rpx;
				top: 10rpx;
			}

			to {
				left: 40rpx;
				top: -110rpx;
			}
		}

		@keyframes frame2 {
			form {
				left: 0rpx;
				top: 0rpx;
			}

			to {
				left: -70rpx;
				top: -80rpx;
			}
		}

		@keyframes frame5 {
			form {
				left: 10rpx;
				top: 10rpx;
			}

			to {
				left: -120rpx;
				bottom: 15rpx;
			}
		}

		@keyframes frame3 {
			form {
				left: 10rpx;
				top: 10rpx;
			}

			to {
				left: -70rpx;
				bottom: -80rpx;
			}
		}

		@keyframes frame4 {
			form {
				left: 10rpx;
				top: 10rpx;
			}

			to {
				left: 40rpx;
				bottom: -110rpx;
			}
		}

		@keyframes close_frame1 {
			form {
				left: 40rpx;
				top: -110rpx;
			}

			to {
				left: 10rpx;
				top: 10rpx;
			}
		}

		@keyframes close_frame2 {
			form {
				left: -70rpx;
				top: -80rpx;
			}

			to {
				left: 0rpx;
				top: 0rpx;
			}
		}

		@keyframes close_frame5 {
			form {
				left: -120rpx;
				bottom: 15rpx;
			}

			to {
				left: 10rpx;
				top: 10rpx;
			}
		}

		@keyframes close_frame3 {
			form {
				left: -70rpx;
				bottom: -80rpx;
			}

			to {
				left: 10rpx;
				top: 10rpx;
			}
		}

		@keyframes close_frame4 {
			form {
				left: 40rpx;
				bottom: -110rpx;
			}

			to {
				left: 10rpx;
				top: 10rpx;
			}
		}
	}
    .suggest{
		padding: 0rpx 20rpx;
		box-sizing: border-box;
		width: 70vw;
		height: 50vh;
		.suggest_title{
			text-align: center;
			font-size: 26rpx;
			font-weight: 500;
			height: 100rpx;
			line-height: 100rpx;
			color: #333;
		}
		.suggest_content{
			color: #666;
			.item{
				height: calc(50vh - 130rpx);
				
				/deep/ .uni-scroll-view{
					overscroll-behavior-y: contain !important;
				}
				/deep/ .uni-scroll-view-content{
					display: flex;
					flex-wrap: wrap;
					align-content: flex-start;
				}
				.suggest_item{
					margin: 0rpx 10rpx;
					margin-bottom: 20rpx;
					padding: 0rpx 20rpx;
					height: 50rpx;
					overflow-x: hidden;
					line-height: 50rpx;
					box-sizing: border-box;
					background-color: #d0ddfe;
					border-radius: 10rpx;
					font-size: 24rpx;
				}
			}
			.none{
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;
				image{
					width: 70%;
				}
				view{
					font-size: 24rpx;
					color: #666;
				}
			}
		}
	}
</style>