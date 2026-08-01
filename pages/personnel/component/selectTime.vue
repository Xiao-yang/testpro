<template>
	<view class="boxs">
		<view class="select">
			<view class="time">
				<view class="" style="font-size: 32rpx;">
					开始日期: <text @click="handleSelectTime(1)">{{time1 ? time1 : '请选择'}}</text>
				</view>
				<view class="" style="font-size: 32rpx;">
					结束日期: <text @click="handleSelectTime(2)">{{time2 ? time2 : '请选择'}}</text>
				</view>
			</view>
			<view class="search" v-if="isSearch">
				<u-search placeholder="请输入订单号" v-model="params.keyword" @custom="handleSearch" @search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
			</view>
			<view class="tab" v-if="isSearch">
				<u-tabs :current="Index" :list="list2" @click="handleClickTab" lineHeight="4rpx" lineWidth="160rpx"></u-tabs>
			</view>
		</view>
		<u-datetime-picker v-if="showPop" closeOnClickOverlay @cancel="showTime1 = false" @confirm="handleConfirm1" :show="showTime1"
			:value="value1" mode="date"></u-datetime-picker>
		<u-datetime-picker v-if="showPop" closeOnClickOverlay @cancel="showTime2 = false" @confirm="handleConfirm2" :show="showTime2"
			:value="value2" mode="date" :minDate="minDate2"></u-datetime-picker>
	</view>
</template>

<script defer>
	export default {
		props:{
			isSearch: {
				type: Boolean,
				default: false
			},
			time1: {
				type: [String, Number],
				default: ''
			},
			time2: {
				type: [String, Number],
				default: ''
			},
			value1: {
				type: [String, Number],
				default: Date.now()
			},
			value2: {
				type: [String, Number],
				default: ''
			}
		},
		data() {
			return {
				showPop: false,
				params: {
					desc: "123",
					order_by: "",
					start_date: "",
					end_date: "",
					keyword: "",
				},
				list2: [{
					name: '时间从近到远',
				}, {
					name: '数量从多到少'
				}, {
					name: '总金额从低到高'
				}],
				showTime1: false,
				showTime2: false,
				minDate1: 1587524800000,
				minDate2: 0,
				Index: 0
			}
		},
		mounted() {
			this.showPop = true
		},
		methods: {
			handleSelectTime(index){
				if(index === 1){
					this.showTime1 = true
				}else{
					if (!this.time1) {
						uni.$u.toast('请先选择开始时间');
					} else {
						this.showTime2 = true
					}
				}
			},
			handleSearch(){
				this.params.page = 1
				this.$emit('search', this.params)
			},
			handleClickTab(item){
				if(item.index === 0){
					this.params.order_by = ''
					if(item.index === this.Index){
						if(item.name === '时间从近到远'){
							this.params.desc = ''
							this.list2[0].name = '时间从远到近'
						}else{
							this.params.desc = '123'
							this.list2[0].name = '时间从近到远'
						}
					}else{
						this.params.desc = '123'
						this.list2[0].name = '时间从近到远'
					}
				}else if(item.index === 1){
					this.params.order_by = 'order_goods_count'
					if(item.index === this.Index){
						if(item.name === '数量从多到少'){
							this.params.desc = ''
							this.list2[1].name = '数量从少到多'
						}else{
							this.params.desc = '123'
							this.list2[1].name = '数量从多到少'
						}
					}else{
						this.params.desc = '123'
						this.list2[1].name = '数量从多到少'
					}
				}else if(item.index === 2){
					this.params.order_by = 'order_sale_price'
					if(item.index === this.Index){
						if(item.name === '总金额从低到高'){
							this.params.desc = '123'
							this.list2[2].name = '总金额从高到低'
						}else{
							this.params.desc = ''
							this.list2[2].name = '总金额从低到高'
						}
					}else{
						this.params.desc = ''
						this.list2[2].name = '总金额从低到高'
					}
				}
				this.Index = item.index
				this.$emit('search', this.params)
			},
			handleConfirm1(e) {
				if (this.value2 && (e.value + 28800000) > new Date(this.value2)) {
					uni.$u.toast('开始时间需小于结束时间');
					return
				}
				this.showTime1 = false
				this.$emit('selectTime1', e)
				this.minDate2 = (e.value)
				this.params.start_date = this.getTime(e.value)
				if(this.time2){
					this.$emit('search', this.params)
				}
			},
			handleConfirm2(e) {
				if (this.value1 && e.value < (new Date(this.value1) - 28800000)) {
					uni.$u.toast('结束时间需大于等于开始时间');
					return
				}
				this.showTime2 = false
				this.$emit('selectTime2', e)
				this.params.end_date = this.getTime(e.value)
				this.$emit('search', this.params)
			}
		}
	}
</script>

<style lang="scss" scoped>
    .boxs{
		.select{
		 	padding: 20rpx 0rpx;
		 	box-sizing: border-box;
		 	background-color: #f8f8f8;
		 	font-size: 26rpx;
			/deep/ .u-tabs__wrapper__nav__item__text{
				font-size: 26rpx !important;
			}
			/deep/ .u-tabs__wrapper__nav__item {
				width: 45% !important;
				background-color: #f8f8f8;
			}
		 	.time{
		 		padding: 20rpx 30rpx;
		 		display: flex;
		 		justify-content: space-between;
		 		align-items: center;
		 		width: 100%;
		 		box-sizing: border-box;
		 		view{
		 			width: 50%;
		 		}
		 		text{
		 			margin-left: 20rpx;
		 			color: #6cd12d;
		 		}
		 	}
		 	.search{
		 		padding: 0rpx 20rpx;
		 		box-sizing: border-box;
		 	}
		 }
	}
</style>
