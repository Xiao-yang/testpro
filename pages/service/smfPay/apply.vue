<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<scroll-view>
		<bc-title title="收款认证" :showBack="true"></bc-title>
		<view class="box">
			<view class="steps">
				<u-steps :current="isShow">
					<u-steps-item title="认证信息"></u-steps-item>
					<u-steps-item title="营业执照" v-show="infoData.saccPayeeType !== 'PERSON'"></u-steps-item>
					<u-steps-item title="银行卡"></u-steps-item>
				</u-steps>
			</view>
			<view class="content" v-show="isShow === 0">
				<view class="title bc-musts bc-musts">
					选择认证类型
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.saccPayeeType" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="小微" name="PERSON"></u-radio>
						<u-radio style="margin-right: 40rpx;" shape="circle" label="个体户" name="SELF_EMPLOYED"></u-radio>
						<u-radio shape="circle" label="企业" name="COMPANY"></u-radio>
					</u-radio-group>
				</view>
				<view class="title bc-musts">
					{{infoData.saccPayeeType == 'PERSON' ? '' : '法人'}}手机号
				</view>
				<view class="input">
					<input placeholder="请输入手机号" border="bottom" v-model="infoData.legalPhone"
						style="background-color: #fff;" maxlength="11" />
				</view>
				<view class="title bc-musts">
					证件类型
				</view>
				<view class="input">
					<input disabled placeholder="中国大陆居民-身份证" border="bottom"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					{{infoData.saccPayeeType == 'PERSON' ? '' : '法人'}}身份证证件照片(正面)
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList1" @afterRead="afterRead1" @delete="deletePic1" name="3"
							multiple :maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					{{infoData.saccPayeeType == 'PERSON' ? '' : '法人'}}身份证证件照片(背面)
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList2" @afterRead="afterRead2" @delete="deletePic2" name="3"
							multiple :maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					{{infoData.saccPayeeType == 'PERSON' ? '' : '法人'}}姓名
				</view>
				<view class="input">
					<input placeholder="请输入身份证姓名" border="bottom" v-model="infoData.legalCertName"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					{{infoData.saccPayeeType == 'PERSON' ? '' : '法人'}}身份证件号码
				</view>
				<view class="input">
					<input placeholder="请输入身份证证件号码" border="bottom" v-model="infoData.legalCertNumber"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					{{infoData.saccPayeeType == 'PERSON' ? '' : '法人'}}证件地址省市区
				</view>
				<view class="input" @click="handleShow(2)">
					<input disabled placeholder="请选择证件地址省市区" border="bottom" v-model="city2"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					{{infoData.saccPayeeType == 'PERSON' ? '' : '法人'}}证件详细地址
				</view>
				<view class="input">
					<input placeholder="请输入证件详细地址" border="bottom" v-model="infoData.certAddress"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					{{infoData.saccPayeeType == 'PERSON' ? '' : '法人'}}证件生效日期
				</view>
				<view class="input" @click="handleClick(1)">
					<input disabled placeholder="请选择证件生效日期" border="bottom"
						v-model="infoData.legalCertStartDate" style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					{{infoData.saccPayeeType == 'PERSON' ? '' : '法人'}}证件失效日期
				</view>
				<view class="input">
					<u-radio-group v-model="radiovalue1" activeColor="#00c250" @change="handleRadio(1)">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="定期" name="定期"></u-radio>
						<u-radio shape="circle" label="长期" name="长期"></u-radio>
					</u-radio-group>
				</view>
				<view class="input" @click="handleClick(2)" v-show="radiovalue1 === '定期'">
					<input disabled placeholder="请选择证件失效日期" border="bottom" v-model="infoData.legalCertEndDate"
						style="background-color: #fff; pointer-events: none;" />
				</view>
			</view>
			<view class="content" v-show="isShow === 1 && infoData.saccPayeeType !== 'PERSON'">
				<view class="title bc-musts">
					营业执照
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList4" @afterRead="afterRead4" @delete="deletePic4" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
					<view class="text">
						必须上传营业执照，自动识别录入注册名称，统一信用代码，需年检章齐全，当年注册除外
					</view>
				</view>
				<view class="title bc-musts">
					营业执照编号
				</view>
				<view class="input">
					<input placeholder="请输入营业执照编号" border="bottom" v-model="infoData.busLicNo"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					注册名称
				</view>
				<view class="input">
					<input placeholder="请输入注册名称" border="bottom" v-model="infoData.registeredName"
						style="background-color: #fff;" />
					<view class="tip">
						若营业执照上面的注册名称为"空"或为"无"，请填写"个体户+经营者姓名"，如："个体户张三"
					</view>
				</view>
				<view class="title bc-musts">
					注册资本
				</view>
				<view class="input">
					<input placeholder="请输入注册资本" border="bottom" v-model="infoData.registeredCapital"
						style="background-color: #fff;" type="number" />
					<view class="tip">
						单位：万元
					</view>
				</view>
				<view class="title bc-musts">
					经营范围
				</view>
				<view class="input">
					<input placeholder="请输入经营范围" border="bottom" v-model="infoData.businessScope"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					营业执照注册地址省市区
				</view>
				<view class="input" @click="handleShow(3)">
					<input disabled placeholder="请选择证件地址省市区" border="bottom" v-model="city3"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					营业执照注册地址
				</view>
				<view class="input">
					<input placeholder="请输入营业执照注册地址" border="bottom" v-model="infoData.registeredAddress"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					营业执照生效日期
				</view>
				<view class="input" @click="handleClick(3)">
					<input disabled placeholder="请输入营业执照生效日期" border="bottom" v-model="infoData.busLicStartDate"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					营业执照失效日期
				</view>
				<view class="input">
					<u-radio-group v-model="radiovalue2" activeColor="#00c250" @change="handleRadio(2)">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="定期" name="定期"></u-radio>
						<u-radio shape="circle" label="长期" name="长期"></u-radio>
					</u-radio-group>
				</view>
				<view class="input" @click="handleClick(4)" v-show="radiovalue2 === '定期'">
					<input disabled placeholder="请输入营业执照失效日期" border="bottom" v-model="infoData.busLicEndDate"
						style="background-color: #fff; pointer-events: none;" />
				</view>
			</view>
			<view class="content" v-show="isShow === 2">
				<view class="title bc-musts">
					结算账户类型
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.settleAccountType" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="对公银行账户" name="PUBLIC"></u-radio>
						<u-radio shape="circle" label="个人银行账户" name="PRIVATE"></u-radio>
					</u-radio-group>
				</view>
				<view class="title bc-musts">
					银行账号
				</view>
				<view class="input">
					<input placeholder="请输入银行账号" border="bottom" v-model="infoData.accountNo"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					户名
				</view>
				<view class="input">
					<input placeholder="请输入户名" border="bottom" v-model="infoData.accountName"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					银行预留手机号
				</view>
				<view class="input">
					<input placeholder="请输入手机号" border="bottom" v-model="infoData.bankPhone"
						style="background-color: #fff;" maxlength="11" />
				</view>
				<view class="title bc-musts">
					银行卡照片
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList5" @afterRead="afterRead5" @delete="deletePic5" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					支行名称
				</view>
				<view class="input" @click="handleSelect">
					<input disabled placeholder="示例值：工商银行" border="bottom" v-model="infoData.subBranchName"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title">
					支行号
				</view>
				<view class="input">
					<input disabled placeholder="示例值：402713354941" border="bottom" v-model="infoData.subBranchNo"
						style="background-color: #fff; pointer-events: none;" />
				</view>
			</view>
			<view class="btn">
				<view class="" style="color: #2ead69;border: 1rpx solid #2ead69;background-color: #f8f8f8;"
					@click="handleReturn">
					上一步
				</view>
				<view class="" style="color: #fff;background-color: #2ead69;" @click="handleNext">
					下一步
				</view>
			</view>
		</view>
		<u-datetime-picker :minDate="minDate" :maxDate="Date.now() + 3153600000000" mode="date" v-model="timeValue"
			closeOnClickOverlay :show="showTime" @confirm="handleConfirm"
			@cancel="showTime = false"></u-datetime-picker>
		<bc-area :isSMF="true" :level="3" v-model="showArea" @confirm="confirm" :default-value="defaultValue"></bc-area>
	    <u-popup :round="10" closeOnClickOverlay :show="showSearch" mode="center" @close="showSearch = false" safeAreaInsetBottom>
	    	<view class="pop">
				<view class="search">
					<u-search v-model="searchKey" placeholder="请输入开户银行全称" :showAction="true" actionText="搜索" :animation="true" @search="handleSearch" @custom="handleSearch"></u-search>
				</view>
				<scroll-view :scroll-top="scrollTop" scroll-y="true" class="list" style="padding-bottom: 20rpx;box-sizing: border-box;" @scrolltolower="lower">
					<view class="item" v-for="item in bankList" :key="item.id" @click="handleClickBank(item)">
						{{item.sub_branch_name}}
					</view>
					<bc-loadmore :status="loadStatus"></bc-loadmore>
				</scroll-view>
	    	</view>
	    </u-popup>
	</scroll-view>
