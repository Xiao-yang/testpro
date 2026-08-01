<template>
	<bc-popup :show="showAddUnit" mode="center" round="20rpx" @close="handleCloseAddUnit">
		<view class="tab">
			<u-tabs :current="current" :list="list" @click="handleClickTab" lineHeight="4rpx" lineWidth="160rpx" lineColor="#00a0ac"></u-tabs>
		</view>
		<view class="pop" v-if="current === 0">
			<view class="input">
				<input v-model="value1" type="text" maxlength="2" placeholder="例: 克,毫升"/>
				<text>/</text>
				<input v-model="value2" type="text" maxlength="2" placeholder="例: 包,瓶"/>
			</view>
			<view class="btn11" @click="handleAddUnit">
				确认新增
			</view>
		</view>
		<view class="pop" v-else>
			<view class="list">
				<view class="item" v-for="(item,index) in $store.state.unitData" :key="index">
					<view class="info">
						{{item.label}}
					</view>
					<view class="icon">
						<checkbox-group @change="checkboxChange(item.label)">
							<checkbox :disabled="item.label === '毫升/包' || item.label === '克/包' || item.label === '克/瓶' || item.label === '毫升/瓶'" :name="item.label"></checkbox >
						</checkbox-group>
					</view>
				</view>
			</view>
			<view style="font-size: 24rpx; color: red;">
				注：默认单位不可删除
			</view>
			<view class="btn11" @click="handleDelUnit" style="background-color: orangered;">
				删除单位
			</view>
		</view>
	</bc-popup>
</template>

<script>
	import {setKeyValue, getKeyValue , getKeyValueList} from '@/api/user.js'
	export default {
		props:{
			showAddUnit:{
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				list: [{
					name: '新增单位',
				}, {
					name: '删除单位'
				}],
				current: 0,
				value1: '',
				value2: '',
				checkList: []
			};
		},
		methods: {
			handleAddUnit(){
				if(!this.value1 || !this.value2){
					uni.$u.toast('请输入完整的商品单位');
					return
				}
				let unitData = this.$store.state.unitData
				let Index = unitData.findIndex(item => item.label === (this.value1 + '/' + this.value2))
				if(Index !== -1){
					uni.$u.toast('该单位已存在');
					return
				}else{
					unitData.push({label: this.value1 + '/' + this.value2})
					this.$emit('handleCloseAddUnit')
					this.value1 = ''
					this.value2 = ''
				}
				this.$store.commit('setUnitData', unitData)
			},
			handleDelUnit(){
				if(this.checkList.length <= 0) {
					uni.$u.toast('请选择要删除的单位');
					return
				}
				let unitData = this.$store.state.unitData
				this.checkList.forEach(item =>{
					let Index = unitData.findIndex(it => it.label === item.label)
					if(Index !== -1){
						unitData.splice(Index, 1)
					}
				})
				this.$store.commit('setUnitData', unitData)
				this.$emit('handleCloseAddUnit')
				this.$emit('handleDelUnit', this.checkList)
			},
			handleClickTab(n){
				this.current = n.index
			},
			handleCloseAddUnit(){
				this.$emit('handleCloseAddUnit')
			},
			checkboxChange(value){
				if (this.checkList.length > 0) {
					let Index = this.checkList.findIndex(item => item.label == value)
					if (Index !== -1) {
						this.checkList.splice(Index, 1)
					} else {
						this.checkList.push({'label': value})
					}
				} else {
					this.checkList.push({'label': value})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	/deep/ .u-tabs__wrapper__nav__item {
		width: 50% !important;
		background-color: #fff;
	}
	.tab{
		padding-top: 20rpx;
		width: 100%;
		font-size: 28rpx;
		font-weight: bold;
	}
	.pop {
		padding: 0rpx 40rpx 40rpx 40rpx;
		width: 80vw;
		box-sizing: border-box;
		text-align: center;
		.input{
			margin: 40rpx 0rpx 70rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			width: 100%;
			input{
				width: 45%;
				height: 80rpx;
				border-bottom: 1rpx solid #cecece;
			}
			text{
				font-size: 28rpx;
			}
		}
		.list{
			padding: 0rpx 20rpx;
			margin: 20rpx 0rpx;
			min-height: 250rpx;
			max-height: 500rpx;
			font-size: 26rpx;
			overflow-y: scroll;
			.item{
				margin-bottom: 10rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				.info{
					flex: 1;
					text-align: center;
					margin-right: 20rpx;
					
				}
			}
		}
		.btn11{
			margin-top: 10rpx;
			width: 100%;
			height: 80rpx;
			line-height: 80rpx;
			text-align: center;
			color: #fff;
			background-color: #00a0ac;
			border-radius: 20rpx;
			font-size: 26rpx;
		}
	}
</style>