<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="constant">
		<bc-title title="广告机应用" :showBack="true"></bc-title>
		<!-- 内容按钮区 -->
		<view class="main">
			<view class="main_item" v-for="item in dataList" :key="item.device_id" @click="hanldeDetails(item)">
				<view class="item_header">
					<view class="name">
						<text>
							{{item.device_type_info}}
							<text style="font-size: 28rpx;">({{item.company_name}})</text>
						</text>
					</view>
					<view class="edit" @click.stop="goEdit(item)">
						编辑
					</view>
				</view>
				<view class="item_main">
					{{item.device_name}}
				</view>
				<view class="item_header">
					<view class="name">
						{{item.c_time}}
					</view>
					<view class="edit"></view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" />
		</view>
		<!-- 新增按钮 -->
		<view class="btn">
			<view class="" @click="goCreate">
				新增设备
			</view>
		</view>
		<u-modal :show="isShowModal"  showCancelButton @confirm="hanldeAddsub" @cancel="cancelAdd">
			<view class="">
				<view class="slot-content">
					<view class="left">
						设备名称：
					</view>
					<u--input 
						class="input"
					  placeholder="请输入设备名称"
					  border="surround"
					  v-model="AddParams.device_name"
					></u--input>
				</view>
				<view class="slot-content" v-if="isEdit">
					<view class="left">
						优先级：
					</view>
					<u--input
						class="input"
					  placeholder="优先级(数字越大排行越前)"
					  border="surround"
					  v-model="AddParams.priority"
					></u--input>
				</view>
			</view>
		</u-modal>
		<!-- <view class="leftBut" @click="goSetSbut">
			设置
		</view> -->
		<!-- <view @click="goSetSbut" class="leftBut" >
			<u-icon name="grid" color="#6cd12d" size="50"></u-icon>
		</view> -->
	</view>
</template>

