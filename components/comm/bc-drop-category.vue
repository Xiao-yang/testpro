<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="">
		<view class="drop-mask" v-show="show" :style="{top:_top + 'rpx',position: position}" @click='hideDropdown' @touchmove.prevent></view>
		
		<view class="drop-content" :style="{height: _height,top:_top + 'rpx',position: position }" @tap.stop=''>
			<view class="bc-row-start scroll-box" style="height:calc (100% - 100rpx)">
				<scroll-view scroll-with-animation scroll-y class="left">
					<view :class="{active:leftIndex == index}" class="item"
						@click='setLeft(index)' v-for="(item,index) in leftList" :key='index'>
						<text style="font-size: 32rpx;">{{item.name}}</text>
					</view>
				</scroll-view>
				
				<scroll-view scroll-with-animation scroll-y class="right">
					<view :class="{active:rightIndex == index}" class="item bc-row-between"
						@click='setRight(index)' v-for="(item,index) in rightList"
						:key='index'>
						<text style="font-size: 28rpx;">{{item.dict_name}}</text>
						<u-icon v-if='rightIndex == index' name="checkbox-mark" :color="activeColor" size="28"></u-icon>
					</view>
				</scroll-view>
			</view>
			<view class="bc-row-between">
				<view style="font-size: 32rpx;" class="btn btn-reset" @click='reset' v-if="showReset">
					重置
				</view>
				<view style="font-size: 32rpx;" class="btn" @click='confirm'>
					确定
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	// import {getAllIndustry,getIndustryLevel2,getIndustryFilterLevel2} from '@/api/featureStore.js'
	import {getAllIndustry,getIndustryLevel2,getAllFilterIndustry,getIndustryFilterLevel2} from '@/api/select.js'
	
	export default {
		data() {
			return {
				leftList: [],
				rightList: [],
				leftIndex: 0,
				rightIndex: 0,
				activeColor: '#6FCB28',
				cityIndex: 0,
				provinceIndex: 0,
				provinceIntoView: '',
				statusBarHeight: 0,
				cityIntoView: '',
			}
		},
		props: {
			value: {
				type: Boolean,
				default: false
			},
			// 距离导航栏多高下拉弹出
			top: {
				type: Number,
				default: 0
			},
			//下拉框高度
			height: {
				type: Number,
				default: 700
			},
			//默认值 [省份code,城市code]
			defaultCode: {
				type: Array,
				default: () => {
					return []
				}
			},
			showReset: {
				type: Boolean,
				default: false
			},
			filter: {
				type: Boolean,
				default: false
			},
			position: {
				type: String,
				default: 'fixed'
			},
			// 非空-过滤已勾选同时提供打包/分拣/专车配送服务选项的选项,空-默认不过滤
			needFilter: {
				type: String,
				default: ''
			}
		},
		mounted() {
			uni.getSystemInfo({
				success: (res) => {
					this.statusBarHeight = res.statusBarHeight * 2
				}
			});
			this.getFirstList()
		},
		watch:{
			show(){
				console.log(this.leftList)
			}
		},
		computed: {
			_height() {
				return this.show ? this.height + 'rpx' : '0rpx'
			},
			_top() {
				return this.position === 'fixed' ? this.top + this.statusBarHeight + 88 : this.top
			},
			show: {
				get() {
					return this.value;
				},
				set(value) {
					this.$emit("input", value);
				}
			}
		},
		methods: {
			getFirstList() {
				(() => {
					if (this.filter) {
						return getAllFilterIndustry({
							market_id: '',
							distribution_status: this.needFilter
						})
					} else {
						return getAllIndustry()
					}
				})().then(res => {
					this.leftList = res
					console.log(res, 111111111111)
					if (res[0]) {
						this.getTwoList(res[0].code)
					}
				})
			},
			getTwoList(code) {
				(() => {
					console.error(code)
					if (this.filter) {
						return getIndustryFilterLevel2({"industry_code_id":code,market_id:''})
					} else {
						return getIndustryLevel2({"industry_code_id":code})
					}
				})().then(res => {
					console.log(res, 321321);
					this.rightList = res
				})
			},
			setLeft(index) {
				this.leftIndex = index
				this.getTwoList(this.leftList[index].code)
			},
			setRight(index) {
				this.rightIndex = index
			},
			hideDropdown() {
				this.show = false
			},
			reset() {
				this.$emit('reset')
				this.hideDropdown()
			},
			confirm() {
				console.log(this.rightList, 13213123);
				this.hideDropdown()
				this.$emit('confirm',this.rightList[this.rightIndex])
			}
		}
	}
</script>

<style lang="scss" scoped>
	.drop-mask {
		min-height: 100vh;
		// position: fixed;
		bottom: 0rpx;
		right: 0;
		left: 0;
		z-index: 999;
		overflow: hidden;
		background-color: rgba(0, 0, 0, 0.3);
	}

	.drop-content {
		// position: absolute;
		left: 0;
		z-index: 1000;
		overflow: hidden;
		width: 100%;
		height: 0rpx;
		background: #fff;
		transition: 0.3s;
		font-size: 25rpx !important;

		.scroll-box {
			width: 100%;
			height: calc(100% - 100rpx);
		}

		.left {
			width: 35%;
			height: 100%;

			.item {
				padding: 30rpx 0rpx;
				color: #323233;
				font-size: 26rpx;
				background-color: #f7f8fa;

				text {
					padding-left: 20rpx;
					border-left: 10rpx solid #f7f8fa;
				}
			}

			.active {
				background: #fff;

				text {
					padding-left: 20rpx;
					border-left: 10rpx solid $theme-color;
					color: $theme-color;
				}
			}
		}

		.right {
			width: 65%;
			height: 100%;

			.item {
				padding: 30rpx 30rpx;

				text {
					font-weight: 700;
				}
			}

			.active {
				background: #fff;

				text {
					color: $theme-color;
				}
			}
		}

		.btn {
			flex: 1;
			height: 100rpx;
			text-align: center;
			line-height: 100rpx;
			background: $theme-color;
			color: #fff;
		}
		
		.btn-reset {
			background: #c6e7b4;
			color: $theme-color;
		}
	}
</style>
