<script>
	// import * as Sentry from 'sentry-uniapp'
	import { appUodate } from "@/api/user.js"
	import { userPermission } from '@/api/role.js'
	import Voice from '@/js_sdk/QuShe-baiduYY/QS-baiduyy/QS-baiduyy.js'
	import { handlePush } from "@/util/pushMessage.js"
	import { EventBus } from '@/util/eventBus.js';
	
	export default {
		onShow: function() {
			console.log('App Show')
			//读取Storage里的字体大小
			let fontsize = uni.getStorageSync("fontSize")
			if (fontsize) {
				this.$store.commit('setScaleFontSize',fontsize)
			}
		},
		onHide: function() {
			console.log('App Hide')
		},
		// onError: (err) => {
		// 	Sentry.captureException(err);
		// },
		onLaunch: function(){
			// #ifdef APP-PLUS
			let timer = false;
			let timer1 = false;
			let isShow = false
			// 订单，商品个推， 支付透传
			uni.onPushMessage((res) => {
			    console.log('消息通知2', res) //监听推送消息
				clearTimeout(timer);
				timer = setTimeout(()=>{
					// 通知仓管
					if(res.data.payload.message && res.data.payload.message.notify_type == 5){
						EventBus.$emit('notify', res.data.payload.message);
						return
					}
					// 订单通知
					if(res.data.payload.message && res.data.payload.message.notify_type == 3){
						console.log('订单通知');
						return
					}
					if(res.type === 'receive' && res.data.payload.type !== 'pay'){
						plus.push.clear();
						handlePush(res.data.payload)
					}
				},300)
			})
			plus.push.addEventListener("receive",(msg)=>{
				console.log('消息通知1',msg);
				var platform = uni.getSystemInfoSync().platform;
				if (platform == 'android') {
					// 通知仓管
					if(msg.payload.message && msg.payload.message.notify_type == 5){
						let content = msg.payload.message.notify_content;
						let options = { cover: true, sound: 'system', title: msg.payload.message.notify_title };
						let body = { type: 'notify' }
						let payload = JSON.stringify(body);
						plus.push.createMessage(content, payload, options);
						isShow = true
						return
					}
					// 订单通知
					if(msg.payload.message && msg.payload.message.notify_type == 3){
						console.log('订单通知');
						return
					}
					msg.payload.voice ? Voice(msg.payload.voice) : ''
					plus.push.createMessage(
						msg.payload.body,
						JSON.stringify(msg.payload),
						msg.title
					)
					isShow = true
				}
			})
			plus.push.addEventListener("click",(msg)=>{
				console.log(111111111111,msg);
				clearTimeout(timer1);
				timer1 = setTimeout(()=>{
					if(isShow){
						plus.push.clear();
						handlePush(msg.payload)
						isShow = false
					}
				},300)
			})
			// #endif
			// 扫码默认设置销售操作
			if(!uni.getStorageSync('Operation')){
				uni.setStorageSync('Operation', ['two'])
			}
			// 打单默认设置不打印
			if(!uni.getStorageSync('salesPrint')){
				uni.setStorageSync('salesPrint', 2)
			}
			// 获取用户权限
			if(uni.getStorageSync('auth_token')){
				userPermission().then(res =>{
					uni.setStorageSync('PermissionModuleList', res.data.permission_module_list)
					uni.setStorageSync('PermissionList', res.data.permission_list)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
			//#ifdef APP-PLUS
			// APP检测更新 具体打包流程可以参考：https://ask.dcloud.net.cn/article/35667
			plus.screen.lockOrientation('portrait-primary'); //竖屏正方向锁定
            //获取是否热更新过
			const updated = uni.getStorageSync('updated'); // 尝试读取storage
			
			let platforms = uni.getSystemInfoSync().platform
 
			if (updated.completed === true) {
				// 如果上次刚更新过
				// 删除安装包及安装记录
				console.log('安装记录被删除，更新成功');
				uni.removeSavedFile({
					filePath: updated.packgePath,
					success: res => {
						uni.removeStorageSync('updated');
					}
				});
			} else if (updated.completed === false) {
				uni.removeStorageSync('updated');
				plus.runtime.install(updated.packgePath, {
					force: true
				});
				uni.setStorage({
					key: 'updated',
					data: {
						completed: true,
						packgePath: updated.packgePath
					},
					success: res => {
						console.log('成功安装上次的更新，应用需要重启才能继续完成');
					}
				});
				uni.showModal({
					title: '提示',
					content: '应用将重启以完成更新',
					showCancel: false,
					complete: () => {
						plus.runtime.restart();
					}
				});
			} else {
				//获取当前系统版本信息
				plus.runtime.getProperty(plus.runtime.appid, widgetInfo => {
					//请求后台接口 解析数据 对比版本
					appUodate({
						platform: platforms === 'android' ? 1 : 2,
						version: widgetInfo.version,
						version_code: Number(widgetInfo.versionCode)
					}).then(res => {
						res = res;
						let isURL
						if(res.full_download_url || res.incremental_download_url){
							isURL = true
						}else{
							isURL = false
						}
						if (Number(widgetInfo.versionCode) < res.last_version_code && isURL) {
							let downloadLink = '';
							let hotLink = res.incremental_download_url // 热更新
							let fullLink = res.full_download_url // 全量更新
							let ready = false;
							//校验是是不是热更新
							if (res.incremental_download_url) {
								// 判断系统类型
								if (platforms === 'android') {
									if (hotLink && hotLink !== '#') {
										// 我这里默认#也是没有地址，请根据业务自行修改
										// 安卓：创建下载任务
										if (hotLink.match(RegExp(/.wgt/))) {
											downloadLink = hotLink;
											ready = true;
										} else {
											console.log('安卓推荐.wgt强制更新，.apk的强制更新请您自行修改程序');
										}
									} else {
										console.log('下载地址是空的，无法继续');
									}
								} else {
									if (hotLink && hotLink !== '#') {
										// 我这里默认#也是没有地址，请根据业务自行修改
										// 安卓：创建下载任务
										if (hotLink.match(RegExp(/.wgt/))) {
											downloadLink = hotLink;
											ready = true;
										} else {
											console.log('苹果只支持.wgt强制更新');
										}
									} else {
										console.log('下载地址是空的，无法继续');
									}
								}
								if (ready) {
									let downloadTask = uni.downloadFile({
										url: downloadLink,
										success: res => {
											if (res.statusCode === 200) {
												// 保存下载的安装包
												uni.saveFile({
													tempFilePath: res.tempFilePath,
													success: res => {
														const packgePath = res.savedFilePath;
														// 保存更新记录到stroage，下次启动app时安装更新
														uni.setStorage({
															key: 'updated',
															data: {
																completed: false,
																packgePath: packgePath
															},
															success: () => {
																console.log('成功保存记录');
															}
														});
														// 任务完成，关闭下载任务
														console.log('任务完成，关闭下载任务，下一次启动应用时将安装更新');
														downloadTask.abort();
														downloadTask = null;
													}
												});
											}
										}
									});
								} else {
									console.log('下载地址未准备，无法开启下载任务');
								}
							} else { //不是热更新是在线更新 校验是否强制升级
							    this.$store.commit('setUpdateAppData', res);
							}
						}else{
							console.log('已是最新版本');
						}
					}).catch(err =>{
						console.log(err,'错误了');
						// uni.$u.toast(err.msg);
					})
				});
			}
			//#endif
		}
	}
</script>

<style lang="scss">
	body, html {
	    font-size: 4.5px;
	}
	/*每个页面公共css */
	view {
		box-sizing: border-box
	}

	@import "@/uni_modules/uview-ui/index.scss";
	@import "./assets/style/comm.scss";
	@import "./assets/iconfont/iconfont.css";

	page {
		height: 100%;
	}

	::-webkit-scrollbar {
		display: none;
		width: 0 !important;
		height: 0 !important;
		-webkit-appearance: none;
		background: transparent;
	}
</style>