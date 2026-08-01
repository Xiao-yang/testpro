<template>
	<view class="box">
		<view class="buttons">
			<view class="items" :style="{color: isIndex === index ? 'red' : '#333'}"
				v-for="(item,index) in timeDate" :key="index" @click="handleClick(item.id,index)">
				{{item.text}}
			</view>
		</view>
		<view class="cell" v-show="isIndex === 7">
			<view class="item1" @click="handleGo(4)">
				<view class="title1">
					开始时间:
				</view>
				<view class="text">
					{{time1}}
				</view>
				<view class="icon">
					<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
				</view>
			</view>
		</view>
		<view class="cell" v-show="isIndex === 7">
			<view class="item1" @click="handleGo(5)">
				<view class="title1">
					结束时间:
				</view>
				<view class="text">
					{{time2}}
				</view>
				<view class="icon">
					<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
				</view>
			</view>
		</view>
		<view class="select" v-if="showSearch">
			<u-search v-model="params.keyword" @change="handleChange" @custom="handleSearch" @search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<u-datetime-picker closeOnClickOverlay @cancel="showTime1 = false" @confirm="handleConfirm1" :show="showTime1"
			v-model="value1" mode="date"></u-datetime-picker>
		<u-datetime-picker closeOnClickOverlay @cancel="showTime2 = false" @confirm="handleConfirm2" :show="showTime2"
			v-model="value2" mode="date" :minDate="minDate2"></u-datetime-picker>
	</view>
</template>

<script>
	export default {
		props:{
			showSearch: {
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				showTime1: false,
				value1: Date.now() - 86400000,
				showTime2: false,
				value2: '',
				minDate1: 1587524800000,
				minDate2: Date.now(),
				isIndex: 6,
				time1: '',
				time2: '',
				timeDate: [{
						text: '今天',
						id: 1
					},
					{
						text: '本周',
						id: 2
					},
					{
						text: '本月',
						id: 3
					},
					{
						text: '上月',
						id: 4
					},
					{
						text: '本季度',
						id: 5
					},
					{
						text: '本年',
						id: 6
					},
					{
						text: '全部',
						id: 7
					},
					{
						text: '自选时间',
						id: 8
					},
				],
				params:{
					start_date: "",
					end_date: "",
					warehouse_id: '',
					company_id: '',
					password: '',
					keyword: ''
				},
				timer: null
			}
		},
		methods: {
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.$emit('search', this.params)
				},300)
			},
			handleSearch(){
				this.$emit('search', this.params)
			},
			handleClick(id, index) {
				this.isIndex = index
				if(id === 1){
					this.params.start_date = this.getTime(Date.now())
					this.params.end_date = ''
				}else if(id === 2){
					this.params.start_date = this.timeSlotChange('本周').slice(0,this.timeSlotChange('本周').indexOf(' '))
					this.params.end_date = this.timeSlotChange('本周').slice(this.timeSlotChange('本周').indexOf(' ')+1,this.timeSlotChange('本周').length)
				}else if(id === 3){
					this.params.start_date = this.timeSlotChange('本月').slice(0,this.timeSlotChange('本月').indexOf(' '))
					this.params.end_date = this.timeSlotChange('本月').slice(this.timeSlotChange('本月').indexOf(' ')+1,this.timeSlotChange('本月').length)
				}else if(id === 4){
					this.params.start_date = this.timeSlotChange('上月').slice(0,this.timeSlotChange('上月').indexOf(' '))
					this.params.end_date = this.timeSlotChange('上月').slice(this.timeSlotChange('上月').indexOf(' ')+1,this.timeSlotChange('上月').length)
				}else if(id === 5){
					this.params.start_date = this.timeSlotChange('本季度').slice(0,this.timeSlotChange('本季度').indexOf(' '))
					this.params.end_date = this.timeSlotChange('本季度').slice(this.timeSlotChange('本季度').indexOf(' ')+1,this.timeSlotChange('本季度').length)
				}else if(id === 6){
					this.params.start_date = this.timeSlotChange('本年').slice(0,this.timeSlotChange('本年').indexOf(' '))
					this.params.end_date = this.timeSlotChange('本年').slice(this.timeSlotChange('本年').indexOf(' ')+1,this.timeSlotChange('本年').length)
				}else if(id === 7){
					this.params.start_date = ''
					this.params.end_date = ''
				}else if(id === 8){
					this.showTime1 = true
					return
				}
				this.$emit('commit', this.params)
			},
			handleGo(index) {
				if (index === 4) {
					this.showTime1 = true
				} else if (index === 5) {
					if (!this.time1) {
						uni.$u.toast('请先选择开始时间');
					} else {
						this.showTime2 = true
					}
				}
			},
			handleConfirm1(e) {
				if (this.value2 && e.value > (this.value2)) {
					uni.$u.toast('开始时间需小于结束时间');
					return
				}
				this.showTime1 = false
				this.minDate2 = (e.value)
				this.time1 = this.getTime(e.value)
				this.value1 = e.value
				this.params.start_date = this.time1
				if(this.time2){
					this.$emit('commit', this.params)
				}
			},
			handleConfirm2(e) {
				if (this.value1 && e.value < (this.value1)) {
					uni.$u.toast('结束时间需大于等于开始时间');
					return
				}
				this.showTime2 = false
				this.time2 = this.getTime(e.value)
				this.value2 = e.value
				this.params.end_date = this.time2
				this.$emit('commit', this.params)
			},
		}
	}
</script>

<style lang="scss" scoped>
    .box{
		.buttons {
			padding: 10rpx 10rpx 0rpx 10rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: wrap;
			width: 100%;
			background-color: #f8f8f8;
			box-sizing: border-box;
		
			.items {
				margin-bottom: 10rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				width: 24%;
				height: 90rpx;
				font-size: 26rpx;
				color: #333;
				background-color: #fff;
			}
		}
		
		.cell {
			background-color: #fff;
			width: 100%;
			font-size: 26rpx;
			color: #333;
		
			.item1 {
				padding: 20rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				box-sizing: border-box;
				border-bottom: 10rpx solid #f8f8f8;
		
				.text {
					margin: 0rpx 20rpx 0rpx 0rpx;
					text-align: right;
					flex: 1;
				}
		
				.icon {
					display: flex;
					align-items: center;
					border-radius: 10rpx;
					font-size: 24rpx;
				}
			}
		}
		.select{
			padding: 20rpx;
			box-sizing: border-box;
			background-color: #fff;
			border-bottom: 1rpx solid #f8f8f8;
		}
	}
</style>
