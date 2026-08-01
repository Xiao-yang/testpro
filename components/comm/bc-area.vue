<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<bc-areaPop v-model="show" showHeader title="" @confirm="confirm" :closeable="false">
		<picker-view class="bc-area" @change="changePicker" :style="{height: height + 'rpx'}" :value="index">
			<picker-view-column>
				<view class="bc-area-item" v-for="(item,index) in areaList" :key="index">{{item.name}}</view>
			</picker-view-column>
			<picker-view-column v-if="level > 1">
				<template v-if="city">
					<view class="bc-area-item" v-for="(item,index) in city" :key="index">{{item.name}}</view>
				</template>
			</picker-view-column>
			<picker-view-column v-if="level > 2">
				<template v-if="area">
					<view class="bc-area-item" v-for="(item,index) in area" :key="index">{{item.name}}</view>
				</template>
			</picker-view-column>
		</picker-view>
	</bc-areaPop>
</template>

<script>
	import {
		getAllAddress,
		mgAreaListDetail
	} from '@/api/address'
	
	export default {
		props: {
			value: { // 显示与隐藏
				type: Boolean,
				default: false
			},
			title: {
				type: String,
				default: '选择地址'
			},
			zIndex: {
				type: [Number, String],
				default: 9999
			},
			height: {
				type: [Number, String],
				default: 400
			},
			defaultValue: { // 默认值
				type: Array,
				default: () => {
					return []
				}
			},
			level: {
				type: Number,
				default: 3
			},
			isSMF: { // 显示与隐藏
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				areaList: [],
				index: [0, 0, 0]
			}
		},
		watch: {
			value() {
				if (this.value) {
					this.initValue()
				}
			}
		},
		computed: {
			show: {
				get() {
					return this.value;
				},
				set(val) {
					this.$emit('input', val);
				}
			},
			city() {
				let item = this.areaList[this.index[0]];
				return item && item.children;
			},
			area() {
				let item = this.city && this.city[this.index[1]]
				return item && item.children;
			}
		},
		created() {
			if(this.isSMF){
				mgAreaListDetail({
					region_level: String(this.level)
				}).then(res => {
					this.areaList = res;
					this.initValue();
				})
			}else{
				getAllAddress({
					region_level: String(this.level)
				}).then(res => {
					this.areaList = res;
					this.initValue();
				})
			}
		},
		methods: {
			initValue() {
				if (Array.isArray(this.defaultValue) && this.defaultValue.length) { // 初始化
					let [code,
						cityCode,
						areaCode
					] = this.defaultValue; // 取前三个

					// 获取省份下标
					let index = this.getCodeIndex(this.areaList, code);
					// this.index[0] = index;
					this.$set(this.index, 0, index);

					// 获取城市下标
					let cityList = this.areaList[index]?.children;
					if (!cityList) {
						return;
					}
					index = this.getCodeIndex(cityList, cityCode);
					this.$set(this.index, 1, index);
					// this.index[1] = index;

					// 获取区域下标
					let areaList = cityList[index]?.children;
					if (!areaList) {
						return;
					}
					index = this.getCodeIndex(areaList, areaCode);
					this.$set(this.index, 2, index);
					// this.index[2] = index;
				}
			},
			getCodeIndex(list, name) {
				if (!Array.isArray(list)) {
					return 0;
				}

				let index = list.findIndex((el) => {
					return el.name === name;
				})

				if (index !== 0 && !index) { // 没有匹配的城市，直接退出
					return 0;
				}
				return index;
			},
			changePicker(e) {
				let result = e.detail.value;
				for (let i = 0; i < result.length; i++) {
					let item = result[i];
					if (item === 0 || item) { // 0或者其他有效数值
						this.$set(this.index, i, item);
					}
				}

				this.$nextTick(() => {
					let arr = [this.areaList[this.index[0]]];

					if (this.level > 1) {
						arr.push(this.city[this.index[1]])
					}

					if (this.level > 2) {
						arr.push(this.area[this.index[2]])
					}
					this.$emit('change', arr);
				})
			},
			confirm() {
				let arr = [this.areaList[this.index[0]]];

				if (this.level > 1) {
					arr.push(this.city[this.index[1]])
				}

				if (this.level > 2) {
					arr.push(this.area[this.index[2]])
				}
				this.$emit('confirm', arr);
			}
		}
	}
</script>

<style lang="scss">
	.bc-area {

		.bc-area-item {
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 24rpx;
			width: 100%;
		}
	}
</style>
