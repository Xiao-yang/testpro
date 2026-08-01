<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="银行卡换绑" :showBack="true"></bc-title>
		<view class="content">
			<view class="title bc-musts">
				银行卡号
			</view>
			<view class="input">
				<input type="number" placeholder="请填写银行卡号" border="bottom" v-model="params.BankCardNo"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				开户人名称
			</view>
			<view class="input">
				<input placeholder="请填写开户人名称" border="bottom" v-model="params.BankCertName"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				账户类型
			</view>
			<view class="input">
				<u-radio-group placement="column" v-model="params.AccountType" activeColor="#00c250" @change="handleChange">
					<u-radio style="margin-bottom: 40rpx;" shape="circle" label="对私 " name="01"></u-radio>
					<u-radio style="margin-bottom: 40rpx;" shape="circle" label="对公" name="02"></u-radio>
				</u-radio-group>
			</view>
			<view class="title bc-musts">
				开户支行
			</view>
			<view class="input" @click="handleSelect">
				<input disabled placeholder="请选择开户支行" border="bottom" v-model="params.BranchName"
					style="background-color: #fff;pointer-events: none;" />
			</view>
			<view class="title bc-musts" v-if="params.MerchantType === '03'">
				联行号
			</view>
			<view class="input" v-if="params.MerchantType === '03'" @click="handleSelect">
				<input disabled placeholder="请填写联行号" border="bottom" v-model="params.ContactLine"
					style="background-color: #fff;pointer-events: none;" />
			</view>
			<view class="title bc-musts">
				开户支行所在城市
			</view>
			<view class="input" @click="showArea = true">
				<input disabled placeholder="请选择开户支行所在城市" border="bottom" v-model="bankArea"
					style="background-color: #fff;pointer-events: none;" />
			</view>
			<view class="title bc-musts" v-if="params.AccountType == '01'">
				持卡人证件类型
			</view>
			<view class="input" v-if="params.AccountType == '01'">
				<u-radio-group placement="column" v-model="params.CertType" activeColor="#00c250">
					<u-radio style="margin-bottom: 40rpx;" shape="circle" label="身份证 " name="01"></u-radio>
				</u-radio-group>
			</view>
			<view class="title bc-musts" v-if="params.AccountType == '01'">
				持卡人证件号码
			</view>
			<view class="input" v-if="params.AccountType == '01'">
				<input placeholder="请填写证件号码" border="bottom" v-model="params.CertNo"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts" v-if="params.AccountType == '01'">
				持卡人地址
			</view>
			<view class="input" v-if="params.AccountType == '01'">
				<input placeholder="请填写持卡人地址" border="bottom" v-model="params.CardHolderAddress"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				结算账户类型
			</view>
			<view class="upload">
				<view class="">
					<u-radio-group placement="column" v-model="params.SettlementAccountType" activeColor="#00c250">
						<u-radio style="margin-bottom: 40rpx;" shape="circle" label="银行卡 " name="01"></u-radio>
					</u-radio-group>
				</view>
			</view>
			<view class="title bc-musts">
				联系人姓名
			</view>
			<view class="input">
				<input type="text" placeholder="请填写联系人姓名" border="bottom" v-model="params.ContactName"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				联系人手机号
			</view>
			<view class="input">
				<input placeholder="请填写联系人手机号" border="bottom" v-model="params.ContactMobile"
					style="background-color: #fff;" />
			</view>
		</view>
		<view class="btn">
			<view class="" style="color: #2e97de;border: 1rpx solid #2e97de;background-color: #f8f8f8;"
				@click="handleReturn">
				返回
			</view>
			<view class="" style="color: #fff;background-color: #2e97de;" @click="handleNext">
				修改
			</view>
		</view>
		<bc-area :level="2" v-model="showArea" @confirm="handleArea"></bc-area>
	</view>
</template>

