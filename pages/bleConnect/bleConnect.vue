<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="content">
		<bc-title title="蓝牙连接" :showBack="true"></bc-title>
<!-- 		<button class="btn" type="primary" :loading="isSearching" @tap="startSearch">开始搜索 </button>
		<button class="btn" type="warn" @tap="stopSearch">停止搜索</button> -->
		<view class="box" v-if="list.length <= 0 && !isConnection">
			<view class="img">
				<image src="../../static/images/my/goods_detail_no.png" mode=""></image>
			</view>
			<view class="text">
				蓝牙列表为空，请点击搜索蓝牙
			</view>
		</view>
		<view class="list" v-if="isConnection" style="padding-bottom: 20rpx;">
			<view class="tip">
				已连接蓝牙(点击直接去打印)
			</view>
			<view class="item" style="background-color: #6cd12d;" @click="openControl">
				<view class="name block" style="font-size: 36rpx;">{{datadConnection.name}}</view>
				<view class="deviceId block" style="font-size: 22rpx;">{{datadConnection.deviceId}}</view>
			</view>
		</view>
		<view class="list" v-if="list1.length > 0" style="padding-bottom: 20rpx;">
			<view class="tip">
				已配对过的蓝牙(点击连接)
			</view>
			<view v-for="(item) in list1" :data-title="item.deviceId" :data-name="item.name"
				:data-advertisData="item.advertisServiceUUIDs" :key="item.deviceId" @tap="bindViewTap">
				<view class="item" style="background-color: #68BAEA;">
					<view class="name block" style="font-size: 36rpx;">{{item.name}}</view>
					<view class="deviceId block" style="font-size: 22rpx;">{{item.deviceId}}</view>
				</view>
			</view>
		</view>
		<view class="list"  v-if="list.length > 0">
			<view class="tip">
				搜索到的附近蓝牙(点击连接)
			</view>
			<view v-for="(item) in list" :data-title="item.deviceId" :data-name="item.name"
				:data-advertisData="item.advertisServiceUUIDs" :key="item.deviceId" @tap="bindViewTap">
				<view class="item">
					<view class="name block" style="font-size: 36rpx;">{{item.name}}</view>
					<view class="deviceId block" style="font-size: 22rpx;">{{item.deviceId}}</view>
				</view>
			</view>
		</view>
		<view class="btn" @tap="startSearch" v-show="!isSearching">
			开始搜索
		</view>
		<view class="btn" @tap="stopSearch" style="background-color: #ff968c;" v-show="isSearching">
			停止搜索
		</view>
		<!-- <view class="" @click="openControl">
			跳转
		</view> -->
	</view>
</template>

