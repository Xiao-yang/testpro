<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="constant">
		<bc-title title="多设备设置" :showBack="true"></bc-title>
		<view class="main_header">
			<view class="main_header_item">
				<view style="flex: 1;">
					统一切换播放菜单：
				</view>
				<picker @change="PickerChange" :value="pickerData.PlayTypeIDPicker" :range="pickerData.PlayTypeList">
					<view class="uni-input">{{pickerData.PlayTypeName || '未设置名称'}}</view>
				</picker>
			</view>
		</view>
		<view style="height: 60rpx;"></view>
		<view class="main_main">
			<view class="item" v-for="(item,index) in dataList" :key="item.device_id" @click="handleActiveData(item)">
				<view class="item-left">
					{{item.device_name}}
				</view>
				<view class="item-right">
					<view :class="activeItem.some(activeItem => activeItem.device_id === item.device_id) ? 'item-icon' : ''">
						
					</view>
				</view>
			</view>
		</view>
		<!-- 一键下发 -->
		<view class="btn">
			<view class="" @click="goCreate">
				一键下发
			</view>
		</view>
	</view>
</template>

<script>
import { getAdList,getAdRegister,getAdUpdate,AdPlayList,AddevicePlayList,AddevicePlayUpdate } from '@/api/advertisingMachine.js'
	export default {
		data() {
			return {
				// 列表参数
				params:{
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20000,
					company_id: uni.getStorageSync('userInfo').user_company_id,
					keyword: "",
					status: 1,
					device_type: 2
				},
				// 下拉框选择
				pickerData:{
					PlayTypeActID: '',
					PlayTypeName: '请选择',
					PlayTypeList: [],
					PlayTypeListAll: [],
					PlayTypeIDPicker: 0,
				},
				loadStatus: 'loading',
				activeItem:[],
				dataList:[],
			}
		},
		onLoad() {
			this.onGetAdList()
			this.getAdPlayList()
		},
		methods:{
			// 列表数据
			onGetAdList(){
				getAdList(this.params).then((res)=>{
					console.log('成功',res);
					this.dataList = res.list;
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},
			getAdPlayList(){
				let obj = {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20000,
					company_id: uni.getStorageSync('userInfo').user_company_id,
					keyword: "",
					status: 1,
					tag_list: []
				}
				AdPlayList(obj).then((res)=>{
					console.log(res);
					let list = res.list
					this.pickerData.PlayTypeListAll = list
					for(let i = 0 ; i < list.length; i++){
						this.pickerData.PlayTypeList.push(list[i].name || '未设置名称')
					}
					console.log(this.pickerData.PlayTypeList);
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},
			PickerChange(e){
				let i = e.detail.value;
				console.log(i);
				if(this.pickerData.PlayTypeListAll.length === 0) return
				this.pickerData.PlayTypeActID = this.pickerData.PlayTypeListAll[i].id;
				this.pickerData.PlayTypeName = this.pickerData.PlayTypeListAll[i].name;
				this.pickerData.PlayTypeIDPicker = i;
			},
			// 多选
			handleActiveData(item) {
				const index = this.activeItem.findIndex(i => i.device_id === item.device_id);
				console.log('index',index);
				if(index === -1){
					this.activeItem.push(item)
				}else{
					this.activeItem.splice(index,1)
				}
				console.log('activeItem',this.activeItem);
			},
			goCreate(){
				if(this.activeItem.length === 0){
					uni.showToast({
						icon:'none',
						title:'请先选择要下发的设备'
					})
					return
				}
				if(this.pickerData.PlayTypeActID === ''){
					uni.showToast({
						icon:'none',
						title:'请选择要播放的视频列表'
					})
					return
				}
				uni.showLoading({
					mask:true,
					title:'请稍等...'
				})
				let index = 0;
				this.activeItem.forEach((item)=>{
					const param = {
					  device_id: item.device_id,
					  play_list: 0
					};
					AddevicePlayList(param).then((res) => {
						console.log('res',res);
						const obj = {
							device_play_list_id: res.id,
							play_list_id: this.pickerData.PlayTypeActID,
							is_current: 1,
							status: 1
						};
					  AddevicePlayUpdate(obj).then((data) => {
					    console.log('切换成功');
					    index += 1;
					    if (index === this.activeItem.length) {
							uni.showToast({
								icon:'none',
								title:'批量下发成功!'
							})
					      this.pickerData.PlayTypeActID = '';
							this.pickerData.PlayTypeName = '请选择';
							this.pickerData.PlayTypeIDPicker = 0;
							this.activeItem = []
							uni.hideLoading()
					    }
					  }).catch((err)=>{
							uni.showToast({
								icon:'none',
								title:err.msg
							})
						})
					}).catch((err)=>{
						uni.showToast({
							icon:'none',
							title:err.msg
						})
					})
				})
				
			}
			
		}
	}
</script>
<style>
	page{
		background-color: #fff;
	}
</style>
<style scoped lang="scss">
	.checkbox{
		flex-direction: column !important;
	}
	.main_header{
		position: fixed;
		top: 0;
		width: 100%;
		height: 60rpx;
		background-color: #fff;
		border-bottom: 1rpx solid #ebebeb;
		z-index: 20;
		.main_header_item{
			display: flex;
			justify-content: space-between;
			padding: 10rpx 40rpx;
			height: 60rpx;
			font-size: 26rpx;
		}
		.itemtwo{
			border-top: 1rpx solid #f5f5f5;
		}
	}

	.main_main{
		height: 100vh;
		padding: 20rpx 40rpx;
		overflow-y: scroll;
		.item{
			height: 50rpx;
			width: 100%;
			display: flex;
			align-items: center;
			margin-bottom: 20rpx;
			.item-left{
				flex: 1;
				min-width: 0;
				overflow: hidden; // 溢出隐藏
				white-space: nowrap; // 强制一行
				text-overflow: ellipsis; // 文字溢出显示省略号
				font-size: 26rpx;
			}
			.item-right{
				width: 40rpx;
				height: 40rpx;
				border: 1rpx solid #999;
				position: relative;
				cursor: pointer;
			}
			.item-icon {
			    position: absolute;
			    content: " ";
			    width: 15rpx;
			    height: 26rpx;
			    transform: rotate(45deg);
			    border-right: 2px solid #6cd12d;
			    border-bottom: 2px solid #6cd12d;
			    top: -2rpx;
			    left: 10rpx;
				 
			}
		}
	}
	.btn{
		position: fixed;
		left: 0;
		bottom: 0;
		width: 100%;
		height: 120rpx;
		background-color: #fff;
		
		view{
			margin: 0 auto;
			margin-top: 20rpx;
			width: 90%;
			height: 80rpx;
			line-height: 80rpx;
			text-align: center;
			background-color: #6cd12d;
			color: #fff;
			font-size: 26rpx;
		}
	}
</style>