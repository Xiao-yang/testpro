<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="content" @click="Index = -1">
		<bc-title title="智能客服" rightBtn="清空记录" @rightClick="handleClear" :showBack="true"></bc-title>
		<view class="content-box" @touchstart="touchstart" id="content-box" :class="{'content-showfn':showFunBtn}">
			<!-- 背景图- 定位方式 -->
			<!-- <image class="content-box-bg" src="" :style="{ height: imgHeight }"></image> -->
			<view class="content-box-loading" v-if="params.page !== 1"><u-loadmore mode="flower" :status="loadStatus"></u-loadmore></view>
			<view class="content-box-icon">
				<view class="content-box-text">
					您好，宝乡通客服为您服务！
					<view class="content-box-image">
						<image src="/static/logo.png" mode=""></image>
					</view>
				</view>
			</view>
			<view class="message" v-for="(item, index) in messageList" :key="item.id" :id="`msg-${item.id}`">
				<view class="message-item " :class="item.type === 1 ? 'right' : 'left'">
					<image class="img" :src="item.type === 1 ? '/static/images/my/avatar.png' : '/static/logo.png'" mode="aspectFill"></image>
					<!-- <view class="content" v-if="item.message" @longpress.stop="longpress(item,index)"> -->
					<view class="content" v-if="item.message">
					    {{ item.message }}
						<!-- <view class="content_del" v-if="Index === index && item.type === 1" style="top: -65rpx;" @click.stop="handleDel(item.id, index)">
							删除
						</view>
						<view class="content_del" v-if="Index === index && item.type !== 1" style="top: -65rpx;" @click.stop="handleDel(item.id, index)">
							删除
						</view> -->
					</view>
					<!-- contentType = 2 语音 -->
					<!-- <view class="content contentType2" :class="[{ 'content-type-right': item.isItMe }]"
						v-if="item.contentType == 2" @tap="handleAudio(item)" hover-class="contentType2-hover-class"
						:style="{width:`${130+(item.contentDuration*2)}rpx`}">
						<view class="voice_icon" :class="[
								{ voice_icon_right: item.isItMe },
								{ voice_icon_left: !item.isItMe },
								{ voice_icon_right_an: item.anmitionPlay && item.isItMe },
								{ voice_icon_left_an: item.anmitionPlay && !item.isItMe }
							]"></view>
						<view class="">{{ item.contentDuration }}''</view>
					</view> -->
				</view>
			</view>
			<view class="message" v-if="messageList.length > 0 && messageList[messageList.length - 1].type === 1" :id="`msg-${messageList[messageList.length - 1].id + 1}`">
				<view class="message-item left">
					<image class="img" src="/static/logo.png" mode="aspectFill"></image>
					<view class="content">
					   <div class="loading">
					        <div class="item" v-for="item in 8" :key="item"></div>
					    </div>
					</view>
				</view>
			</view>
		</view>

		<!-- 底部聊天输入框 -->
		<view class="input-box" :class="{ 'input-box-mpInputMargin': mpInputMargin }">
			<view class="input-box-flex">
				<image class="icon_img" src="../../static/keyboard.png"
					@click="switchChatType('voice')"></image>
				<!-- <image v-if="chatType === 'voice'" class="icon_img" src="../../static/voice.png"
					@click="switchChatType('keyboard')"></image>
				<image v-if="chatType === 'keyboard'" class="icon_img" src="../../static/keyboard.png"
					@click="switchChatType('voice')"></image> -->
				<view class="input-box-flex-grow">
					<textarea v-if="chatType === 'voice'" v-model="formData.content" @confirm="sendMsg(null)"
						:autoHeight="true" cols="30" rows="10"></textarea>
					<view class="voice_title" v-if="chatType === 'keyboard'"
						:style="{ background: recording ? '#c7c6c6' : '#FFFFFF' }" @touchstart.stop.prevent="startVoice"
						@touchmove.stop.prevent="moveVoice" @touchend.stop="endVoice" @touchcancel.stop="cancelVoice">
						{{ voiceTitle }}
					</view>
				</view>

				<button class="btn" type="primary" size="mini" @touchend.prevent="sendMsg(null)">发送</button>
			</view>
		</view>

		<!-- //语音动画 -->
		<view class="voice_an" v-if="recording">
			<view class="voice_an_icon">
				<view id="one" class="wave"></view>
				<view id="two" class="wave"></view>
				<view id="three" class="wave"></view>
				<view id="four" class="wave"></view>
				<view id="five" class="wave"></view>
				<view id="six" class="wave"></view>
				<view id="seven" class="wave"></view>
			</view>
			<view class="text">{{voiceIconText}}</view>
		</view>
	</view>
