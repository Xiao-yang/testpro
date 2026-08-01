<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-popup :show="showTip" mode="bottom" @close="handleClose">
			<view class="pop">
				<view class="close" @click="handleClose">
					取消
				</view>
				<view class="title">
					所需材料
				</view>
				<view class="content">
					<view class="content_title">
						必要材料
					</view>
					<view class="content_item" v-for="(item, index) in tipData1[type]" :key="item.title">
						<view class="content_item_title">
							{{item.title}}
						</view>
						<view class="content_item_text">
							{{item.text}}
						</view>
					</view>
					<view class="content_title">
						条件必要材料
					</view>
					<view class="content_item" v-for="(item, index) in tipData2[type]" :key="item.title">
						<view class="content_item_title">
							{{item.title}}
						</view>
						<view class="content_item_text">
							{{item.text}}
						</view>
					</view>
				</view>
			</view>
		</bc-popup>
	</view>
</template>

<script>
	export default {
		props:{
			showTip:{
				type: Boolean,
				default: false
			},
			type: {
				type: Number,
				default: 0
			}
		},
		data() {
			return {
				tipData1: [
					[
						{title: '1.身份证', text: '经营者个人身份证，企业商户如为法人复印件需加盖公章'},
						{title: '2.法人对私结算卡', text: '银行卡、个人存折、电子回单'},
						{title: '3.经营内景照', text: '经营内容与所选行业一致，需体现出商户经营的业务'},
						{title: '4.商户门头照', text: '经营者本人与门头合照的照片，门头与人需完整'},
						{title: '5.手持身份证照', text: '与身份证照为同一人，证件号需清晰可见'},
					],
					[
						{title: '1.营业证件', text: '营业证件或副本照片或者电子营业执照截图'},
						{title: '2.身份证', text: '经营者个人身份证，企业商户如为法人复印件需加盖公章'},
						{title: '3.对公结算卡', text: '对公存折/银行卡、开户材料、电子回单、印鉴卡'},
						{title: '4.经营内景照', text: '经营内容与所选行业一致，需体现出商户经营的业务'},
						{title: '5.商户门头照', text: '经营者本人与门头合照的照片，门头与人需完整'},
						{title: '6.营业证件', text: '营业证件或副本照片或者电子营业执照截图'},
					]
				],
				tipData2:[
					[
						{title: '1.签字授权书', text: '法人签约手机号码非本人证件办理时需要。可以通过法人本人人脸认证生成电子授权书'},
						{title: '2.经营场所证明', text: '租赁合同、产证、摊位照片等经营场所证明材料。若经营者手持身份证与门头合照，可免'}
					],
					[
						{title: '1.税务登记证', text: '当营业执照为非三证合一时需要'},
						{title: '2.签字授权书', text: '法人签约手机号码非本人证件办理时需要。可以通过法人本人人脸认证生成电子授权书'}
					]
				]
			}
		},
		methods: {
			handleClose(){
				this.$emit('close')
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box{
		.pop{
			position: relative;
			padding: 20rpx;
			
		    .title{
				margin-bottom: 20rpx;
				text-align: center;
				font-size: 26rpx;
			}	
			.content{
				max-height: 70vh;
				overflow-y: scroll;
				.content_title{
					margin-bottom: 10rpx;
					font-size: 27rpx;
					font-weight: bold;
				}
				.content_item{
					.content_item_title{
						font-size: 25rpx;
						color: #353535;
					}
					.content_item_text{
						margin-bottom: 10rpx;
						font-size: 24rpx;
						color: #747474;
					}
				}
			}
			.close{
				position: absolute;
				right: 20rpx;
				top: 20rpx;
				font-size: 24rpx;
				color: #d8d8d8;
			}
		}
	}
</style>
