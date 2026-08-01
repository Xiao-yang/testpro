<template>
	<view class="picker_box" @click="handleClose" v-if="show">
		<view class="team-popup" @click.stop>
			<view class="team-popup-head">
				<view @click="handleCancel">
					{{cancelText}}
				</view>
				<view class="team-popup-head-btn" @click="handleConfirm">
					确定
				</view>
			</view>
			<view class="team-popup-body">
				<picker-view :value="value" @change="handleChange"
					class="picker-view">
					<picker-view-column>
						<view class="item" v-for="(item,index) in years" :key="index">{{item}}年</view>
					</picker-view-column>
					<picker-view-column>
						<view class="item" v-for="(item,index) in months" :key="index">{{item}}月</view>
					</picker-view-column>
					<picker-view-column>
						<view class="item" v-for="(item,index) in days" :key="index">{{item}}日</view>
					</picker-view-column>
				</picker-view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			const date = new Date()
			const years = []
			const year = date.getFullYear()
			const months = []
			const month = date.getMonth() + 1
			const days = []
			const day = date.getDate()
			for (let i = 2013; i <= date.getFullYear(); i++) {
				years.push(i)
			}
			for (let i = 1; i <= 12; i++) {
				months.push(i)
			}
			for (let i = 1; i <= 31; i++) {
				days.push(i)
			}
			return {
				title: 'picker-view',
				years,
				year,
				months,
				month,
				days,
				day,
				value: [9999, month - 1, day - 1],
				visible: true,
				indicatorStyle: `height: 50px;`
			}
		},
		props: {
			show: {
				type: Boolean,
				default: false
			},
			keyName: {
				type: String
			},
			popupTitle: {
				type: String,
				default: '这是标题'
			},
			defaultIndex: {
				type: Array
			},
			cancelText: {
				type: String,
				default: '取消'
			}
		},
		methods: {
			handleClose() {
				this.$emit('close', false)
			},
			handleChange(e) {
				const val = e.detail.value
				this.value = val
				this.year = this.years[val[0]]
				this.month = this.months[val[1]]
				this.day = this.days[val[2]]
			},
			handleConfirm() {
				let str = this.year + '-' + this.month + '-' + this.day
				this.$emit('confirm', str)
				this.handleClose();
			},
			handleCancel() {
				this.$emit('cancel')
			}
		}
	};
</script>


<style lang="scss" scoped>
	.picker_box {
		position: fixed;
		left: 0;
		top: 0;
		width: 100vw;
		height: 100vh;
		background-color: rgba(0, 0, 0, 0.4);
		z-index: 10075;
		transition: 1s;

		.team-popup {
			position: absolute;
			bottom: 0;
			left: 0;
			width: 100%;
			display: flex;
			flex-direction: column;
			padding-bottom: 49rpx;
			background-color: #fff;

			.team-popup-head {
				padding: 20rpx 25rpx 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				font-size: 25rpx;
				color: #909193;
				z-index: 999;
				background-color: #fff;

				.team-popup-head-btn {
					color: #6cd12d;
				}
			}

			.team-popup-body {
				height: 450rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				// animation: animate .5s;
				transition: 10s;
			}
		}

		.picker-view {
			width: 750rpx;
			height: 600rpx;
			margin-top: 20rpx;
		}

		.item {
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 26rpx;
		}

		// /deep/ .uni-picker-view-group{
		// 	animation: animate .5s;
		// }
		// /deep/ .uni-picker-view-content{
		// 	animation: animate .5s;
		// }
		// /deep/ .uni-picker-view-mask{
		// 	animation: animate .5s;
		// }
		// @keyframes animate{
		//     from {
		//         height: 0rpx;
		//     }
		//     to {
		//         height: 450rpx;
		//     }
		// }
	}
</style>