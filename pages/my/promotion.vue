<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" :style="{'background': level === 2 ? 'linear-gradient(180deg, #fdb106 20%, #fff 80%)' : 'linear-gradient(180deg, #2b92ef 20%, #cde5fc 80%)'}">
		<bc-title title="招募植保经理" :showBack="true"></bc-title>
		<view>
			<view class="new_content">
				<view class="new_content_top">
					<view class="max_title">
						<p>招募</p>
						<p style="line-height: 60rpx;margin-bottom: 20rpx;">植保经理</p>
					</view>
					<view class="min_title">
						兼职·助农·顺便赚钱
					</view>
					<view class="table">
						<view class="table_li" v-for="(item, index) in explainData" :key="index">
							<view class="table_icon" :style="{'background': level === 2 ? '#fdb106' : '#2b92ef'}"></view>
							<view class="table_text">{{item}}</view>
						</view>
						<view class="table_li">
							<view class="table_icon" :style="{'background': level === 2 ? '#fdb106' : '#2b92ef'}"></view>
							<view class="table_text">{{level === 2 ? '招募农工技师，会员费99元' : '招募植保经理，收1680元，送价值2280元宝乡通数字智能终端一台或送平台购物代金券800元，转介绍红包800元'}}</view>
						</view>
					</view>
					<view class="" v-if="reviewStatus == 1 || reviewStatus == 2">
						<view class="min_title" v-if="reviewStatus == 1">
							<p style="color: #ff4d4f;">已提交申请</p>
							<p style="color: #ff4d4f;">(待审核)</p>
						</view>
						<view class="min_title" v-else>
							<p>您已是植保经理</p>
							<p>扫描二维码进入小程序</p>
							<view class="from">
								<view class="qr">
									<canvas canvas-id="qrcode" style="width: 300rpx; height: 300rpx;"></canvas>
								</view>
							</view>
						</view>
					</view>
					<view class="" v-else>
						<p style="color: #ff4d4f;" v-if="reviewNote">审核不通过：{{reviewNote}}</p>
						<view class="min_title">
							输入您的手机号，平台主动联系您
						</view>
						<view class="from">
							<view class="cell">
								<view class="bc-musts">手机号：</view>
								<view class="text">
									<input maxlength="11" type="number" placeholder="请填写手机号" v-model="fromData.phone" />
								</view>
							</view>
							<view class="cell">
								<view class="bc-musts">昵&emsp;称：</view>
								<view class="text">
									<input maxlength="10" type="text" placeholder="昵称" v-model="fromData.name" />
								</view>
							</view>
							<view class="btn" @click="handleCommit">
						        确定·对接平台
							</view>
						</view>
						<view class="bc-row-start bc-align-center bc-m-t-20 bc-m-l-8" style="flex-wrap: wrap;">
							<u-checkbox-group v-model="checkboxValue" placement="column">
								<u-checkbox  size='16' labelSize='13' activeColor='#ff4d4f' shape="circle" label="我已阅读平台协议及下方活动规则并同意" name="check">
								</u-checkbox>
							</u-checkbox-group>
							<text style="color: #ff4d4f;font-size: 13px;" @click="toAgreement(1)">《宝乡通智能助手用户协议》、</text>
							<text style="color: #ff4d4f;font-size: 13px;" @click="toAgreement(2)">《宝秤®宝乡通®用户协议》、</text>
							<text style="color: #ff4d4f;font-size: 13px;" @click="toAgreement(3)">《隐私政策》、</text>
							<text style="color: #ff4d4f;font-size: 13px;" @click="toAgreement(4)">《平台规则》</text>
						</view>
					</view>
				</view>
				<view class="new_content_bottom">
					<view class="tip" @click="handleClick" :style="{'border-bottom': level === 2 ? '1rpx solid #fdb106' : '1rpx solid #2b92ef'}">
						<view class="tip_icon" :style="{'backgroundColor': level === 2 ? '#fdb106' : '#2b92ef'}"></view>
						<view class="tip_text" :style="{'color': level === 2 ? '#fdb106' : '#2b92ef'}">活动规则</view>
						<view class="">点击查看</view>
						<u-icon name="arrow-right" size="28rpx" color="#666"></u-icon>
					</view>
					<view class="">
						<view class="max_title" :style="{'backgroundColor': level === 2 ? '#fdb106' : '#2b92ef'}">
							平台产品介绍
						</view>
						<view class="card1">
							<view class="card1_item" v-for="(item, index) in introduceData" :key="index">
								<view class="card1_img">
									<image :src="item.url" mode=""></image>
								</view>
								<view class="card1_text">
									{{item.text}}
								</view>
							</view>
						</view>
						<view class="other_title">
							<view class="" :style="{'color': level === 2 ? '#fdb106' : '#2b92ef'}">
								欢迎厂家业务员自带产品入驻
							</view>
							<view class="">
								（ 正规厂家生产 ）
							</view>
						</view>
						<view class="max_title" :style="{'backgroundColor': level === 2 ? '#fdb106' : '#2b92ef'}">
							合作四大好处
						</view>
						<view class="card2">
							<view class="card2_item" v-for="(item, index) in benefitData" :key="index">
								<image :src="item.url" mode=""></image>
								<p>{{item.text1}}</p>
								<p>{{item.text2}}</p>
							</view>
						</view>
						<view class="min_title">
							<view class="min_title_icon" :style="{'backgroundColor': level === 2 ? '#fdb106' : '#2b92ef'}"></view>
							<view class="min_title_text" :style="{'color': level === 2 ? '#fdb106' : '#2b92ef'}">
								<p>宝秤农资® 宝乡通®</p>
								<p>农资行业数字化领先品牌</p>
							</view>
						</view>
						<view class="min_title">
							<view class="min_title_icon" :style="{'backgroundColor': level === 2 ? '#fdb106' : '#2b92ef'}"></view>
							<view class="min_title_text" :style="{'color': level === 2 ? '#fdb106' : '#2b92ef'}">
								<p>十万亿农资蓝海，竞争度低，低成本创业</p>
							</view>
						</view>
						<view class="footer">
							<view class="footer_icon">
								<view></view>
								<view></view>
								<view></view>
							</view>
							<view>广州市广农数链信息科技有限公司</view>
							<view>备案证号: 2209-440112-04-05-974696</view>
							<view>经营许可证编号: 粤B2-20182568</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	    <bc-popup mode="bottom" :show="showTip" :round="20" @close="showTip = false">
			<view class="tips">
				<view class="top">
					<image src="/static/icon-close.png" mode="" @click.stop="showTip = false"></image>
				</view>
				<view class="tip_title">
					活动规则
				</view>
				<view class="tip_content">
					<view class="item" v-for="(item, index) in tipList" :key="index">
						<view class="tip">
							{{item.tip}}
						</view>
						<view class="title">
							{{item.title}}
						</view>
						<view class="text" v-for="(it, i) in item.text"  :key="i">
							{{it}}
						</view>
					</view>
				</view>
			</view>
		</bc-popup>
	</view>
