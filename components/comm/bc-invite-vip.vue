<template>
	<view>
		<u-popup v-model="InvitateShow" mode="center" border-radius="14" :mask-close-able="false">
			<view class="InvitationCode bc-p-t-40 bc-p-b-40">
				<view class="price bc-f-w-8 bc-fz-34">
					<view class="text1">
						推广期注册送终身会员
					</view>
					<!-- <view class="text2">
						( 邀请码6666 )
					</view> -->
				</view>
				<view class="input  bc-row-center bc-align-center">
					<u-message-input @change="changeValue" :focus="true" :width="70" :bold="false"></u-message-input>
				</view>
				<view class="btn bc-f-w-8 bc-fz-32">
					<view class="" @click="handleClose">
						再看看
					</view>
					<view class="" @click="handleOpen">
						现在注册
					</view> 
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		memberProductList,
		memberCreateOrder
	} from '@/api/vip.js'
	import {
		mapGetters
	} from 'vuex'
	export default {
		props:{
			InvitateShow:{
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				value: '',
				code: 'MST16523524657577972878'
			}
		},
		computed: {
			...mapGetters('user', {
				userInfo: 'info'
			})
		},
		mounted() {
			if(uni.getStorageSync('auth_token')){
				this.getMemberProductList()
			}
		},
		methods: {
			changeValue(val){
				this.value = val
			},
			handleOpen(){
				if(this.value.length < 4){
					this.$toast('请输入完整的邀请码')
				}else if(this.value !== '6666'){
					this.$toast('请输入正确的邀请码')
				}else{
					this.$emit('open', {member_code: this.code, code: this.value})
				}
			},
			handleClose(){
				this.$emit('close', false)
			},
			getMemberProductList(){
				memberProductList({
					role_code: this.userInfo.current_role,
					search_type: '1'
				}).then(res => {
					this.code = res[0].code || 'MST16523524657577972878'
				}).catch(err => {
					this.$toast('获取会员套餐失败')
				})
			}
		}
	}
</script>

<style lang="scss">
	.InvitationCode{
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 680rpx;
		
		.btn{
			display: flex;
			justify-content: space-evenly;
			width: 100%;
			height: 80rpx;
			
			view{
				width: 260rpx;
				height: 100%;
				background: #e5c490;
				border-radius: 8rpx;
				line-height: 80rpx;
				text-align: center;
			}
			view:nth-child(1){
				background-color: white;
				border: 1rpx solid #e5c490;
				font-weight: 400;
			}
		}
		.input{
			margin: 60rpx 0rpx;
			width: 80%;
			height: 60rpx;
		}
		.price{
			width: 80%;
			text-align: center;
			.text1{
				color: #e5c490;
				font-size: 40rpx;
			}
			.text2{
				font-size: 26rpx;
			}
		}
	}

</style>