</template>

<script>
	import {
		chatList,
		chatCreate,
		chatDelete
	} from '@/api/customerService.js'
	export default {
		data() {
			return {
				fromUserInfo: {},
				formData: {
					content: '',
					limit: 15,
					index: 1
				},
				messageList: [],
				loading: true, //标识是否正在获取数据
				// imgHeight: '1000px',
				mpInputMargin: false, //适配微信小程序 底部输入框高度被顶起的问题
				chatType: "voice", // 图标类型 'voice'语音 'keyboard'键盘
				voiceTitle: '按住 说话',
				Recorder: uni.getRecorderManager(),
				Audio: uni.createInnerAudioContext(),
				recording: false, //标识是否正在录音
				isStopVoice: false, //加锁 防止点击过快引起的当录音正在准备(还没有开始录音)的时候,却调用了stop方法但并不能阻止录音的问题
				voiceInterval: null,
				voiceTime: 0, //总共录音时长
				canSend: true, //是否可以发送
				PointY: 0, //坐标位置
				voiceIconText: "正在录音...",
				showFunBtn: false, //是否展示功能型按钮
				AudioExam: null, //正在播放音频的实例
				params: {
					desc: "123",
					order_by: "",
					page: 1,
					size: 40,
					status: 1,
					start_date: "",
					end_date: "",
					keyword: ""
				},
				timer: null,
				timer1: null,
				loadStatus: 'loading',
				newContent: '',
				isOnce: false, // 表示发送信息后,第一次调用列表接口
				Index: -1,
				imgUrl: '',
				screenHeight: 0,
				isShow: true
			};
		},
		onLoad(info) {
			// 用户头像
			this.imgUrl = uni.getStorageSync('userInfo').company_image || ''
			// 获取屏幕高度
			const res = uni.getSystemInfoSync();
			this.screenHeight = res.windowHeight
			
			// //录音开始事件
			// this.Recorder.onStart(e => {

			// 	this.beginVoice();
			// });
			// //录音结束事件
			// this.Recorder.onStop(res => {
			// 	clearInterval(this.voiceInterval);
			// 	this.handleRecorder(res);
			// });

			// //音频停止事件
			// this.Audio.onStop(e => {
			// 	this.closeAnmition();
			// });

			// //音频播放结束事件
			// this.Audio.onEnded(e => {
			// 	this.closeAnmition();
			// });
		},
		onReady() {
			this.joinData();
			uni.onKeyboardHeightChange(res => {
				this.onKeyboardHeightChange(res)
				if (res.height == 0) {} else {
					this.showFunBtn = false;
				}
			});
		},
		onHide() {
			clearInterval(this.timer)
			clearInterval(this.timer1)
		},
		onUnload() {
			clearInterval(this.timer)
			clearInterval(this.timer1)
		},
		onPageScroll(e) {
			if (e.scrollTop < 50) {
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				setTimeout(() => {
					this.params.page += 1
					this.joinData()
				}, 300);
			}
			this.isShow = false
			if(this.messageList.length <= 0) {
				clearInterval(this.timer)
				return
			}
			const sel = `#msg-${this.messageList[this.messageList.length - 1].id}`;
			const query = uni.createSelectorQuery().in(this);
			query.select(sel).boundingClientRect(data => {
				// 在屏幕可视区域
				if((data.bottom) < this.screenHeight){
					clearInterval(this.timer)
					this.timer = setInterval(() =>{
						this.params.page = 1
						this.joinData()
						console.log('滚动');
					},2500)
				}else{
					clearInterval(this.timer)
				}
			}).exec();
		},
		watch:{
			isShow:{
				handler(newVal){
					console.log(newVal,1111);
					if(newVal){
						clearInterval(this.timer1)
					    this.timer1 = setInterval(() =>{
						    this.params.page = 1
						    this.joinData()
						    console.log('侦听器');
					    },2500)
					}else{
						clearInterval(this.timer1)
					}
				},
				immediate: true
			}
		},
		methods: {
			//拼接消息 处理滚动
			joinData() {
				chatList(this.params).then(res => {
					if(this.params.page === 1){
						this.messageList = res.list.reverse()
						// 还未获取到回答信息
						if(this.messageList.length <= 0) return
						const sel = `#msg-${this.messageList[this.messageList.length - 1].id}`;
						this.$nextTick(() => {
							this.bindScroll(sel, 10000);
						});
					}else{
						this.messageList = [...new Set([...res.list.reverse(), ...this.messageList])]
						//填充数据后，视图会自动滚动到最上面一层然后瞬间再跳回bindScroll的指定位置 ---体验不是很好，后期优化
						const {
							index
						} = this.formData;
						const sel =
							`#msg-${index > 1 ? this.messageList[0].id : res.list[res.list.length - 1].id}`;
						this.$nextTick(() => {
							this.bindScroll(sel, -40);
							if (res.count > this.messageList.length) {
								this.formData.index++;
							}
						});
					}
					if (this.messageList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.messageList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			//处理滚动
			bindScroll(sel, num, duration = 0) {
				const query = uni.createSelectorQuery().in(this);
				query
					.select(sel)
					.boundingClientRect(data => {
						uni.pageScrollTo({
							scrollTop: data && data.top + num,
							duration
						});
					})
					.exec();
			},
			// 输入框聚焦时，滚到到最新信息
			onKeyboardHeightChange(res) {
			  const { height, duration } = res;
			  // 键盘弹起
			  if (height > 0 && this.messageList.length > 0) {
			      const sel = `#msg-${this.messageList[this.messageList.length - 1].id}`;
			      this.bindScroll(sel, 10000000);
			  }
			},
			//发送消息
			async sendMsg(data) {
				this.params.page = 1
				// data存在时，证明不是文字输入
				if (data) {
					if (data.contentType == 2) {
						//说明是发送语音
						params.content = data.content;
						params.contentType = data.contentType;
						params.contentDuration = data.contentDuration;
						params.anmitionPlay = false;
					}
				} else if (!this.$u.trim(this.formData.content)) {
					//验证输入框书否为空字符传
					return;
				}
				
				// 文字输入
				this.newContent = this.formData.content
				this.formData.content = '';
				// 将新消息push到数组，展示到页面
				this.messageList.push({
					id: this.messageList.length > 0 ? this.messageList[this.messageList.length - 1].id + 1 : '999999999',
					message: this.newContent,
					type: 1,
					type_info: '发送消息',
					uuid: null
				});
				// 清空输入框，并滚动到当前信息
				if (this.messageList.length > 0) {
					console.log(this.messageList[this.messageList.length - 1]);
				    this.$nextTick(() =>{
				    	const sel = `#msg-${this.messageList[this.messageList.length - 1].id + 1}`;
				    	this.bindScroll(sel, 10000000);
				    })
				}
				
				// 调接口发送信息
				chatCreate({
					msg: this.newContent
				}).then(res =>{
					this.isOnce = true
					this.joinData();
					this.$nextTick(() => {
						if (this.showFunBtn) {
							this.showFunBtn = false;
						}
					});
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
				// this.touchstart()
			},
			handleClear(){
				if(this.messageList.length <= 0){
					uni.$u.toast('记录已清空');
					return
				}
				uni.showModal({
					title: '提示',
					content: '确定要清空记录吗',
					success: (res) => {
						if (res.confirm) {
							chatDelete({
								msg_id: ''
							}).then(res => {
								this.params.page = 1
								this.messageList = []
								clearInterval(this.timer)
								this.isShow = true
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			// 长按删除单条聊天记录
			// longpress(item, index){
			// 	this.Index = index
			// },
			handleDel(id,index){
				chatDelete({
					msg_id: id
				}).then(res => {
					this.Index = -1
					this.messageList.splice(index, 1)
				}).catch(err => {
				})
			},
			//切换语音或者键盘方式
			switchChatType(type) {
				this.chatType = type;
				this.showFunBtn = false;
			},
			//用户触摸屏幕的时候隐藏键盘
			touchstart() {
				uni.hideKeyboard();
			},
			//准备开始录音
			startVoice(e) {
				if (!this.Audio.paused) {
					//如果音频正在播放 先暂停。
					this.stopAudio(this.AudioExam)
				}
				this.recording = true;
				this.isStopVoice = false;
				this.canSend = true;
				this.voiceIconText = "正在录音..."
				this.PointY = e.touches[0].clientY;
				this.Recorder.start({
					format: 'wav'
				});
			},
			//录音已经开始
			beginVoice() {
				if (this.isStopVoice) {
					this.Recorder.stop();
					return;
				}
				this.voiceTitle = '松开 结束'
				this.voiceInterval = setInterval(() => {
					this.voiceTime++;
				}, 1000)
			},
			//move 正在录音中
			moveVoice(e) {
				const PointY = e.touches[0].clientY
				const slideY = this.PointY - PointY;
				if (slideY > uni.upx2px(120)) {
					this.canSend = false;
					this.voiceIconText = '松开手指 取消发送 '
				} else if (slideY > uni.upx2px(60)) {
					this.canSend = true;
					this.voiceIconText = '手指上滑 取消发送 '
				} else {
					this.voiceIconText = '正在录音... '
				}
			},
			//结束录音
			endVoice() {
				this.isStopVoice = true; //加锁 确保已经结束录音并不会录制
				this.Recorder.stop();
				this.voiceTitle = '按住 说话'
			},
			//录音被打断
			cancelVoice(e) {
				this.voiceTime = 0;
				this.voiceTitle = '按住 说话';
				this.canSend = false;
				this.Recorder.stop();
			},
			//处理录音文件
			handleRecorder({
				tempFilePath,
				duration
			}) {
				let contentDuration;

				// #ifdef APP-PLUS
				contentDuration = this.voiceTime + 1;
				this.voiceTime = 0;
				if (contentDuration <= 0) {
					this.voiceIconText = "说话时间过短";
					setTimeout(() => {
						this.recording = false;
					}, 200)
					return;
				};
				// #endif

				this.recording = false;
				const params = {
					contentType: 2,
					content: tempFilePath,
					contentDuration: Math.ceil(contentDuration)
				};
				this.canSend && this.sendMsg(params);
			},
			//控制播放还是暂停音频文件
			handleAudio(item) {
				this.AudioExam = item;
				this.Audio.paused ? this.playAudio(item) : this.stopAudio(item);
			},
			//播放音频
			playAudio(item) {
				this.Audio.src = item.content;
				this.Audio.hasBeenSentId = item.hasBeenSentId;
				this.Audio.play();
				item.anmitionPlay = true;
			},
			//停止音频
			stopAudio(item) {
				item.anmitionPlay = false;
				this.Audio.src = '';
				this.Audio.stop();
			},
			//关闭动画
			closeAnmition() {
				const hasBeenSentId = this.Audio.hasBeenSentId;
				const item = this.messageList.find(it => it.hasBeenSentId == hasBeenSentId);
				item.anmitionPlay = false;
			}
		}
	};
</script>

<style lang="scss">
	page {
		background-color: #f3f3f3 !important;
	}

	@import './style/index.scss'
</style>