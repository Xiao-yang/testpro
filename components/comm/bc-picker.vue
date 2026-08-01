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
				<picker-view :value="defaultIndex" @change="handleChange" class="picker-view">
					<picker-view-column>
						<view class="item" v-for="(item, index) in columns" :key="index">{{item[keyName]}}</view>
					</picker-view-column>
				</picker-view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			show: {
				type: Boolean,
				default: false
			},
			columns: {
				type: Array,
				default: []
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
		data() {
			return {
				value: [0],
				teamValue: '',
				currentTeamPick: 0
			};
		},
		methods: {
			handleClose() {
				this.$emit('close', false)
			},
			handleChange(e) {
				this.teamValue = this.columns[e.detail.value[0]];
				this.$emit('change', this.teamValue ? this.teamValue : this.columns[0]);
				this.currentTeamPick = e.detail.value[0];
			},
			handleConfirm() {
				this.teamValue = this.columns[this.currentTeamPick];
				this.$emit('confirm', this.teamValue, this.currentTeamPick)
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

	}
</style>