<script>
import { getAdList,getAdRegister,getAdUpdate } from '@/api/advertisingMachine.js'
	export default {
		data() {
			return {
				statusBarHeight:0,
				// 列表参数
				params:{
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					company_id: "",
					keyword: "",
					status: 1,
					device_type: 2
				},
				dataList:[],
				isShowModal:false,
				modalTitle:'新增设备',
				AddParams:{
					device_id:'',
					device_type:2,
					device_name: "",
					owner_user_id: "",
					owner_company_id: "",
					status: 1,
					priority: 0
				},
				isEdit:false,
				// userInfo:uni.getStorageSync('userInfo') ,
				loadStatus: 'loading'
			}
		},
		onLoad() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			let userInfo = uni.getStorageSync('userInfo')
			if (userInfo.user_company_id) {
			    this.AddParams.owner_user_id = userInfo.id
				 this.AddParams.owner_company_id = userInfo.user_company_id
				 this.params.company_id = userInfo.user_company_id
				 this.onGetAdList()
			} else {
			   uni.showModal({
			   	title: '温馨提示',
			   	content: '未登录状态，是否前往登录',
			   	success: function (res) {
			   		if (res.confirm) {
			   			console.log('用户点击确定');
							uni.reLaunch({
								url:'/pages/login/wxLogin'
							})
			   		} else if (res.cancel) {
			   			uni.reLaunch({
			   				url:'/pages/home/home'
			   			})
			   		}
			   	}
			   });
			    // 处理未找到存储数据的情况
			}
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page++ 
			this.onGetAdList()
		},
		methods:{
			// 列表数据
			onGetAdList(){
				getAdList(this.params).then((res)=>{
					console.log('成功',res);
					if(this.params.page === 1){
						this.dataList = res.list;
					}else{
						let list = this.dataList.concat(res.list);
						this.dataList = list
					}
					if (this.dataList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.dataList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},
			goEdit(item){
				this.isEdit = true
				this.AddParams.device_name = item.device_name;
				this.AddParams.device_id = item.device_id;
				this.AddParams.priority = item.priority;
				this.isShowModal = true
			},
			goCreate(){
				this.isEdit = false;
				// 允许从相机和相册扫码
				uni.scanCode({
					success: (res)=> {
						// console.log('条码类型：' + res.scanType);
						console.log('条码内容：' + res.result);
						// 判断是不是二维码（条码类型）
						if(res.scanType === 'QR_CODE'){
							if(res.result.indexOf('?deviceId=') === -1 ){
								this.$toast('该二维码无效')
							}else{
								// 手动解析 URL 获取参数值
								const params = this.parseQueryString(res.result);
								const deviceId = params.deviceId;
								const listId = params.listId;
								const adId = params.adId;
								const reId = params.reId;
								// 打印参数值
								console.log("deviceId:", deviceId);
								console.log("listId:", listId);
								console.log("adId:", adId);
								console.log("reId:", reId);
								if(deviceId === ''){
									this.$toast('二维码缺失参数')
								}else{
									this.$toast('已获取设备，请输入设备名称')
									this.AddParams.device_id = deviceId
									this.isShowModal = true
								}
							}
						}
					}
				});
				// this.isShowModal = true
			},
			// 解析 URL 字符串，手动提取参数
			parseQueryString(url) {
			  const params = {};
			  const paramStr = url.split('?')[1];
			  if (paramStr) {
			    const paramPairs = paramStr.split('&');
			    paramPairs.forEach(pair => {
			      const keyValue = pair.split('=');
			      params[keyValue[0]] = decodeURIComponent(keyValue[1]);
			    });
			  }
			  return params;
			},
			hanldeAddsub(){
				if(this.AddParams.device_name === ''){
					this.$toast('请填写设备名称')
					return
				}
				if(this.isEdit){
					if(this.AddParams.priority === ''){
						uni.showToast({
							title: '请填写优先级',
							icon: 'none',
						})
						return
					}
					delete this.AddParams.device_type;
					delete this.AddParams.owner_user_id;
					delete this.AddParams.owner_company_id;
					console.log(this.AddParams);
					getAdUpdate(this.AddParams).then((res)=>{
						uni.showToast({
							title: '编辑成功',
							icon: 'none',
						})
						this.onGetAdList()
						this.cancelAdd()
					}).catch((err)=>{
						uni.showToast({
							icon:'none',
							title:err.msg
						})
					})
				}else{
					delete this.AddParams.priority;
					delete this.AddParams.status;
					getAdRegister(this.AddParams).then((res)=>{
						uni.showToast({
							title: '新增成功',
							icon: 'none',
						})
						this.params.page = 1
						this.onGetAdList()
						this.cancelAdd()
					})
					.catch((err)=>{
						uni.showToast({
							icon:'none',
							title:err.msg
						})
					})
				}
			},
			cancelAdd(){
				let userInfo = uni.getStorageSync('userInfo')
				this.isShowModal = false
				this.AddParams.device_id = '';
				this.AddParams.device_type = 2;
				this.AddParams.device_name = '';
			   this.AddParams.owner_user_id = userInfo.id
				this.AddParams.owner_company_id = userInfo.user_company_id
				this.AddParams.status = 1;
				this.AddParams.priority = 1;
				console.log(this.AddParams);
			},
			hanldeDetails(item){
				uni.navigateTo({
					url:'./application?name='+item.device_name +'&id='+item.device_id
				})
			},
			goSetSbut(){
				uni.navigateTo({
					url:'./application?name=设置&isShowSet=true'
				})
			}
		}
	}
</script>

<style scoped lang="scss">
	.constant{
		min-height: 100vh;
		background-color: #f1f1f1;
		width: 100%;
	}
	page{
		background-color: #f1f1f1;
	}
	.main{
		padding: 20rpx;
		padding-bottom: 100rpx;
		.main_item{
			width: 100%;
			min-height: 250rpx;
			border-radius:20rpx ;
			margin-bottom: 20rpx;
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			padding: 10rpx 20rpx;
			background-color: #fff;
			.item_header{
				display: flex;
				justify-content: space-between;
				align-items: center;
				.name{
					white-space: nowrap;
					padding-left: 10rpx;
					font-size: 30rpx;
					flex: 1;
					.name_text{
						font-size: 30rpx;
					}
				}
				.edit{
					width: 100rpx;
					height: 60rpx;
					border-radius: 20rpx;
					color: #6cd12d;
					font-size: 25rpx;
					padding: 10rpx;
					text-align: center;
				}
			}
			.item_main{
				padding: 20rpx 40rpx;
				text-align: center;
				font-size: 32rpx;
				flex: 1;
				display: flex;
				align-items: center;
			}
		}
		.no_data{
			text-align: center;
			color: #b3b3b3;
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
	.slot-content{
		display: flex;
		align-items: center;
		justify-content: space-around;
		margin-bottom: 20rpx;
		font-size: 28rpx;
		.input{
			flex: 1;
		}
		.left{
			width: 160rpx;
			white-space: nowrap;
		}
	}
	.leftBut{
		position: fixed;
		bottom: 150rpx;
		right: 20rpx;
	}
</style>