<script defer>
	import {
		mapState
	} from 'vuex';
	export default {
		data() {
			return {
				isSearching: false, //是否正在搜索中
				list: [],
				list1: [],
				services: [],
				serviceId: 0,
				writeCharacter: false,
				readCharacter: false,
				notifyCharacter: false,
				orderData: {},
				type: '',
				goodsData: {},
				isConnection: false,
				datadConnection: {},
				isBatch: false,
				isWarehouse: false
			};
		},
		computed: mapState(['sysinfo', 'Bluetooth']),
		onLoad(options) {
			this.isWarehouse = options.isWarehouse ? true : false
			if(options.batchPrint){
				this.isBatch = true
				this.goodsData = JSON.parse(decodeURIComponent(options.batchPrint.replace(/%/g, '%25')))
				return
			}
			// 打印标签
			if(options.goodsObj){
				this.goodsData = JSON.parse(decodeURIComponent(options.goodsObj.replace(/%/g, '%25')))
			}else{
			    this.type = options.type
			    this.orderData = JSON.parse(decodeURIComponent(options.order.replace(/%/g, '%25')))
			}
		},
		onShow() {
			uni.showLoading({
				title: '加载中...',
			})
			let that = this
			let {
				BLEInformation
			} = that.Bluetooth;
			if(BLEInformation.deviceId){
				let t = setTimeout(() => {
					// 获取蓝牙服务
					plus.bluetooth.getBLEDeviceServices({
						deviceId: BLEInformation.deviceId,
						success(res) {
							let arr = uni.getStorageSync('bluetoothList')
							let isHave = arr.find(item => item.deviceId === BLEInformation.deviceId)
							if(isHave){
								that.isConnection = true
								that.datadConnection = isHave
							}
							if(that.list1.length > 0){
								let index = that.list1.findIndex(item => item.deviceId === isHave.deviceId)
								if(index !== -1){
									that.list1.splice(index,1)
								}
							}
							uni.hideLoading()
						},
						fail: function(e) {
							uni.closeBLEConnection({
								deviceId: BLEInformation.deviceId,
								success: (res) => {
									this.isConnection = false
									this.datadConnection = {}
								}
							})
							that.errorCodeTip(e.code);
							uni.hideLoading()
						}
					})
					clearTimeout(t);
				}, 1500)
			}else{
				uni.hideLoading()
			}
		},
		onUnload() {
			//停止搜索蓝牙设备
			if (this.isSearching) {
				uni.stopBluetoothDevicesDiscovery();
			}
		},
		methods: {
			//错误码提示
			errorCodeTip(code) {
				if (code == 0) {
					//正常
				} else if (code == 10000) {
					uni.showToast({
						title: '未初始化蓝牙适配器',
						icon: 'none'
					})
				} else if (code == 10001) {
					uni.showToast({
						title: '当前蓝牙适配器不可用',
						icon: 'none'
					})
				} else if (code == 10002) {
					uni.showToast({
						title: '没有找到指定设备',
						icon: 'none'
					})
				} else if (code == 10003) {
					uni.showToast({
						title: '连接失败',
						icon: 'none'
					})
				} else if (code == 10004) {
					uni.showToast({
						title: '没有找到指定服务',
						icon: 'none'
					})
				} else if (code == 10005) {
					uni.showToast({
						title: '没有找到指定特征值',
						icon: 'none'
					})
				} else if (code == 10006) {
					uni.showToast({
						title: '当前连接已断开',
						icon: 'none'
					})
				} else if (code == 10007) {
					uni.showToast({
						title: '当前特征值不支持此操作',
						icon: 'none'
					})
				} else if (code == 10008) {
					uni.showToast({
						title: '其余所有系统上报的异常',
						icon: 'none'
					})
				} else if (code == 10009) {
					uni.showToast({
						title: 'Android 系统特有，系统版本低于 4.3 不支持 BLE',
						icon: 'none'
					})
				}
			},
			// 1.开始搜索蓝牙
			startSearch() {
				let that = this
				// 1.1 uni.openBluetoothAdapter初始化蓝牙模块
				uni.openBluetoothAdapter({
					success(res) {
						// 1.2 uni.getBluetoothAdapterState获取本机蓝牙适配器状态
						uni.getBluetoothAdapterState({
							success(res2) {
								if (res2.available) { // 蓝牙适配器是否可用
									that.isSearching = true;
									if (res2.discovering) {
										uni.showToast({
											title: '正在搜索附近打印机设备',
											icon: "none"
										})
										return;
									}

									//获取蓝牙设备信息
									that.getBluetoothDevices()
									// that.checkPemission()
								} else {
									uni.showModal({
										title: '提示',
										content: '本机蓝牙不可用',
									})
								}
							}
						});
					},
					fail() {
						uni.showModal({
							title: '提示',
							content: '蓝牙初始化失败，请打开蓝牙',
						})
					}
				})
			},
			// 2.停止搜索蓝牙
			stopSearch() {
				// 停止搜寻附近的蓝牙外围设备
				uni.stopBluetoothDevicesDiscovery({
					success: (res) => {
						this.isSearching = false;
					},
					fail: (e) => {
						this.errorCodeTip(e.errCode);
					}
				})
			},
			// 3.校验权限
			checkPemission() {
				let that = this
				let {
					BLEInformation
				} = that.Bluetooth;
				let platform = BLEInformation.platform;
				that.getBluetoothDevices();
			},
			// 4.获取蓝牙设备信息
			getBluetoothDevices() {
				let that = this
				that.list = [];
				// 开始搜寻附近的蓝牙外围设备
				uni.startBluetoothDevicesDiscovery({
					success(res) {
						//蓝牙设备监听 uni.onBluetoothDeviceFound 监听寻找到新设备的事件
						plus.bluetooth.onBluetoothDeviceFound((result) => {
							let arr = that.list;
							let devices = [];
							let list = result.devices;
							for (let i = 0; i < list.length; ++i) {
								if (list[i].name && list[i].name != "未知设备") {
									let arrNew = arr.filter((item) => {
										return item.deviceId == list[i].deviceId;
									});
									if (arrNew.length == 0) {
										devices.push(list[i]);
									}
								}
							}
							that.list = arr.concat(devices);
							// 将已链接过的蓝牙排到前面
							if(uni.getStorageSync('bluetoothList') && uni.getStorageSync('bluetoothList').length > 0){
								let arr = uni.getStorageSync('bluetoothList')
								arr.forEach(item =>{
									let Index = that.list.find(item1 => item1.deviceId === item.deviceId)
									if(Index){
										let obj = that.list1.find(item2 => item2.deviceId === Index.deviceId)
										if(!obj){
											that.list1.push(Index)
										}
									}
								})
							}
						});
						that.time = setTimeout(() => {
							// 获取在蓝牙模块生效期间所有已发现的蓝牙设备。包括已经和本机处于连接状态的设备。
							plus.bluetooth.getBluetoothDevices({
								success(res2) {
									let devices = [];
									let list = res2.devices;
									for (let i = 0; i < list.length; ++i) {
										if (list[i].name && list[i].name != "未知设备") {
											devices.push(list[i]);
										}
									}
									that.list = devices;
									if(that.list.length <= 0){
										uni.$u.toast('搜索不到设备，请检查位置信息或打印机是否开启')
										that.stopSearch()
									}
								},
							})

							clearTimeout(that.time);
						}, 3000);
					}
				});

			},
			// 5.绑定蓝牙
			bindViewTap(e) {
				// 已连接
				if(this.isConnection){
					uni.showModal({
						title: '提示',
						content: '蓝牙已连接,继续操作将断开已连接的蓝牙,是否断开连接?',
						success: (res) => {
							if (res.confirm) {
								uni.closeBLEConnection({
									deviceId: this.datadConnection.deviceId,
									success: (res) => {
										this.isConnection = false
										this.datadConnection = {}
									}
								})
							} else if (res.cancel) {
					            return
							}
						}
					});
				}
				let that = this;
				let {
					title,
					name
				} = e.currentTarget.dataset;
				let {
					BLEInformation
				} = that.Bluetooth;
				this.stopSearch();

				that.serviceId = 0;
				that.writeCharacter = false;
				that.readCharacter = false;
				that.notifyCharacter = false;
				uni.showLoading({
					title: '正在连接',
				})
				// uni.createBLEConnection
				plus.bluetooth.createBLEConnection({
					deviceId: title,
					success(res) {
						BLEInformation.deviceId = title;
						BLEInformation.blName = name;
						that.$store.commit('BLEInformationSet', BLEInformation);
						that.getSeviceId()
					},
					fail(e) {
						uni.$u.toast('连接失败,请重试')
						that.errorCodeTip(e.errCode);
						uni.hideLoading()
					}
				})
			},
			// 6.获取蓝牙设备所有服务(service)。
			getSeviceId() {
				let that = this;
				let {
					BLEInformation
				} = that.Bluetooth;
				// uni.getBLEDeviceServices
				let t = setTimeout(() => {
					// 获取蓝牙服务
					plus.bluetooth.getBLEDeviceServices({
						deviceId: BLEInformation.deviceId,
						success(res) {
							if(res.services.length <= 0){
								uni.hideLoading()
								uni.$u.toast('获取到该蓝牙的服务为空，请切换正确的蓝牙')
							}else{
								that.services = res.services;
								that.getCharacteristics()
							}
						},
						fail: function(e) {
							that.errorCodeTip(e.code);
						}
					})
					clearTimeout(t);
				}, 1500)
			},
			// 7.
			getCharacteristics() {
				var that = this
				let {
					services: list,
					serviceId: num,
					writeCharacter: write,
					readCharacter: read,
					notifyCharacter: notify
				} = that;
				let {
					BLEInformation
				} = that.Bluetooth;
				// uni.getBLEDeviceCharacteristics
				// 获取蓝牙设备某个服务中所有特征值
				plus.bluetooth.getBLEDeviceCharacteristics({
					deviceId: BLEInformation.deviceId,
					serviceId: list[num].uuid,
					success(res) {
						if(res.characteristics){
							for (var i = 0; i < res.characteristics.length; ++i) {
								var properties = res.characteristics[i].properties
								var item = res.characteristics[i].uuid
								if (!notify) {
									if (properties.notify && !properties.write && !properties.read && !properties.indicate) {
										BLEInformation.notifyCharaterId = item;
										BLEInformation.notifyServiceId = list[num].uuid;
										that.$store.commit('BLEInformationSet', BLEInformation);
										notify = true
									}
								}
								if (!write) {
									if (properties.write && !properties.notify && !properties.read && !properties.indicate) {
										BLEInformation.writeCharaterId = item;
										BLEInformation.writeServiceId = list[num].uuid;
										that.$store.commit('BLEInformationSet', BLEInformation);
										write = true
									}
								}
								if (!read) {
									if (properties.read && !properties.notify && !properties.write && !properties.indicate) {
										BLEInformation.readCharaterId = item;
										BLEInformation.readServiceId = list[num].uuid;
										that.$store.commit('BLEInformationSet', BLEInformation);
										read = true
									}
								}
							}
							if (!write || !notify || !read) {
								num++
								that.writeCharacter = write;
								that.readCharacter = read;
								that.notifyCharacter = notify;
								that.serviceId = num;
								if (num == list.length) {
									uni.showModal({
										title: '提示',
										content: '找不到该读写的特征值',
									})
								} else {
									that.getCharacteristics()
								}
							} else {
								that.openControl()
							}
						}else{
							that.errorCodeTip(10005);
						}
					},
					fail: function(e) {
						that.errorCodeTip(e.errCode);
					}
				})
			},
			openControl: function() {
				let that = this
				let {
					BLEInformation
				} = that.Bluetooth;
				uni.hideLoading()
				// 将连接到的蓝牙信息存储到本地
				let data = this.list.find(item => item.deviceId === BLEInformation.deviceId)
				if(data){
					if(uni.getStorageSync('bluetoothList') && uni.getStorageSync('bluetoothList').length > 0){
						let arr = uni.getStorageSync('bluetoothList')
						// 判断该蓝牙是否已经存在
						let isHave = arr.findIndex(item => item.deviceId === data.deviceId)
						if(isHave === -1){
							arr.unshift({
								deviceId: data.deviceId,
								name: data.name,
							})
							uni.setStorageSync('bluetoothList', arr)
						}else{
							arr.splice(isHave,1)
							setTimeout(() =>{
								arr.unshift({
									deviceId: data.deviceId,
									name: data.name,
								})
								uni.setStorageSync('bluetoothList', arr)
							},100)
						}
					}else{
						let arr = [{
							deviceId: data.deviceId,
							name: data.name,
						}]
						uni.setStorageSync('bluetoothList', arr)
					}
				}
				if(this.isBatch){
					uni.redirectTo({
						url: `/pages/sendCommand/sendCommand?${this.isWarehouse ? 'isWarehouse=1&' : ''}batchPrint=` + encodeURIComponent(JSON.stringify(this.goodsData))
					})
					return
				}
				// 打印票据
				if(this.type){
					uni.navigateTo({
						url: `/pages/sendCommand/sendCommand?type=${this.type}&order=` + encodeURIComponent(JSON
							.stringify(this.orderData))
					})
				}else{
					uni.navigateTo({
						url: `/pages/sendCommand/sendCommand?goodsObj=` + encodeURIComponent(JSON.stringify(this.goodsData))
					})
				}
				
			},
		}
	}