<script>
	import {
		wsMerchantInfoView,
		wsMerchantAccountUpdateView
	} from '@/api/pay.js'
	export default {
		data() {
			return {
			    params: {
                    company_id: "",
                    ContactMobile: "",
                    ContactName: "",
                    BankCardNo: "",
                    BankCertName: "",
                    AccountType: "01", // 1对私， 2对公
                    ContactLine: "",
                    BranchName: "",
                    BranchProvince: "",
                    BranchCity: "",
                    CertType: "01",
                    CertNo: "",
                    CardHolderAddress: "",
                    SettlementAccountType: "01",
                    MerchantType: ""
                },
				showArea: false,
				bankArea: ''
			}
		},
		onLoad() {
			this.params.company_id = uni.getStorageSync('userInfo').user_company_id,
			this.getDetail()
		},
		methods: {
			sendBankBranch(item){
				this.params.BranchName = item.bank_name
                this.params.ContactLine = item.bank_code
			},
			handleChange(){
				if(this.params.AccountType == '01'){
					this.params.CertType = '01'
				}else{
					this.params.CertType = ''
				}
			},
			handleSelect() {
				uni.navigateTo({
					url: "/pages/service/tlPay/bankBranch"
				})
			},
			handleArea(val){
				this.bankArea = val[0].name + val[1].name
				this.params.BranchProvince = val[0].name
				this.params.BranchCity = val[1].name
				this.showArea = false
			},
			handleReturn() {
				uni.navigateBack()
			},
			handleNext() {
				if (this.params.BankCardNo == '') {
					uni.$u.toast('请填写银行卡号');
					return
				}
				if (this.params.BankCertName == '') {
					uni.$u.toast('请填写开户人姓名');
					return
				}
				if (this.params.BranchName == '') {
					uni.$u.toast('请选择开户支行');
					return
				}
				if (this.params.BranchProvince == '') {
					uni.$u.toast('请选择开户支行所在城市');
					return
				}
				if(this.params.AccountType == '01'){
					if (this.params.CertNo == '') {
						uni.$u.toast('请填写证件号码');
						return
					}
					if (!/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(this.params.CertNo)) {
						uni.$u.toast('请输入正确的证件号码');
						return
					}
					if (this.params.CardHolderAddress == '') {
						uni.$u.toast('请填写持卡人地址');
						return
					}
				}
				if (this.params.ContactName == '') {
					uni.$u.toast('请填写联系人姓名');
					return
				}
				if (this.params.ContactMobile == '') {
					uni.$u.toast('请填写联系人手机号');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.params.ContactMobile)) {
					uni.$u.toast('请输入正确的联系人手机号');
					return
				}
				
				uni.showModal({
					title: '提示',
					content: '检查所填资料是否无误',
					confirmText: '确认无误',
					cancelText: '再看看',
					success: (res) => {
						if (res.confirm) {
							this.handleCommit()
						}
					}
				});
			},
			handleCommit(){
				wsMerchantAccountUpdateView(this.params).then(res => {
					uni.$u.toast('资料提交成功');
					setTimeout(() =>{
						uni.navigateBack()
					},300)
				}).catch(err =>{
					uni.$u.toast(err.data);
				})
			},
			getDetail(){
				wsMerchantInfoView({
					company_id: uni.getStorageSync('userInfo').user_company_id,
				}).then(res => {
					this.params.MerchantType = res.MerchantType
					if(this.params.MerchantType === '03'){
						this.params.AccountType = '02'
						this.params.CertType = ''
					}else{
						this.params.AccountType = '01'
						this.params.CertType = '01'
					}
					this.params.ContactName = res.ContactName
					this.params.ContactMobile = res.ContactMobile
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style>
	page{
		background-color: #f8f8f8;
	}
</style>
<style lang="less" scoped>
	.box {
		.content{
			padding: 20rpx;
			padding-bottom: 100rpx;
			
			.title {
				padding: 10rpx 0rpx;
				font-size: 26rpx;
				box-sizing: border-box;
			}
			
			.type {
				padding: 30rpx 0rpx;
				box-sizing: border-box;
			}
			
			.upload {
				padding: 20rpx 0rpx;
				display: flex;
				box-sizing: border-box;
			
				.text {
					font-size: 24rpx;
					color: #b7b7b7;
				}
			}
			
			.input {
				padding: 10rpx 0rpx 40rpx 0rpx;
				box-sizing: border-box;
			
				.tip {
					padding: 10rpx 0rpx 0rpx 20rpx;
					font-size: 23rpx;
					color: red;
					box-sizing: border-box;
				}
				input{
					height: 75rpx;
					padding: 0rpx 20rpx;
					box-sizing: border-box;
					font-size: 24rpx;
					border-bottom: 1rpx solid #b7b7b7;
				}
			}
		}
		
		.btn {
			display: flex;
			justify-content: space-between;
			align-items: center;
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			z-index: 99;
		
			view {
				width: 50%;
				height: 80rpx;
				font-size: 25rpx;
				text-align: center;
				line-height: 80rpx;
			}
		}
	}
</style>