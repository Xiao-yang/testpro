<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="content">
		<bc-title title="设备状态" :showBack="true"></bc-title>
		<view class="content_image" >
			<image
				v-if="dataInfo.snapshot"
			  :src="dataInfo.snapshot"
			  mode="heightFix"
			  width="100%"
			  @click="LookImage(dataInfo.snapshot)"
			></image>
			<image v-else src="../../../static/images/status/noimg.png" mode="" width="100%"></image>
		</view>
		<view class="main">
			<view class="main_item">
				<view class="item_left">
					设备名称：
				</view>
				<view> {{dataInfo.device_name }}</view>
			</view>
			<view class="main_item">
				<view class="item_left">
					快照时间：
				</view>
				<view> {{dataInfo.snapshot_time }}</view>
			</view>
			<view class="main_item">
				<view class="item_left">
					最后上线时间：
				</view>
				<view> {{dataInfo.last_online_time }}</view>
			</view>
			<view class="main_item">
				<view class="item_left">
					获取快照：
				</view>
				<view> 
					<u-button text="获取" size="mini" @click="getdeviceRequestSnap"></u-button>
				</view>
			</view>
			<view class="main_item">
				<view class="item_left">
					获取设备状态：
				</view>
				<view> 
					<u-button text="获取" size="mini" @click="getdeviceReport('status')"></u-button>
				</view>
			</view>
			<view class="main_item">
				<view class="item_left">
					设置禁音：
				</view>
				<view> 
					<u-button text="设置" size="mini" @click="getMuteSound"></u-button>
				</view>
			</view>
			<view class="main_item">
				<view class="item_left">
					设置音量：
				</view>
				<view> 
					<u-button text="设置" size="mini" @click="getVolume"></u-button>
					
				</view>
			</view>
			<view class="main_item">
				<view class="item_left">
					音量：
				</view>
				<view> 
					<view> {{device_info_Volume * 100 }}</view>
				</view>
			</view>
			
			<view class="main_item">
				<view class="item_left">
					设备方向：
				</view>
				<view> 
					<view> {{device_info.deviceOrientation === 'portrait'?'竖屏':'横屏' }}</view>
				</view>
			</view>
			<view class="main_item">
				<view class="item_left">
					操作系统版本：
				</view>
				<view> 
					<view> {{device_info.osVersion }}</view>
				</view>
			</view>
			<view class="main_item">
				<view class="item_left">
					软件版本号：
				</view>
				<view> 
					<view> {{device_info.appWgtVersion }}</view>
				</view>
			</view>
			
		</view>
		<u-modal :show="isShowVolume"  title="设置音量大小" showCancelButton asyncClose @confirm="ConfirmVolume" @cancel="CancelVolume">
			<view class="slot-content">
				<view style="display: flex;align-items: center;">
					<view style="font-size: 30rpx;">
						音量：
					</view>
					<u--input
					    placeholder="请输入音量"
					    border="surround"
						 type="number"
					    v-model="VolumeValue"
					  ></u--input>
				</view>
			</view>
		</u-modal>
	</view>
</template>

<script>
	import { AddeviceInfo,AddeviceRequestSnap,AddeviceReport,AddeviceReportVolume } from '@/api/advertisingMachine.js'
	import { debounce, throttle } from '../../../assets/js/prevent.js'; //存放防抖和节流函数的文件
	export default {
		data(){
			return{
				AppId:'',
				dataInfo:{},
				device_info:{},
				device_info_Volume:0,
				isShowVolume:false,
				VolumeValue:''
			}
		},
		onLoad(options) {
			if(options.id){
				this.AppId = options.id
				this.getAddeviceInfo()
			}
		},
		methods:{
			getAddeviceInfo(){
				let obj = {
					device_id:this.AppId
				}
				AddeviceInfo(obj).then((res)=>{
					console.log(res);
					this.dataInfo = {}
					this.dataInfo = res
					if(res.device_info){
						let str = res.device_info;
						// 将单引号替换为双引号，形成有效的 JSON 格式字符串
						str = str.replace(/'/g, '"');
						// 将字符串转换为对象
						this.device_info = JSON.parse(str);
						this.device_info_Volume = this.device_info.Volume
						console.log(this.device_info_Volume);
					}
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},
			LookImage(url){
				uni.previewImage({
					urls:[url]
				})
			},
			getdeviceRequestSnap:debounce(function(){
				let obj = {
					device_id:this.AppId
				}
				// uni.showLoading({
				// 	title:'请稍等...',
				// 	mask:true
				// })
				AddeviceRequestSnap(obj).then((res)=>{
					
					uni.showToast({
						icon:'none',
						title:'获取快照成功',
					})
					let tiem = setTimeout(()=>{
						this.getAddeviceInfo()
						clearTimeout(tiem)
					},5000);
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},400),
			getdeviceReport:debounce(function(type){
				let obj = {
					device_id:this.AppId
				}
				AddeviceReport(obj).then((res)=>{
					if(type === 'status'){
						uni.showToast({
							icon:'none',
							title:'获取设备信息成功'
						})
					}
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},400),
			getMuteSound:debounce(function(){
				let obj = {
					device_id:this.AppId,
					volume:0,
				}
				AddeviceReportVolume(obj).then((res)=>{
					uni.showToast({
						icon:'none',
						title:'设置成功'
					})
					let tiem = setTimeout(()=>{
						this.getAddeviceInfo()
						clearTimeout(tiem)
					},5000);
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},400),
			getVolume(){
				this.isShowVolume = true;
				this.VolumeValue = this.device_info.Volume * 100
			},
			ConfirmVolume(){
				if(this.VolumeValue === ''){
					uni.showToast({
						icon:'none',
						title:'请输入0-100的整数'
					})
					console.log(this.VolumeValue);
					return
				}
				const obj = {
				    device_id: this.AppId,
				    volume: Number(this.VolumeValue)
				  };
				AddeviceReportVolume(obj).then((res) => {
					 uni.showToast({
					 	icon:'none',
					 	title:'设置成功'
					 })
				    let tiem = setTimeout(()=>{
				    	this.getAddeviceInfo()
				    	clearTimeout(tiem)
				    },5000);
					this.isShowVolume = false;
				  })
			},
			CancelVolume(){
				this.isShowVolume = false
			}
			
		}
	}
</script>

<style lang="scss" scoped>
.content{
	min-height: 100vh;
	background-color: #f8f8f8;
	.content_image{
		width: 100%;
		height: 480rpx;
		image{
			width: 100%;
			height: 100%;
		}
	}
	.main{
		background-color: #fff;
		.main_item{
			padding: 20rpx;
			color: #666;
			display: flex;
			align-items: center;
			justify-content: space-between;
			height: 80rpx;
			border-bottom: 1rpx solid #f8f8f8;
			font-size: 25rpx;
			.item_left{
				font-size: 27rpx;
			}
		}
	}

}

</style>