</template>

<script>
	import uQRCode from '@/assets/js/uqrcode.js'
	import { cropProtectionManagerApply, cropProtectionManagerDetail } from '@/api/user.js'
	export default {
		data() {
			return {
				level: 1,
				showTip: false,
				reviewStatus: 0, // 0未申请1审核中2审核通过3审核不通过
				reviewNote: '',
				fromData: {
					phone: "",
					name: ""
				},
				checkboxValue: [],
				introduceData: [
					{url: 'https://static.suzi.com.cn/files/6aae4f7237384cca86a71a3b081d1c29.png', text: '农药产品进口，国产'},
					{url: 'https://static.suzi.com.cn/files/f33de83c710f4bc4ba164750e20fa372.png', text: '肥料产品精品肥，大肥'},
					{url: 'https://static.suzi.com.cn/files/c614066198b14801867cd9c7947b1f41.png', text: '农产品加工用盐'},
					{url: 'https://static.suzi.com.cn/files/a6163c799e934835804009f4b4e70ff2.png', text: '农副产品加工提质'},
				],
				benefitData: [
					{url: 'https://static.suzi.com.cn/files/a177ec3b6b8f4d9c901c80ef795c7749.png', text1: '共享传播', text2: '直达终端'},
					{url: 'https://static.suzi.com.cn/files/934b66a85cae49d29446f788b7eea76d.png', text1: '整合资源', text2: '数字营销'},
					{url: 'https://static.suzi.com.cn/files/6199e78036bf4f869f62df11475c129a.png', text1: '前置仓库', text2: '及时配送'},
					{url: 'https://static.suzi.com.cn/files/c41e2d5ef01e4c00951e4f4a944210d1.png', text1: '广东市场', text2: '饮头啖汤'}
				],
				explainData: ['0投资 0费用 0经验', '微信发送助农产品，推荐成功，即分佣', '平台质保，平台配送，平台售后', '欢迎推荐产品入驻平台，免入驻费。（要求：正规生产商，品牌商，各类农业生产资料）'],
				tipList: [
					{
						tip: '0投资，0风险，兼职，助农服务，顺便赚钱',
						title: '植保经理：',
						text: [
							'1，注册一家个体户或公司',
							'2，终身会员注册费80元，送宝乡通数字智能终端一台，价值1600元（押金可退、可兑换购物券）',
							'3，平台提供国内外全品类农药、肥料，农药定点生产厂家免费入驻',
							'4，植保经理负责分享平台产品给种植农户、基地，并指导用药，视不同产品可享每单1%～15%提成，平台在广东设有政府定点监管仓库，负责配送和售后保障',
							'5，转发转介绍成功，平台有奖',
							'6，当前活动区域限广东省'
						]
					}
				]
			}
		},
		onLoad(){
			// 判断用户是否已经成为植保经理
			this.getUsrInfo()
			this.fromData.phone = uni.getStorageSync('userInfo').mobile
		},
		methods: {
			handleClick(){
				this.showTip = true
			},
			toAgreement(code){
				uni.navigateTo({
					url: '/pages/login/userAgreement?code=' + code
				})
			},
			handleCommit(){
				if (this.fromData.phone.trim() == '') {
 					uni.$u.toast('请输入手机号');
 					return
 				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.fromData.phone)) {
					uni.$u.toast('请输入正确的手机号');
					return
				}
				if (this.fromData.name.trim() == '') {
					uni.$u.toast('请输入名称');
					return
				}
				if(!this.checkboxValue.length){
					uni.$u.toast('请同意宝秤®宝乡通®用户协议');
					return
				}
				uni.showLoading({
					title: "请等待",
					mask: true
				})
				cropProtectionManagerApply(this.fromData).then(res => {
					uni.hideLoading()
					uni.$u.toast('申请成功');
					
					this.getUsrInfo()
				}).catch(err => {
					uni.hideLoading()
					uni.$u.toast(err.msg);
				})
			},
			async handleShowQr(){
				let phone = uni.getStorageSync('userInfo').user_mobile
				let qrUrl = `https://erp.tevv.com.cn/sp/?phone=${phone}&type=isBxt`
				await uQRCode.make({
					canvasId: 'qrcode',
					componentInstance: this,
					text: qrUrl,
					size: uni.upx2px(300),
					margin: 20,
					backgroundColor: '#ffffff', //背景颜色
					foregroundColor: '#000000',
					fileType: 'jpg',
					correctLevel: uQRCode.defaults.correctLevel,
				}).then(res => {
					console.log('二维码生成成功');
				})
			},
			getUsrInfo(){
				cropProtectionManagerDetail({
					id: '',
					user_id: uni.getStorageSync('userInfo').user_id
				}).then(res=>{
					if(res.name){
						this.reviewStatus = res.review_status
						this.reviewNote = res.review_note
						this.handleShowQr()
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
		}
	}
</script>

<style>
	page{
		
	}
</style>
<style lang="less" scoped>
	.box {
		position: relative;
		width: 100vw;
		height: 100vh;
		overflow-y: scroll;
		display: flex;
		justify-content: center;
		
		.new_content{
			padding-top: 150rpx;
			width: 100%;
			font-size: 26rpx;
			text-align: center;
			.new_content_top{
				padding: 0rpx 60rpx;
				.max_title{
					font-size: 60rpx;
					font-weight: bold;
					color: #fff;
				}
				.min_title{
					font-size: 26rpx;
					font-weight: bold;
					color: #fff;
				}
				.table{
					margin: 15rpx 0rpx 50rpx;
					padding: 20rpx;
					width: 100%;
					background-color: #fff;
					border-radius: 15rpx;
					.table_li{
						margin-bottom: 10rpx;
						display: flex;
						align-items: center;
						.table_icon{
							margin-right: 15rpx;
							width: 20rpx;
							height: 20rpx;
							background-color: #2b92ef;
							border-radius: 50%;
						}
						.table_text{
							font-size: 24rpx;
							text-align: left;
							color: #333;
							flex: 1;
						}
					}
				}
				.from{
					margin-top: 20rpx;
					padding: 40rpx 20rpx 20rpx;
					background-color: #fff;
					border-radius: 15rpx;
					.cell{
						margin-bottom: 20rpx;
						display: flex;
						font-size: 25rpx;
						.title{
							color: #333;
							font-size: 25rpx;
						}
						.text{
							display: flex;
							align-items: center;
							flex: 1;
							color: #666;
							input{
								padding: 2rpx 0rpx 10rpx;
								width: 100%;
								font-size: 25rpx;
								border-bottom: 1rpx solid #e8e8e8;
							}
						}
						.icon{
							position: relative;
							.upload{
								opacity: 0;
								position: absolute;
								left: 100%;
								top: 50%;
								transform: translate(-50%,-50%)
							}
						}
					}
					.btn{
						margin-top: 50rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						width: 100%;
						height: 70rpx;
						font-size: 24rpx;
						color: #fff;
						background-color: #ff4d4f;
						border-radius: 5rpx;
					}
				}
				.qr{
					display: flex;
					justify-content: center;
					width: 100%;
				}
			}
			.new_content_bottom{
				margin-top: 80rpx;
				padding: 60rpx 60rpx 20rpx;
				background-color: #fff;
				border-radius: 60rpx 60rpx 0rpx 0rpx;
				border-top: 1rpx solid #9ecdf7;
				.tip{
					margin-bottom: 20rpx;
					display: flex;
					align-items: center;
					width: 100%;
					border-bottom: 1rpx solid #2b92ef;
					.tip_icon{
						margin-right: 15rpx;
						width: 10rpx;
						height: 38rpx;
						background-color: #2b92ef;
					}
					.tip_text{
						text-align: left;
						color: #2b92ef;
						font-weight: bold;
						font-size: 30rpx;
						flex: 1;
					}
					view:nth-child(3){
						font-size: 22rpx;
						color: #666;
					}
				}
				.max_title{
					display: inline-block;
					margin-top: 40rpx;
					padding: 10rpx 40rpx;
					background-color: #2b92ef;
					color: #fff;
				}
				.min_title{
					margin-bottom: 20rpx;
					display: flex;
					align-items: center;
					.min_title_icon{
						margin-right: 15rpx;
						width: 20rpx;
						height: 20rpx;
						background-color: #2b92ef;
						border-radius: 50%;
					}
					.min_title_text{
						flex: 1;
						font-size: 30rpx;
						font-weight: bold;
						color: #2b92ef;
						text-align: left;
					}
				}
				.other_title{
					margin: 30rpx 0rpx;
					view:nth-child(1){
						font-size: 30rpx;
						font-weight: bold;
						color: #2b92ef;
					}
					view:nth-child(2){
						font-size: 24rpx;
						color: #666;
					}
				}
				.card1{
					margin: 20rpx 0rpx;
					display: flex;
					justify-content: space-between;
					flex-wrap: wrap;
					.card1_item{
						margin-bottom: 20rpx;
						width: 48%;
						.card1_img{
							image{
								width: 100%;
								height: 220rpx;
							}
						}
						.card1_text{
							font-size: 24rpx;
							color: #666;
						}
					}
				}
				.card2{
					margin: 20rpx 0rpx;
					display: flex;
					justify-content: space-between;
					flex-wrap: wrap;
					.card2_item{
						padding: 30rpx 10rpx;
						margin-bottom: 20rpx;
						width: 48%;
						border: 6rpx solid #0f3a97;
						image{
							width: 80rpx;
							height: 80rpx;
						}
						p{
							font-size: 25rpx;
							font-weight: 500;
							color: #333;
						}
					}
				}
				.footer{
					font-size: 24rpx;
					color: #666;
					.footer_icon{
						margin: 80rpx 30rpx 20rpx;
						display: flex;
						align-items: center;
						justify-content: space-between;
						view:nth-child(1){
							width: 40%;
							height: 1rpx;
							background-color: #666;
						}
						view:nth-child(2){
							width: 12rpx;
							height: 12rpx;
							background-color: #666;
							border-radius: 50%;
						}
						view:nth-child(3){
							width: 40%;
							height: 1rpx;
							background-color: #666;
						}
					}
				}
			}
		}
	    .tips{
			padding: 20rpx;
			.top{
				display: flex;
				justify-content: flex-end;
				width: 100%;
				image{
					width: 50rpx;
					height: 50rpx;
				}
			}
			.tip_title{
				width: 100%;
				text-align: center;
				font-size: 35rpx;
				font-weight: bold;
			}
			.tip_content{
				max-height: 70vh;
				overflow-y: scroll;
				.item{
					margin-top: 20rpx;
					.tip{
						margin-bottom: 10rpx;
						font-size: 28rpx;
						font-weight: 500;
						color: #333;
					}
					.title{
						font-size: 28rpx;
						color: #333;
						text-decoration: underline;
					}
					.text{
						padding: 10rpx 20rpx 0rpx;
						font-size: 24rpx;
						color: #666;
					}
				}
			}
		}
	}
</style>