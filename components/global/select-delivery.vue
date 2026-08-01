<template>
	<bc-popup cancelText='取消' confirmText='确定' @confirm='confirm' title="选择物流配送方式" v-model='isShowPopup'>
		<u-radio-group v-model="radio" style='width: 100%;'>
			<u-cell-group :border='false'>
				<view v-for='(item,index) in list' :key='item.val'>
					<u-cell-item :border-bottom='index != 4' use-label-slot :arrow='false' @click='radio = item.value'>
						<template v-slot:title>
							{{item.title}}
						</template>
						<view slot="label" v-if='item.label'>
							{{item.label}}
						</view>
						<u-radio style='width: 34rpx;height: 34rpx;' :active-color="$config.themeColor"
							:name="item.value" slot="right-icon"></u-radio>
					</u-cell-item>
				</view>
			</u-cell-group>
		</u-radio-group>
		<view class="bc-p-col-10 bc-fz-24 bc-p-row-20" style="color: #D96736;">
			<text class="iconfont bc-tips bc-fz-24 bc-p-r-10"></text>
			为避免纠纷，建议提前与买家沟通运费金额
		</view>
	</bc-popup>
</template>

<script>
	export default {
		name: 'SelectDlivery',
		props: {
			value: Boolean,
			arrive: Boolean
		},
		data() {
			return {
				radio: ''
			}
		},
		computed: {
			isShowPopup: {
				get() {
					return this.value
				},
				set(val) {
					this.$emit('input', val)
				}
			},
			list() {
				return [{
						title: '自营物流',
						value: 'self-support',
						label: '通过旗下自营车辆进行配送'
					},
					{
						title: '第三方物流',
						value: 'third_party',
						label: '通过平台物流服务商进行配送'
					},
					this.arrive ? {
						title: '已送达',
						value: 'arrive',
						label: '订单将直接变更为已签收状态'
					} : {
						title: '线下物流',
						value: 'offline',
						label: '通过线下其他物流进行配送'
					}
				]
			}
		},
		methods: {
			confirm() {
				this.$emit('confirm', this.radio, this.list.find(el => el.value === this.radio))
				this.isShowPopup = false
			}
		}
	}
</script>

<style>
</style>
