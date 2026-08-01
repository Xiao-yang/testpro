<template>
	<view @touchmove.prevent>
		<view class="mask" v-show="show" :style="{top:_top + 'rpx'}" @click='hideDropdown' @touchmove.prevent>

		</view>
		<view class="content" :style="{height: _height,top:_top + 'rpx' }" @tap.stop=''>
			<view class="bc-row-start scroll-box" style="height:calc (100% - 100rpx)">
				<scroll-view scroll-with-animation scroll-y class="left" :scroll-into-view='provinceIntoView'>
					<view :class="{active:provinceIndex == index}" :id="`province${index}`" class="item"
						@click='setProvinceIndex(index)' v-for="(item,index) in cityList" :key='index'>
						<text class="bc-line-1">{{item.name}}</text>
					</view>
				</scroll-view>
				<scroll-view :style="{width: level == 2 ? '70%' : '35%'}" scroll-with-animation scroll-y class="right" :scroll-into-view='cityIntoView' v-if='cityList[provinceIndex]'>
					<view :class="{active:cityIndex == index}" :id="`city${index}`" class="item bc-row-between"
						@click='setCityIndex(item,index)' v-for="(item,index) in cityList[provinceIndex].children"
						:key='index'>
						<text  class="bc-line-1">{{item.name}}</text>
						<u-icon v-if='cityIndex == index && level == 2' name="checkbox-mark" :color="activeColor" size="28"></u-icon>
					</view>
				</scroll-view>
				<scroll-view :style="{width: level == 2 ? '70%' : '35%'}" scroll-with-animation scroll-y class="right" :scroll-into-view='areaIntoView' v-if='cityList[provinceIndex] && cityList[provinceIndex].children[cityIndex] && level > 2'>
					<view :class="{active:areaIndex == index}" :id="`area${index}`"  class="item bc-row-between item3"
						@click='setAreaIndex(item,index)' v-for="(item,index) in cityList[provinceIndex].children[cityIndex].children"
						:key='index'>
						<text>{{item.name}}</text>
						<u-icon v-if='areaIndex == index' name="checkbox-mark" :color="activeColor" size="28"></u-icon>
					</view>
				</scroll-view>
			</view>
			<view class="bc-row-between">
				<view class="btn btn-reset" @click='reset' v-if="showReset">
					重置
				</view>
				<view class="btn" @click='confirm'>
					确定
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {getAllArea} from '@/api/select.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				cityList: [],
				activeColor: this.$config.themeColor,
				provinceIndex: 0,
				provinceIntoView: '',
				cityIndex: 0,
				cityIntoView: '',
				areaIndex:0,
				areaIntoView: '',
			}
		},
		props: {
			level:{
				type: Number,
				default: 2
			},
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
			}
		},
		async created() {
			let res = await getAllArea({
				region_level: `${this.level}`
			})
			this.cityList = res
			uni.getSystemInfo({
				success: (res) => {
					this.statusBarHeight = res.statusBarHeight  / (uni.upx2px(100) / 100)
				}
			});
		},
		computed: {
			_height() {
				return this.show ? this.height + 'rpx' : '0rpx'
			},
			_top() {
				return this.top + this.statusBarHeight + 88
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
		watch: {
			show(val) {
				this.provinceIntoView = ''
				this.cityIntoView = ''
				this.areaIntoView = ''
				this.setIndex()
			}
		},
		methods: {
			setIndex() {
				console.log(this.defaultCode)
				if (this.defaultCode.length < 2) {
					this.provinceIndex = 0
					this.cityIndex = 0
					this.areaIndex = 0
					
				} else {
					console.log(this.provinceIndex,this.cityIndex,this.areaIndex)
					let provinceIndex = this.cityList.findIndex(item => {
						return item.code == this.defaultCode[0]
					})
					let cityIndex = this.cityList[provinceIndex].children.findIndex(item => {
						return item.code == this.defaultCode[1]
					})
					this.provinceIndex = provinceIndex
					this.cityIndex = cityIndex
					this.provinceIntoView = `province${this.provinceIndex - 2}`
					this.cityIntoView = `city${this.cityIndex - 2}`
					if(this.level > 2){
						if(this.defaultCode[2]){
							let areaIndex = this.cityList[provinceIndex].children[cityIndex].children.findIndex(item => {
								return item.code == this.defaultCode[2]
							})
							this.areaIndex = areaIndex
							this.areaIntoView = `city${this.areaIndex - 2}`
						}else{
							this.areaIndex = 0
							this.areaIntoView = `city${this.areaIndex - 2}`
						}
					}
					
				}
				
			},
			setProvinceIndex(index) {
				this.provinceIndex = index
				this.cityIndex = 0
				this.provinceIntoView = ''
				this.cityIntoView = ''
				setTimeout(() => {
					this.provinceIntoView = `province${this.provinceIndex - 2}`
					this.cityIntoView = `city${this.cityIndex}`
				}, 10)

			},
			setCityIndex(item, index) {
				this.cityIndex = index
				this.cityIntoView = ''
				setTimeout(() => {
					this.cityIntoView = `city${this.cityIndex - 2}`
				}, 10)
			},
			setAreaIndex(item, index){
				console.log(index)
				this.areaIndex = index
				this.areaIntoView = ''
				setTimeout(() => {
					this.areaIntoView = `area${this.areaIndex - 2}`
				}, 10)
			},
			showDropdown() {
				this.show = true
			},
			hideDropdown() {
				this.show = false
			},
			reset() {
				this.$emit('reset')
				this.hideDropdown()
			},
			confirm() {
				this.hideDropdown()
				let arr = []
				let province = {
					code: this.cityList[this.provinceIndex].code,
					name: this.cityList[this.provinceIndex].name
				}
				let city = {
					code: this.cityList[this.provinceIndex].children[this.cityIndex].code,
					name: this.cityList[this.provinceIndex].children[this.cityIndex].name
				}
				let area = {}
				if(this.level > 2){
					area = {
						code: this.cityList[this.provinceIndex].children[this.cityIndex].children[this.areaIndex].code,
						name: this.cityList[this.provinceIndex].children[this.cityIndex].children[this.areaIndex].name
					}
						this.$emit('confirm', [province,city,area])
				}else{
						this.$emit('confirm', [province, city])
				}
			
			},
		}
	}
</script>

<style lang="scss" scoped>
	.mask {
		position: fixed;
		bottom: 0rpx;
		right: 0;
		left: 0;
		z-index: 999;
		overflow: hidden;
		background-color: rgba(0, 0, 0, 0.3);
	}

	.content {
		position: fixed;
		left: 0;
		z-index: 1000;
		overflow: hidden;
		width: 100%;
		height: 0rpx;
		background: #fff;
		transition: 0.3s;

		.scroll-box {
			width: 100%;
			height: calc(100% - 100rpx);
		}

		.left {
			width: 30%;
			height: 100%;

			.item {
				display: flex;
				align-items: center;
				height: 100rpx;
				padding: 0rpx 0rpx;
				color: #323233;
				font-size: 28rpx;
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
			width: 70%;
			height: 100%;

			.item {
				display: flex;
				align-items: center;
				height: 100rpx;
				padding: 0rpx 30rpx;

				text {
					font-weight: 700;
				}
			}
			.item3{
				background-color: #f7f8fa;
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
			background: #D2EFF1;
			color: $theme-color;
		}
	}
</style>