</template>

<script>
	import {
		mgAddSaccPayee,
		baiduCertOcr,
		mgBankBranchList
	} from '@/api/pay.js'
	import config from '@/api/config.js'
	export default {
		data() {
			return {
				loadStatus: 'empty',
				scrollTop: 0,
				showSearch: false,
				searchKey: '',
				city2: '',
				city3: '',
				defaultValue: [],
				minDate: Date.now() - 3153600000000,
				timeValue: Date.now(),
				Index: '',
				Index1: 1,
				showTime: false,
				showArea: false,
				imgList1: [],
				imgList2: [],
				imgList4: [],
				imgList5: [],
				isShow: 0,
				value: '',
				radiovalue1: '定期',
				radiovalue2: '定期',
				infoData: {
					saccPayeeType: "PERSON", // 分账收款方类型 PERSON：小微 SELF_EMPLOYED：个体户 COMPANY：企业
					busLicImg: "", // 营业执照照片 图片编号 个体户、企业必填
					busLicImgURL: "", // 营业执照照片 图片URL 个体户、企业必填
					busLicNo: "", // 营业执照编号 个体户、企业必填
					registeredName: "", // 注册名称 个体户、企业必填
					registeredCapital: "", // 注册资本 单位：万元 个体户、企业必填
					busLicStartDate: "", // 营业执照开始日期 格式：yyyyMMdd 个体户、企业必填
					busLicEndDate: "", // 营业执照截止日期 格式：yyyyMMdd 长期为29991231 个体户、企业必填
					registeredProvCode: "", // 注册地址省编号 个体户、企业必填
					registeredCityCode: "", // 注册地址市编号 个体户、企业必填
					registeredAreaCode: "", // 注册地址区编号 部分城市没有区可不填
					registeredAddress: "", // 注册地址 个体户、企业必填
					businessScope: "", // 经营范围 个体户、企业必填
					legalCertType: "ID", // 法人证件类型 ID:中国大陆居民身份证 FOREIGN_PASSPORT：其他国家或地区居民护照 MTP_HK：香港居民来往内地通行证 MTP_MO：澳门居民来往内地通行证 MTP_TWN：台湾居民来往内地通行证 RP_HK_MO：港澳居民居住证 RP_TWN：台湾居民居住证 RP_FOREIGN：外国人永久居住证
					legalCertName: "", // 法人证件姓名
					legalCertNumber: "", // 法人证件编号
					legalCertFrontImg: "", // 法人证件正面照 图片编号 身份证头像面
					legalCertFrontImgURL: "", // 法人证件正面照 图片URL 身份证头像面
					legalCertReverseImg: "", // 法人证件反面照 图片编号 身份证国徽面
					legalCertReverseImgURL: "", // 法人证件反面照 图片URL 身份证国徽面
					legalCertStartDate: "", // 法人证件有效期开始日期 格式：yyyyMMdd
					legalCertEndDate: "", // 法人证件有效期截止日期 格式：yyyyMMdd 长期为29991231
					legalPhone: "", // 法人手机号
					certProvCode: "", // 证件地址省编号
					certCityCode: "", // 证件地址市编号
					certAreaCode: "", // 证件地址区编号 部分城市没有区可不填
					certAddress: "", // 证件详细地址
					settleAccountType: "PUBLIC", // 结算账户类型 PUBLIC：对公 PRIVATE：对私 不支持非法人
					accountNo: "", // 银行卡号
					accountName: "", // 户名
					accountImg: "", // 银行卡号照片 图片编号 银行卡号面/开户许可证
					accountImgURL: "", // 银行卡号照片 图片URL 银行卡号面/开户许可证
					subBranchNo: "", // 支行号
					subBranchName: "", // 支行名称
					bankPhone: "", // 银行预留手机号
					company_id: "",
					user_id: "",
					city2: "",
					city3: ""
				},
				params: {
					key_word: "",
					desc: "123",
					order_by: "id",
					page: 1,
					size: 20,
				},
				bankList: []
			}
		},
		onLoad(options) {
			this.$nextTick(() =>{
				uni.hideLoading();
			})
			if(uni.getStorageSync('smfApplyInfo')){
				this.infoData = uni.getStorageSync('smfApplyInfo')
			}
			if(this.infoData.legalCertEndDate === '29991231'){
				this.radiovalue1 = '长期'
			}
			if(this.infoData.busLicEndDate === '29991231'){
				this.radiovalue2 = '长期'
			}
			if(this.infoData.legalCertFrontImg && this.infoData.legalCertFrontImgURL){
				this.imgList1 = [{url: this.infoData.legalCertFrontImgURL}]
			}
			if(this.infoData.legalCertReverseImg && this.infoData.legalCertReverseImgURL){
				this.imgList2 = [{url: this.infoData.legalCertReverseImgURL}]
			}
			if(this.infoData.busLicImg && this.infoData.busLicImgURL){
				this.imgList4 = [{url: this.infoData.busLicImgURL}]
			}
			if(this.infoData.accountImg && this.infoData.accountImgURL){
				this.imgList5 = [{url: this.infoData.accountImgURL}]
			}
			if(this.infoData.certProvCode && this.infoData.certCityCode && this.infoData.certAreaCode){
				this.city2 = this.infoData.city2
			}
			if(this.infoData.registeredProvCode && this.infoData.registeredCityCode && this.infoData.registeredAreaCode){
				this.city3 = this.infoData.city3
			}
		},
		methods: {
			handleShow(index){
				this.Index1 = index
				this.showArea = true
			},
			confirm(val) {
				if(this.Index1 === 2){
					this.city2 = val[0].name + val[1].name + val[2].name
					this.infoData.city2 = this.city2
					this.infoData.certProvCode = val[0].code
					this.infoData.certCityCode = val[1].code
					this.infoData.certAreaCode = val[2].code
				}else if(this.Index1 === 3){
					this.city3 = val[0].name + val[1].name + val[2].name
					this.infoData.city3 = this.city3
					this.infoData.registeredProvCode = val[0].code
					this.infoData.registeredCityCode = val[1].code
					this.infoData.registeredAreaCode = val[2].code
				}
				this.showArea = false
			},
			handleReturn() {
				if (this.isShow !== 0) {
					if(this.infoData.saccPayeeType == 'PERSON'){
						this.isShow = this.isShow - 2
					}else{
						this.isShow = this.isShow - 1
					}
					uni.pageScrollTo({
						scrollTop: 0, //滚动到页面的目标位置
						duration: 100
					});
				} else {
					uni.navigateBack({
						data: 1
					})
				}
			},
			handleNext() {
				// 校验输入
				if (this.isShow === 0) {
					this.check1()
				} else if (this.isShow === 1) {
					this.check2()
				} else if (this.isShow === 2) {
					this.check3()
				}
			},
			afterRead1(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 1, 'LEGAL_CERT_FRONT_IMG')
			},
			afterRead2(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 2, 'LEGAL_CERT_REVERSE_IMG')
			},
			afterRead4(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 4, 'BUS_LIC_IMG')
			},
			afterRead5(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 5, 'ACCOUNT_IMG')
			},
			deletePic1(event) {
				this.imgList1.splice(event.index, 1)
				this.infoData.legalCertFrontImg = ''
				this.infoData.legalCertFrontImgURL = ''
			},
			deletePic2(event) {
				this.imgList2.splice(event.index, 1)
				this.infoData.legalCertReverseImg = ''
				this.infoData.legalCertReverseImgURL = ''
			},
			deletePic4(event) {
				this.imgList4.splice(event.index, 1)
				this.infoData.busLicImg = ''
				this.infoData.busLicImgURL = ''
			},
			deletePic5(event) {
				this.imgList5.splice(event.index, 1)
				this.infoData.accountImg = ''
				this.infoData.accountImgURL = ''
			},
			handleClick(index) {
				if (index === 2) {
					if (this.infoData.legalCertStartDate) {
						this.minDate = Date.parse(new Date(this.infoData.legalCertStartDate))
					} else {
						uni.$u.toast('请先选择证件有效期开始时间');
						return
					}
				}
				if (index === 4) {
					if (this.infoData.busLicStartDate) {
						this.minDate = Date.parse(new Date(this.infoData.busLicStartDate))
					} else {
						uni.$u.toast('请先选择证件有效期开始时间');
						return
					}
				}
				if (index === 1 || index === 3) {
					this.minDate = Date.now() - 3153600000000
				}
				this.Index = index
				this.showTime = true
			},
			handleConfirm(e) {
				if (this.Index === 1) {
					this.infoData.legalCertStartDate = this.formats(new Date(e.value))
				} else if (this.Index === 2) {
					this.infoData.legalCertEndDate = this.formats(new Date(e.value))
				} else if (this.Index === 3) {
					this.infoData.busLicStartDate = this.formats(new Date(e.value))
				} else if (this.Index === 4) {
					this.infoData.busLicEndDate = this.formats(new Date(e.value))
				}
				this.showTime = false
			},
			handleSelect(){
				this.showSearch = true
				this.getBankInfoSearch()
			},
			handleRadio(index) {
				if (index === 1) {
					this.radiovalue1 === '长期' ? this.infoData.legalCertEndDate = '29991231' : this.infoData
						.legalCertEndDate = ''
				} else if (index === 2) {
					this.radiovalue2 === '长期' ? this.infoData.busLicEndDate = '29991231' : this.infoData.busLicEndDate = ''
				}
			},
			check1() {
				if (this.infoData.legalPhone.trim() == '') {
					uni.$u.toast('请输入手机号');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.infoData.legalPhone)) {
					uni.$u.toast('请输入正确的手机号');
					return
				}
				if (this.infoData.legalCertFrontImg.trim() == '') {
					uni.$u.toast('请上传身份证证件正面照片');
					return
				}
				if (this.infoData.legalCertReverseImg.trim() == '') {
					uni.$u.toast('请上传身份证证件反面照片');
					return
				}
				if (this.infoData.legalCertName.trim() == '') {
					uni.$u.toast('请输入姓名');
					return
				}
				if (this.infoData.legalCertNumber.trim() == '') {
					uni.$u.toast('请输入身份证件号码');
					return
				}
				if (this.infoData.certProvCode.trim() == '' || this.infoData.certCityCode.trim() == '' || this.infoData.certAreaCode.trim() == '') {
					uni.$u.toast('请选择证件地址省市区');
					return
				}
				if (this.infoData.certAddress.trim() == '') {
					uni.$u.toast('请输入证件详细地址');
					return
				}
				if (this.infoData.legalCertStartDate.trim() == '') {
					uni.$u.toast('请输入证件生效日期');
					return
				}
				if (this.infoData.legalCertEndDate.trim() == '') {
					uni.$u.toast('请输入证件失效日期');
					return
				}
				if(this.infoData.saccPayeeType == 'PERSON'){
					this.infoData.busLicImg = ''
					this.infoData.busLicImgURL = ''
					this.infoData.busLicNo = ''
					this.infoData.registeredName = ''
					this.infoData.registeredCapital = ''
					this.infoData.busLicStartDate = ''
					this.infoData.busLicEndDate = ''
					this.infoData.registeredProvCode = ''
					this.infoData.registeredCityCode = ''
					this.infoData.registeredAreaCode = ''
					this.infoData.registeredAddress = ''
					this.infoData.businessScope = ''
					this.imgList4 = []
					this.isShow = this.isShow + 2
				}else{
					this.isShow = this.isShow + 1
				}
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				// 将用户填写的信息保存到本地
				uni.setStorageSync('smfApplyInfo', this.infoData)
			},
			check2() {
				if (this.infoData.busLicImg.trim() == '') {
					uni.$u.toast('请上传营业执照照片');
					return
				}
				if (this.infoData.busLicNo.trim() == '') {
					uni.$u.toast('请输入营业执照编号');
					return
				}
				if (this.infoData.registeredName.trim() == '') {
					uni.$u.toast('请输入注册名称');
					return
				}
				if (this.infoData.registeredCapital.trim() == '') {
					uni.$u.toast('请输入注册资本');
					return
				}
				if (this.infoData.businessScope.trim() == '') {
					uni.$u.toast('请输入经营范围');
					return
				}
				if (this.infoData.registeredProvCode.trim() == '' || this.infoData.registeredCityCode.trim() == '' || this.infoData.registeredAreaCode.trim() == '') {
					uni.$u.toast('请选择营业执照注册地址省市区');
					return
				}
				if (this.infoData.registeredAddress.trim() == '') {
					uni.$u.toast('请输入营业执照注册地址');
					return
				}
				if (this.infoData.busLicStartDate.trim() == '') {
					uni.$u.toast('请输入证件生效日期');
					return
				}
				if (this.infoData.busLicEndDate.trim() == '') {
					uni.$u.toast('请输入证件失效日期');
					return
				}
				this.isShow = this.isShow + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				uni.setStorageSync('smfApplyInfo', this.infoData)
			},
			check3() {
				if (this.infoData.accountNo.trim() == '') {
					uni.$u.toast('请输入银行卡号');
					return
				}
				if (this.infoData.accountName.trim() == '') {
					uni.$u.toast('请输入户名');
					return
				}
				if (this.infoData.bankPhone.trim() == '') {
					uni.$u.toast('请输入银行预留手机号');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.infoData.bankPhone)) {
					uni.$u.toast('请输入正确的银行预留手机号');
					return
				}
				if (this.infoData.accountImg.trim() == '') {
					uni.$u.toast('请上传银行卡号照片');
					return
				}
				if (this.infoData.subBranchName.trim() == '') {
					uni.$u.toast('请输入支行名称');
					return
				}
				if (this.infoData.subBranchNo.trim() == '') {
					uni.$u.toast('请输入支行号');
					return
				}
				uni.setStorageSync('smfApplyInfo', this.infoData)
				uni.showLoading({
					title: '提交中',
					mask: true
				});
				this.infoData.user_id = uni.getStorageSync('userInfo').user_id
				this.infoData.company_id = uni.getStorageSync('userInfo').user_company_id
				mgAddSaccPayee(this.infoData).then(res => {
					uni.hideLoading()
					uni.$u.toast('认证申请已提交');
					setTimeout(() =>{
						uni.redirectTo({
							url: "/pages/service/smfPay/applyInfo"
						})
					},200)
				}).catch(err => {
					uni.hideLoading()
					uni.$u.toast(err.msg);
				})
			},
			uploadFiles(item, index, type) {
				uni.uploadFile({
					url: config.appUrl + "mg/mg_get_oss_upload_info/",
					filePath: item,
					name: 'file',
					formData: {
						imageType: type
					},
					success: (data) => {
						let res = JSON.parse(data.data)
						if(res.code !== 1){
							uni.$u.toast(res.msg)
							return
						}
						if (index === 1) {
							this.imgList1.push({
								url: res.data.image_url
							})
							uni.showLoading({
								title: '识别中',
								mask: true
							});
							this.infoData.legalCertFrontImg = res.data.imageCode
							this.infoData.legalCertFrontImgURL = res.data.image_url
							this.getImgInfo(res.data.image_url, 1, 1)
						}else if(index === 2){
							this.imgList2.push({
								url: res.data.image_url
							})
							uni.showLoading({
								title: '识别中',
								mask: true
							});
							this.infoData.legalCertReverseImg = res.data.imageCode
							this.infoData.legalCertReverseImgURL = res.data.image_url
							this.getImgInfo(res.data.image_url, 2, 2)
						}else if(index === 4){
							this.imgList4.push({
								url: res.data.image_url
							})
							uni.showLoading({
								title: '识别中',
								mask: true
							});
							this.infoData.busLicImg = res.data.imageCode
							this.infoData.busLicImgURL = res.data.image_url
							this.getImgInfo(res.data.image_url, 3, 4)
						}else if(index === 5){
							this.imgList5.push({
								url: res.data.image_url
							})
							this.infoData.accountImg = res.data.imageCode
							this.infoData.accountImgURL = res.data.image_url
						}
					},
					fail: (err) => {
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			getImgInfo(url,type,index){
				// index: 1管理员身份证正面，2管理员身份证反面，3营业执照，4法人正面，5法人反面
				baiduCertOcr({
					image: url,
					image_type: type // 1身份证正面，2身份证国徽面，3营业执照 
				}).then(res =>{
					if(index === 1){
						this.infoData.legalCertName = res.姓名
						this.infoData.legalCertNumber = res.公民身份号码
						this.infoData.certAddress = res.住址
					}else if(index === 2){
						if(!res.签发日期 || !res.失效日期){
							uni.$u.toast('无法识别日期,请重新上传')
							return
						}
						this.infoData.legalCertStartDate = this.dealWith(res.签发日期)
						if(res.失效日期 == '长期'){
							this.infoData.legalCertEndDate = res.失效日期
							this.radiovalue1 = '长期'
						}else{
							this.radiovalue1 = '定期'
						    this.infoData.legalCertEndDate = this.dealWith(res.失效日期)
						}
					}else if(index === 4){
						// 营业执照起始时间正则
						let beginReg = /^([1-9]\d{3})年(\d{2})月(\d{2})日$/
						this.infoData.registeredName = res.单位名称
						this.infoData.registeredAddress = res.地址
						this.infoData.busLicNo = res.社会信用代码
						if(res.有效期起始日期 !== '无' || res.成立日期 !== '无'){
							// 当起始日期识别不出,拿成立日期作为起始日期
							if(beginReg.test(res.有效期起始日期)){
								this.infoData.busLicStartDate = this.dealWith1(res.有效期起始日期)
							}else{
								if(beginReg.test(res.成立日期)){
									this.infoData.busLicStartDate = this.dealWith1(res.成立日期)
								}else{
									this.infoData.busLicStartDate = ''
								}
							}
						}else{
							this.infoData.busLicStartDate = ''
						}
						
						if(res.有效期 !== '无'){
							if(beginReg.test(res.有效期)){
								this.infoData.busLicEndDate = this.dealWith1(res.有效期)
							}else{
								this.radiovalue2 = '定期'
								this.infoData.busLicEndDate = ''
							}
						}else{
							this.radiovalue2 = '定期'
							this.infoData.busLicEndDate = ''
						}
					}
					this.$nextTick(() =>{
						uni.hideLoading();
					})
				}).catch(err =>{
					uni.$u.toast(err.msg)
					this.$nextTick(() =>{
						uni.hideLoading();
					})
				})
			},
			dealWith(time){
				if(time && time !== '无'){
					return time.slice(0,4)+ '-' + time.slice(4,6) + '-' + time.slice(6,8)
				}else{
					uni.$u.toast('无法识别日期,请重新上传')
					return ''
				}
			},
			dealWith1(time){
				if(time && time !== '无'){
					return time.slice(0,4)+ '-' + time.slice(5,7) + '-' + time.slice(8,10)
				}else{
					uni.$u.toast('无法识别日期,请重新上传')
					return ''
				}
			},
			handleClickBank(item){
				this.infoData.subBranchName = item.sub_branch_name
				this.infoData.subBranchNo = item.sub_branch_no
				this.showSearch = false
			},
			handleSearch(val){
				if(!val.trim()){
					uni.$u.toast('请输入开户银行全称')
					return
				}
				this.params.key_word = val
				this.params.page = 1
				this.bankList = []
				this.getBankInfoSearch()
			},
			getBankInfoSearch(){
				this.loadStatus = 'loading'
				mgBankBranchList(this.params).then(res =>{
					if (this.params.page == 1) {
						this.bankList = res.list
					} else {
						this.bankList = [...new Set([...this.bankList, ...res.list])]
					}
					if (this.bankList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.bankList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err =>{
					uni.$u.toast(err.msg)
				})
			},
			lower() {
				if (this.loadStatus != 'loadmore') {
					return false
				}
				this.loadStatus = 'loading'
				this.params.page += 1
				setTimeout(() => {
					this.getBankInfoSearch()
				}, 100);
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		width: 100%;
		height: 100%;
		overflow-y: scroll;
		background-color: #f8f8f8;

		.steps {
			height: 250rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			background-color: #ebf8f0;
			box-sizing: border-box;

			/deep/ .u-steps-item__wrapper {
				background-color: #ebf8f0 !important;
			}
		}

		.content {
			min-height: calc(100vh - 250rpx);
			padding: 20rpx 40rpx 100rpx 40rpx;
			color: #333;
			font-size: 30rpx;
			box-sizing: border-box;

			/deep/ .u-upload__button {
				background-color: #fff;
			}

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
					padding: 10rpx 0rpx 0rpx 0rpx;
					font-size: 24rpx;
					color: #b7b7b7;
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
	/deep/ .u-radio__text{
		font-size: 26rpx;
	}
	.pop{
		padding: 30rpx 20rpx;
		box-sizing: border-box;
		width: 80vw;
		height: 700rpx;
		overflow-y: hidden;
		.search{
			height: 90rpx;
			width: 100%;
		}
		.list{
			padding: 0rpx 10rpx 20rpx;
			box-sizing: border-box;
			position: relative;
			width: 100%;
			height: 590rpx;
			.item{
				padding: 20rpx 0rpx;
				box-sizing: border-box;
				width: 100%;
				font-size: 26rpx;
				text-align: center;
				border-bottom: 1rpx solid #f8f8f8 ;
			}
			.tip{
				position: absolute;
				left: 50%;
				top: 40%;
				transform: translate(-50%,-50%);
				text-align: center;
				color: #666;
				image{
					width: 300rpx;
					height: 300rpx;
				}
			}
		}
	}
</style>