</script>

<style lang="less" scoped>
	
	.content{
		.box{
			padding: 50rpx 0rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			box-sizing: border-box;
			border-top: 1rpx solid #f8f8f8;
			.img{
				image{
					width: 400rpx;
					height: 350rpx;
				}
			}
			.text{
				font-size: 26rpx;
				color: #666;
			}
		}
		.list{
			padding-bottom: 280rpx;
			box-sizing: border-box;
			.tip{
				padding: 10rpx 20rpx;
				color: #666;
				font-size: 24rpx;
				box-sizing: border-box;
				border-top: 1rpx solid #f8f8f8;
			}
			.btn {
				margin-top: 50rpx;
				height: 40px;
				width: 600rpx;
				line-height: 40px;
				font-size: 25rpx;
			}
			
			.item {
				display: block;
				font-family: Arial, Helvetica, sans-serif;
				font-size: 14px;
				margin: 0 30px;
				margin-top: 10px;
				background-color: #FFA850;
				border-radius: 5px;
				border-bottom: 2px solid #68BAEA;
			}
			
			.block {
				display: block;
				color: #ffffff;
				padding: 5px;
			}
		}
		.btn{
			position: fixed;
			left: 50%;
			bottom: 80rpx;
			transform: translate(-50%, 0);
			width: 200rpx;
			height: 200rpx;
			border-radius: 50%;
			font-size: 26rpx;
			text-align: center;
			line-height: 200rpx;
			background-color: #68BAEA;
			color: #fff;
		}
	}
</style>