<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<scroll-view>
		<bc-title title="认证" :showBack="true"></bc-title>
		<view class="box">
			<view class="steps">
				<u-steps :current="current">
					<u-steps-item title="联系人"></u-steps-item>
					<u-steps-item title="营业执照"></u-steps-item>
					<u-steps-item title="经营者"></u-steps-item>
					<u-steps-item title="银行卡"></u-steps-item>
					<u-steps-item title="门店"></u-steps-item>
				</u-steps>
			</view>
			<view class="content" v-show="isShow === 0">
				<view class="title">
					主体类型
				</view>
				<view class="type">
					{{infoData.verify_type == 1 ? '企业认证' : '个体户认证'}}
				</view>
				<view class="title bc-musts bc-musts">
					联系人类型
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.contact_type" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="法人" name="1"></u-radio>
						<u-radio shape="circle" label="经办人" name="2"></u-radio>
					</u-radio-group>
				</view>
				<view class="title bc-musts">
					联系人姓名
				</view>
				<view class="input">
					<input placeholder="请输入联系人姓名" border="bottom" v-model="infoData.contact_name"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					联系人手机号
				</view>
				<view class="input">
					<input @blur="handleBlur3" placeholder="请输入联系人手机号" border="bottom" v-model="infoData.mobile_phone"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					联系人邮箱
				</view>
				<view class="input">
					<input placeholder="请输入联系人邮箱" border="bottom" v-model="infoData.contact_email"
						style="background-color: #fff;" />
				</view>
				<view class="" v-if="infoData.contact_type === '2'">
					<view class="title bc-musts">
						证件类型
					</view>
					<view class="input">
						<input disabled placeholder="中国大陆居民-身份证" border="bottom"
							style="background-color: #fff;" />
					</view>
					<view class="title bc-musts">
						超级管理员身份证证件照片(正面)
					</view>
					<view class="upload">
						<view class="">
							<u-upload :fileList="imgList1" @afterRead="afterRead1" @delete="deletePic1" name="3"
								multiple :maxCount="1" :previewFullImage="true"></u-upload>
						</view>
					</view>
					<view class="title bc-musts">
						超级管理员身份证证件照片(背面)
					</view>
					<view class="upload">
						<view class="">
							<u-upload :fileList="imgList2" @afterRead="afterRead2" @delete="deletePic2" name="3"
								multiple :maxCount="1" :previewFullImage="true"></u-upload>
						</view>
					</view>
					<view class="title bc-musts">
						超级管理员身份证件号码
					</view>
					<view class="input">
						<input placeholder="请输入超级管理员身份证证件号码" border="bottom" v-model="infoData.contact_id_number"
							style="background-color: #fff;" />
					</view>
					<view class="title bc-musts">
						超级管理员身份证证件生效日期
					</view>
					<view class="input" @click="handleClick(1)">
						<input disabled placeholder="请选择证件生效日期" border="bottom"
							v-model="infoData.contact_period_begin" style="background-color: #fff; pointer-events: none;" />
					</view>
					<view class="title bc-musts">
						超级管理员身份证证件失效日期
					</view>
					<view class="input">
						<u-radio-group v-model="radiovalue1" activeColor="#00c250" @change="handleRadio(1)">
							<u-radio style="margin-right: 40rpx;" shape="circle" label="定期" name="定期"></u-radio>
							<u-radio shape="circle" label="长期" name="长期"></u-radio>
						</u-radio-group>
					</view>
					<view class="input" @click="handleClick(2)" v-show="radiovalue1 === '定期'">
						<input disabled placeholder="请选择证件失效日期" border="bottom" v-model="infoData.contact_period_end"
							style="background-color: #fff; pointer-events: none;" />
					</view>
					<view class="title bc-musts">
						业务办理授权函
					</view>
					<view class="upload">
						<view class="">
							<u-upload :fileList="imgList3" @afterRead="afterRead3" @delete="deletePic3" name="3"
								multiple :maxCount="1" :previewFullImage="true"></u-upload>
						</view>
					</view>
				</view>
			</view>
			<view class="content" v-show="isShow === 1">
				<view class="title bc-musts">
					营业执照(必填)
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList4" @afterRead="afterRead4" @delete="deletePic4" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
					<view class="text">
						必须上传营业执照，自动识别录入商户名称，统一信用代码，需年检章齐全，当年注册除外
					</view>
				</view>
				<view class="title bc-musts">
					商户名称
				</view>
				<view class="input">
					<input placeholder="请输入商户名称" border="bottom" v-model="infoData.merchant_name"
						style="background-color: #fff;" />
					<view class="tip">
						若营业执照上面的商户名称为"空"或为"无"，请填写"个体户+经营者姓名"，如："个体户张三"
					</view>
				</view>
				<view class="title bc-musts">
					经营者姓名
				</view>
				<view class="input">
					<input placeholder="请输入经营者姓名" border="bottom" v-model="infoData.legal_person"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					营业执照注册号
				</view>
				<view class="input">
					<input placeholder="请输入营业执照注册号" border="bottom" v-model="infoData.license_number"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					营业执照注册地址
				</view>
				<view class="input">
					<input placeholder="请输入营业执照注册地址" border="bottom" v-model="infoData.license_address"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					营业执照生效日期
				</view>
				<view class="input" @click="handleClick(3)">
					<input disabled placeholder="请输入营业执照生效日期" border="bottom" v-model="infoData.period_begin"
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
					<input disabled placeholder="请输入营业执照失效日期" border="bottom" v-model="infoData.period_end"
						style="background-color: #fff; pointer-events: none;" />
				</view>
			</view>
			<view class="content" v-show="isShow === 2">
				<view class="title bc-musts">
					身份证人像面照片
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList5" @afterRead="afterRead5" @delete="deletePic5" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					身份证国徽面照片
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList6" @afterRead="afterRead6" @delete="deletePic6" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					身份证姓名
				</view>
				<view class="input">
					<input placeholder="请输入身份证姓名" border="bottom" v-model="infoData.id_card_name"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					身份证件号码
				</view>
				<view class="input">
					<input placeholder="请输入身份证件号码" border="bottom" v-model="infoData.id_card_number"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					身份证件地址
				</view>
				<view class="input">
					<input placeholder="请输入身份证件地址" border="bottom" v-model="infoData.id_card_address"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					证件生效日期
				</view>
				<view class="input" @click="handleClick(5)">
					<input disabled placeholder="请选择证件生效日期" border="bottom" v-model="infoData.card_period_begin"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					证件失效日期
				</view>
				<view class="input">
					<u-radio-group v-model="radiovalue3" activeColor="#00c250" @change="handleRadio(3)">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="定期" name="定期"></u-radio>
						<u-radio shape="circle" label="长期" name="长期"></u-radio>
					</u-radio-group>
				</view>
				<view class="input" @click="handleClick(6)" v-show="radiovalue3 === '定期'">
					<input disabled placeholder="请选择证件失效日期" border="bottom" v-model="infoData.card_period_end"
						style="background-color: #fff; pointer-events: none;" />
				</view>
			</view>
			<view class="content" v-show="isShow === 3">
				<view class="title bc-musts">
					银行账户类型
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.bank_account_type" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="对公银行账户" name="1"></u-radio>
						<u-radio shape="circle" label="个人银行账户" name="2"></u-radio>
					</u-radio-group>
				</view>
				<view class="title bc-musts">
					银行卡持有人
				</view>
				<view class="input">
					<input placeholder="请输入银行卡持有人" border="bottom" v-model="infoData.account_name"
						style="background-color: #fff;" />
					<view class="tip">
						1、选择“经营者个人银行卡”时，开户名称必须与“经营者证件姓名”一致，
						2、选择“对公银行账户”时，开户名称必须与营业执照上的“商户名称”一致
					</view>
				</view>
				<view class="title bc-musts">
					银行账号
				</view>
				<view class="input">
					<input placeholder="请输入银行账号" border="bottom" v-model="infoData.account_number"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					开户银行所在地
				</view>
				<view class="input" @click="handleShow(1)">
					<input disabled placeholder="请选择开户银行所在地" border="bottom" v-model="city1"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					开户银行
				</view>
				<view class="input" @click="handleSelect">
					<input disabled placeholder="示例值：工商银行" border="bottom" v-model="infoData.account_bank"
						style="background-color: #fff; pointer-events: none;" />
					<view class="tip">
						17家直连银行，请根据开户银行对照表直接填写银行名 ;
					</view>
				</view>
				<view class="title">
					开户银行联行号
				</view>
				<view class="input" @click="handleClickBankId">
					<input disabled placeholder="示例值：402713354941" border="bottom" v-model="infoData.bank_branch_id"
						style="background-color: #fff; pointer-events: none;" />
					<view class="tip">
						17家直连银行无需填写，如为其他银行，则开户银行全称（含支行）和开户银行联行号二选一。
					</view>
				</view>
			</view>
			<view class="content" v-show="isShow === 4">
				<view class="title bc-musts bc-musts">
					商户简称
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请输入商户简称" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					客服电话(手机号电话均可)
				</view>
				<view class="input">
					<input placeholder="请输入客服电话" border="bottom" v-model="infoData.service_phone"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					线下门店名称
				</view>
				<view class="input">
					<input @blur="handleBlur2" placeholder="请输入线下门店名称" border="bottom" v-model="infoData.biz_store_name"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					门店所在地
				</view>
				<view class="input" @click="handleShow(2)">
					<input disabled placeholder="请选择门店省市区编码" border="bottom" v-model="city2"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					门店地址
				</view>
				<view class="input">
					<input placeholder="请输入门店地址" border="bottom" v-model="infoData.biz_store_address"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					门店门头照片
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList7" @afterRead="afterRead7" @delete="deletePic7" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					店内环境照片
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList8" @afterRead="afterRead8" @delete="deletePic8" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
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
		<bc-area :level="3" v-model="showArea" @confirm="confirm" :default-value="defaultValue"></bc-area>
		<u-picker :show="showpicker" :columns="columns" :closeOnClickOverlay="true" @close="showpicker = false" @cancel="handleCancel" @confirm="handleConfirm1"></u-picker>
	    <u-popup :round="10" closeOnClickOverlay :show="showSearch" mode="center" @close="showSearch = false" safeAreaInsetBottom>
	    	<view class="pop">
				<view class="search">
					<u-search v-model="searchKey" placeholder="请输入开户银行全称" :showAction="true" actionText="搜索" :animation="true" @search="handleSearch" @custom="handleSearch"></u-search>
				</view>
				<scroll-view :scroll-top="scrollTop" scroll-y="true" class="list" style="padding-bottom: 20rpx;box-sizing: border-box;" @scrolltolower="lower">
					<view class="item" v-for="item in bankList" :key="item.bank_code" @click="handleClickBank(item.bank_code)">
						{{item.bank_name}}
					</view>
					<bc-loadmore :status="loadStatus"></bc-loadmore>
				</scroll-view>
	    	</view>
	    </u-popup>
	</scroll-view>
</template>

<script>
	import {
		companyApplymentWechatPay,
		baiduCertOcr,
		bankInfoSearch
	} from '@/api/pay.js'
	import config from '@/api/config.js'
	export default {
		data() {
			return {
				loadStatus: 'empty',
				scrollTop: 0,
				showSearch: false,
				searchKey: '',
				city1: '',
				city2: '',
				isFocus: false,
				showpicker: false,
				columns: [['工商银行','交通银行','招商银行','民生银行','中信银行','浦发银行','兴业银行','光大银行','广发银行','平安银行','北京银行','华夏银行','农业银行','建设银行','邮政储蓄银行','中国银行','宁波银行','其他银行']],
				defaultValue: [],
				minDate: Date.now() - 3153600000000,
				timeValue: Date.now(),
				Index: '',
				Index1: 1,
				showTime: false,
				showArea: false,
				imgList1: [],
				imgList2: [],
				imgList3: [],
				imgList4: [],
				imgList5: [],
				imgList6: [],
				imgList7: [],
				imgList8: [],
				current: '0',
				isShow: 0,
				fileList3: [],
				value: '',
				radiovalue1: '定期',
				radiovalue2: '定期',
				radiovalue3: '定期',
				infoData: {
					verify_type: 1, //认证类型 1 企业认证 2 个体户认证
					contact_type: '1', //联系人类型 1 法人 2 经办人
					contact_name: "", //联系人姓名
					mobile_phone: "", //联系人手机号码 可为电话
					contact_email: "", //联系人邮箱
					contact_id_doc_type: "IDENTIFICATION_TYPE_IDCARD", //证件类型
					contact_id_number: "", //超级管理员身份证件号码
					contact_id_doc_copy: "", //超级管理员身份证件照片Media ID
					contact_id_doc_copy_back: "", //超级管理员身份证件照片背面Media ID
					contact_period_begin: "", //超级管理员身份证件有效期开始时间
					contact_period_end: "", //超级管理员身份证件有效期结束时间
					business_authorization_letter: "", //业务办理授权函 当超级管理员类型是经办人时，请上传业务办理授权函。Media ID
					license_copy: "", //营业执照照片Media ID
					license_number: "", //营业执照注册号
					merchant_name: "", //商户名称 个体户证件为以下情况时，按照个体户XXX命名（XXX是营业执照经营人姓名）
					legal_person: "", //法人姓名 经营者/法定代表人
					license_address: "", //营业执照注册地址
					period_begin: "", //营业执照开始时间
					period_end: "", //营业执照结束时间
					id_card_copy: "", //法人或经营者身份证人像面照片Media ID
					id_card_national: "", //法人或经营者身份证国徽面照片Media ID
					id_card_name: "", //法人或经营者身份证姓名
					id_card_number: "", //法人或经营者身份证号码
					id_card_address: "", //法人或经营者身份证地址
					card_period_begin: "", //法人或经营者身份证有效期开始时间
					card_period_end: "", //法人或经营者身份证有效期结束时间
					merchant_shortname: "", //商户简称
					service_phone: "", //客服电话 手机号电话均可
					biz_store_name: "", //线下门店名称
					biz_address_code: "", //门店省市编码
					biz_store_address: "", //门店地址
					store_entrance_pic: "", //门店门头照片Media ID
					indoor_pic: "", //店内环境照片Media ID
					bank_account_type: '1', //银行账户类型 1：对公银行账户 2：经营者个人银行卡
					account_name: "", //银行卡持有人
					account_bank: "", //银行账户开户银行
					bank_address_code: "", //开户银行省市编码
					bank_branch_id: "", //开户银行联行号
					account_number: "" //银行账号
				},
				params: {
					keyword: "",
					desc: "123",
					order_by: "pk",
					page: 1,
					size: 20,
					status: 1
				},
				bankList: []
			}
		},
		onLoad(options) {
			this.$nextTick(() =>{
				uni.hideLoading();
			})
			if(uni.getStorageSync('applyInfo')){
				this.infoData = uni.getStorageSync('applyInfo')
			}
			this.infoData.verify_type = options.type
			if(this.infoData.contact_period_end === '长期'){
				this.radiovalue1 = '长期'
			}
			if(this.infoData.period_end === '长期'){
				this.radiovalue2 = '长期'
			}
			if(this.infoData.card_period_end === '长期'){
				this.radiovalue3 = '长期'
			}
			if(this.infoData.contact_id_doc_copy && uni.getStorageSync('imgList1') && uni.getStorageSync('imgList1').length > 0){
				this.imgList1 = uni.getStorageSync('imgList1')
			}
			if(this.infoData.contact_id_doc_copy_back && uni.getStorageSync('imgList2') && uni.getStorageSync('imgList2').length > 0){
				this.imgList2 = uni.getStorageSync('imgList2')
			}
			if(this.infoData.business_authorization_letter && uni.getStorageSync('imgList3') && uni.getStorageSync('imgList3').length > 0){
				this.imgList3 = uni.getStorageSync('imgList3')
			}
			if(this.infoData.license_copy && uni.getStorageSync('imgList4') && uni.getStorageSync('imgList4').length > 0){
				this.imgList4 = uni.getStorageSync('imgList4')
			}
			if(this.infoData.id_card_copy && uni.getStorageSync('imgList5') && uni.getStorageSync('imgList5').length > 0){
				this.imgList5 = uni.getStorageSync('imgList5')
			}
			if(this.infoData.id_card_national && uni.getStorageSync('imgList6') && uni.getStorageSync('imgList6').length > 0){
				this.imgList6 = uni.getStorageSync('imgList6')
			}
			if(this.infoData.store_entrance_pic && uni.getStorageSync('imgList7') && uni.getStorageSync('imgList7').length > 0){
				this.imgList7 = uni.getStorageSync('imgList7')
			}
			if(this.infoData.indoor_pic && uni.getStorageSync('imgList8') && uni.getStorageSync('imgList8').length > 0){
				this.imgList8 = uni.getStorageSync('imgList8')
			}
			if(this.infoData.bank_address_code){
				this.city1 = uni.getStorageSync('city1')
			}
			if(this.infoData.biz_address_code){
				this.city2 = uni.getStorageSync('city2')
			}
			console.log(this.infoData);
		},
		methods: {
			handleShow(index){
				this.Index1 = index
				this.showArea = true
			},
			confirm(val) {
				if(this.Index1 === 1){
					this.city1 = val[0].name + val[1].name + val[2].name
					this.infoData.bank_address_code = val[2].code
				}else{
					this.city2 = val[0].name + val[1].name + val[2].name
					this.infoData.biz_address_code = val[1].code
				}
				this.showArea = false
			},
			handleReturn() {
				if (this.isShow !== 0) {
					this.isShow = this.isShow - 1
					this.current = Number(this.current) - 1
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
				} else if (this.isShow === 3) {
					this.check4()
				} else if (this.isShow === 4) {
					this.check5()
				}	
			},
			afterRead1(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 1)
			},
			afterRead2(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 2)
			},
			afterRead3(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 3)
			},
			afterRead4(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 4)
			},
			afterRead5(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 5)
			},
			afterRead6(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 6)
			},
			afterRead7(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 7)
			},
			afterRead8(item) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, 8)
			},
			deletePic1(event) {
				this.imgList1.splice(event.index, 1)
				this.infoData.contact_id_doc_copy = ''
			},
			deletePic2(event) {
				this.imgList2.splice(event.index, 1)
				this.infoData.contact_id_doc_copy_back = ''
			},
			deletePic3(event) {
				this.imgList3.splice(event.index, 1)
				this.infoData.business_authorization_letter = ''
			},
			deletePic4(event) {
				this.imgList4.splice(event.index, 1)
				this.infoData.license_copy = ''
			},
			deletePic5(event) {
				this.imgList5.splice(event.index, 1)
				this.infoData.id_card_copy = ''
			},
			deletePic6(event) {
				this.imgList6.splice(event.index, 1)
				this.infoData.id_card_national = ''
			},
			deletePic7(event) {
				this.imgList7.splice(event.index, 1)
				this.infoData.store_entrance_pic = ''
			},
			deletePic8(event) {
				this.imgList8.splice(event.index, 1)
				this.infoData.indoor_pic = ''
			},
			handleClick(index) {
				if (index === 2) {
					if (this.infoData.contact_period_begin) {
						this.minDate = Date.parse(new Date(this.infoData.contact_period_begin))
					} else {
						uni.$u.toast('请先选择证件有效期开始时间');
						return
					}
				}
				if (index === 4) {
					if (this.infoData.period_begin) {
						this.minDate = Date.parse(new Date(this.infoData.period_begin))
					} else {
						uni.$u.toast('请先选择证件有效期开始时间');
						return
					}
				}
				if (index === 6) {
					if (this.infoData.card_period_begin) {
						this.minDate = Date.parse(new Date(this.infoData.card_period_begin))
					} else {
						uni.$u.toast('请先选择证件有效期开始时间');
						return
					}
				}
				if (index === 1 || index === 3 || index === 5) {
					this.minDate = Date.now() - 3153600000000
				}
				this.Index = index
				this.showTime = true
			},
			handleConfirm(e) {
				if (this.Index === 1) {
					this.infoData.contact_period_begin = this.formats(new Date(e.value))
				} else if (this.Index === 2) {
					this.infoData.contact_period_end = this.formats(new Date(e.value))
				} else if (this.Index === 3) {
					this.infoData.period_begin = this.formats(new Date(e.value))
				} else if (this.Index === 4) {
					this.infoData.period_end = this.formats(new Date(e.value))
				} else if (this.Index === 5) {
					this.infoData.card_period_begin = this.formats(new Date(e.value))
				} else if (this.Index === 6) {
					this.infoData.card_period_end = this.formats(new Date(e.value))
				}
				this.showTime = false
			},
			handleSelect(){
				this.showpicker = true
			},
			handleBlur(){
				this.isFocus = false
			},
			handleBlur1(){
				if(this.infoData.biz_store_name.trim() === ''){
					this.infoData.biz_store_name = this.infoData.merchant_shortname
				}
			},
			handleBlur2(){
				if(this.infoData.merchant_shortname.trim() === ''){
					this.infoData.merchant_shortname = this.infoData.biz_store_name
				}
			},
			handleBlur3(){
				if (/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.infoData.mobile_phone)) {
					this.infoData.contact_email = this.infoData.mobile_phone + '@163.com'
					this.infoData.service_phone = this.infoData.mobile_phone
				}
			},
			handleConfirm1(e){
				this.infoData.account_bank = e.value[0]
				this.showpicker = false
				if(e.value[0] === '其他银行'){
					this.showSearch = true
				}else{
					this.infoData.bank_branch_id = ''
				}
			},
			handleCancel(){
				this.showpicker = false
			},
			handleRadio(index) {
				if (index === 1) {
					this.radiovalue1 === '长期' ? this.infoData.contact_period_end = '长期' : this.infoData
						.contact_period_end = ''
				} else if (index === 2) {
					this.radiovalue2 === '长期' ? this.infoData.period_end = '长期' : this.infoData.period_end = ''
				} else if (index === 3) {
					this.radiovalue3 === '长期' ? this.infoData.card_period_end = '长期' : this.infoData.card_period_end = ''
				}
			},
			check1() {
				if (this.infoData.contact_name.trim() == '') {
					uni.$u.toast('请输入联系人姓名');
					return
				}
				if (this.infoData.mobile_phone.trim() == '') {
					uni.$u.toast('请输入联系人手机号码');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.infoData.mobile_phone)) {
					uni.$u.toast('请输入正确的联系人手机号');
					return
				}
				if (this.infoData.contact_email.trim() == '') {
					uni.$u.toast('请输入联系人邮箱');
					return
				}
				if (!/^[a-zA-Z0-9_.-]+@[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)*\.[a-zA-Z0-9]{2,6}$/.test(this.infoData
						.contact_email)) {
					uni.$u.toast('请输入正确的联系人邮箱');
					return
				}
				if (this.infoData.contact_type == 2) {
					if (this.infoData.contact_id_doc_copy.trim() == '') {
						uni.$u.toast('请上传超级管理员身份证件正面照片');
						return
					}
					if (this.infoData.contact_id_doc_copy_back.trim() == '') {
						uni.$u.toast('请上传超级管理员身份证件背面照片');
						return
					}
					if (this.infoData.contact_id_number.trim() == '') {
						uni.$u.toast('请输入超级管理员身份证件号码');
						return
					}
					if (!/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(this.infoData.contact_id_number)) {
						uni.$u.toast('请输入正确的超级管理员身份证件号码');
						return
					}
					if (this.infoData.contact_period_begin.trim() == '') {
						uni.$u.toast('请输入超级管理员身份证件有效期开始时间');
						return
					}
					if (this.infoData.contact_period_end.trim() == '') {
						uni.$u.toast('请输入超级管理员身份证件有效期结束时间');
						return
					}
					if (this.infoData.business_authorization_letter.trim() == '') {
						uni.$u.toast('请上传业务办理授权函');
						return
					}
					uni.setStorageSync('imgList1', this.imgList1)
					uni.setStorageSync('imgList2', this.imgList2)
					uni.setStorageSync('imgList3', this.imgList3)
				}
				if(this.infoData.contact_type == '1'){
					this.infoData.contact_id_number = ''
					this.infoData.contact_id_doc_copy = ''
					this.infoData.contact_id_doc_copy_back = ''
					this.infoData.contact_period_begin = ''
					this.infoData.contact_period_end = ''
					this.infoData.business_authorization_letter = ''
					this.imgList1 = []
					this.imgList2 = []
					this.imgList3 = []
				}
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				// 将用户填写的信息保存到本地
				uni.setStorageSync('applyInfo', this.infoData)
			},
			check2() {
				if (this.infoData.license_copy.trim() == '') {
					uni.$u.toast('请上传营业执照照片');
					return
				}
				if (this.infoData.merchant_name.trim() == '') {
					uni.$u.toast('请输入商户名称');
					return
				}
				if (this.infoData.legal_person.trim() == '') {
					uni.$u.toast('请输入经营者姓名');
					return
				}
				if (this.infoData.license_number.trim() == '') {
					uni.$u.toast('请输入营业执照注册号');
					return
				}
				if (this.infoData.license_address.trim() == '') {
					uni.$u.toast('请输入营业执照注册地址');
					return
				}
				if (!/^[a-zA-Z0-9_.-]+@[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)*\.[a-zA-Z0-9]{2,6}$/.test(this.infoData
						.contact_email)) {
					uni.$u.toast('请输入正确的联系人邮箱');
					return
				}
				if (this.infoData.period_begin.trim() == '') {
					uni.$u.toast('请输入营业执照生效日期');
					return
				}
				if (this.infoData.period_end.trim() == '') {
					uni.$u.toast('请输入营业执照失效日期');
					return
				}
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				uni.setStorageSync('applyInfo', this.infoData)
				uni.setStorageSync('imgList4', this.imgList4)
			},
			check3() {
				if (this.infoData.id_card_copy.trim() == '') {
					uni.$u.toast('请上传法人或经营者身份证人像面照片');
					return
				}
				if (this.infoData.id_card_national.trim() == '') {
					uni.$u.toast('请上传法人或经营者身份证国徽面照片');
					return
				}
				if (this.infoData.id_card_name.trim() == '') {
					uni.$u.toast('请输入法人或经营者身份证姓名');
					return
				}
				if (this.infoData.id_card_number.trim() == '') {
					uni.$u.toast('请输入法人或经营者身份证号码');
					return
				}
				if (!/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(this.infoData.id_card_number)) {
					uni.$u.toast('请输入正确的法人或经营者身份证号码');
					return
				}
				if (this.infoData.id_card_address.trim() == '') {
					uni.$u.toast('请输入法人或经营者身份证地址');
					return
				}
				if (this.infoData.card_period_begin.trim() == '') {
					uni.$u.toast('请输入法人或经营者身份证有效期开始时间');
					return
				}
				if (this.infoData.card_period_end.trim() == '') {
					uni.$u.toast('请输入法人或经营者身份证有效期结束时间');
					return
				}
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				uni.setStorageSync('applyInfo', this.infoData)
				uni.setStorageSync('imgList5', this.imgList5)
				uni.setStorageSync('imgList6', this.imgList6)
			},
			check4() {
				if (this.infoData.account_name.trim() == '') {
					uni.$u.toast('请输入银行卡持有人');
					return
				}
				if (this.infoData.account_number.trim() == '') {
					uni.$u.toast('请输入银行账号');
					return
				}
				if (this.infoData.bank_address_code.trim() == '') {
					uni.$u.toast('请输入开户银行省市编码');
					return
				}
				if (this.infoData.account_bank.trim() == '') {
					uni.$u.toast('请输入银行账户开户银行');
					return
				}
				// 当为其他银行时，开户银行联行号必传
				if(this.infoData.account_bank === '其他银行' && this.infoData.bank_branch_id.trim() == ''){
					uni.$u.toast('请选择开户银行联行号');
					return
				}
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				uni.setStorageSync('applyInfo', this.infoData)
				uni.setStorageSync('city1', this.city1)
			},
			check5() {
				if (this.infoData.merchant_shortname.trim() == '') {
					uni.$u.toast('请输入商户简称');
					return
				}
				if (this.infoData.service_phone.trim() == '') {
					uni.$u.toast('请输入客服电话');
					return
				}
				if (!/^((0\d{2,3}(-)?\d{7,8})|(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8})$/.test(this.infoData.service_phone)) {
					uni.$u.toast('请输入正确的客服电话');
					return
				}
				if (this.infoData.biz_store_name.trim() == '') {
					uni.$u.toast('请输入线下门店名称');
					return
				}
				if (this.infoData.biz_address_code.trim() == '') {
					uni.$u.toast('请输入门店省市编码');
					return
				}
				if (this.infoData.biz_store_address.trim() == '') {
					uni.$u.toast('请输入门店地址');
					return
				}
				if (this.infoData.store_entrance_pic.trim() == '') {
					uni.$u.toast('请上传门店门头照片');
					return
				}
				if (this.infoData.indoor_pic.trim() == '') {
					uni.$u.toast('请上传店内环境照片');
					return
				}
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				
				uni.setStorageSync('applyInfo', this.infoData)
				uni.setStorageSync('imgList7', this.imgList7)
				uni.setStorageSync('imgList8', this.imgList8)
				uni.setStorageSync('city2', this.city2)
				
				uni.showLoading({
					title: '提交中'
				});
				companyApplymentWechatPay(this.infoData).then(res => {
					uni.hideLoading()
					if(res.message){
						uni.showToast({
							title: res.message,
							duration: 3000,
							icon: 'none'
						});
					}else{
						uni.showToast({
							title: '提交成功',
							duration: 2000,
							icon: 'success'
						});
						setTimeout(() =>{
							uni.redirectTo({
								url: "/pages/service/audit"
							})
						},200)
					}
					
				}).catch(err => {
					uni.hideLoading()
					uni.$u.toast(err.msg);
				})
			},
			uploadFiles(url, index) {
				uni.uploadFile({
					url: config.appUrl + "api/upload_image_to_wechat/",
					filePath: url,
					name: "image",
					success: (res) => {
						let obj = JSON.parse(res.data)
						if(obj.data.message){
							uni.$u.toast(obj.data.message)
							return
						}
						if (index === 1) {
							this.imgList1.push({
								url: obj.data.image_url
							})
							uni.showLoading({
								title: '识别中'
							});
							this.infoData.contact_id_doc_copy = obj.data.media_id
							this.getImgInfo(obj.data.image_url, 1,1)
						} else if (index === 2) {
							this.imgList2.push({
								url: obj.data.image_url
							})
							uni.showLoading({
								title: '识别中'
							});
							this.infoData.contact_id_doc_copy_back = obj.data.media_id
							this.getImgInfo(obj.data.image_url, 2,2)
						} else if (index === 3) {
							this.imgList3.push({
								url: obj.data.image_url
							})
							this.infoData.business_authorization_letter = obj.data.media_id
						} else if (index === 4) {
							this.imgList4.push({
								url: obj.data.image_url
							})
							uni.showLoading({
								title: '识别中'
							});
							this.infoData.license_copy = obj.data.media_id
							this.getImgInfo(obj.data.image_url, 3,3)
						} else if (index === 5) {
							this.imgList5.push({
								url: obj.data.image_url
							})
							uni.showLoading({
								title: '识别中'
							});
							this.infoData.id_card_copy = obj.data.media_id
							this.getImgInfo(obj.data.image_url, 1,4)
						} else if (index === 6) {
							this.imgList6.push({
								url: obj.data.image_url
							})
							uni.showLoading({
								title: '识别中'
							});
							this.infoData.id_card_national = obj.data.media_id
							this.getImgInfo(obj.data.image_url, 2,5)
						} else if (index === 7) {
							this.imgList7.push({
								url: obj.data.image_url
							})
							this.infoData.store_entrance_pic = obj.data.media_id
						} else if (index === 8) {
							this.imgList8.push({
								url: obj.data.image_url
							})
							this.infoData.indoor_pic = obj.data.media_id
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
						this.infoData.contact_id_number = res.公民身份号码
					}else if(index === 2){
						if(!res.签发日期 || !res.失效日期){
							uni.$u.toast('无法识别日期,请重新上传')
							return
						}
						this.infoData.contact_period_begin = this.dealWith(res.签发日期)
						if(res.失效日期 == '长期'){
							this.infoData.contact_period_end = res.失效日期
							this.radiovalue1 = '长期'
						}else{
							this.radiovalue1 = '定期'
						    this.infoData.contact_period_end = this.dealWith(res.失效日期)
						}
					}else if(index === 3){
						// 营业执照起始时间正则
						let beginReg = /^([1-9]\d{3})年(\d{2})月(\d{2})日$/
						this.infoData.legal_person = res.法人
						this.infoData.merchant_name = res.单位名称
						this.infoData.license_address = res.地址
						this.infoData.license_number = res.社会信用代码
						if(res.有效期起始日期 !== '无' || res.有效期 !== '无' || res.成立日期 !== '无'){
							// 当起始日期识别不出,拿成立日期作为起始日期
							if(beginReg.test(res.有效期起始日期)){
								this.infoData.period_begin = this.dealWith1(res.有效期起始日期)
							}else{
								if(beginReg.test(res.成立日期)){
									this.infoData.period_begin = this.dealWith1(res.成立日期)
								}else{
									this.infoData.period_begin = ''
								}
							}
							if(res.有效期 == '长期'){
								this.infoData.period_end = res.有效期
								this.radiovalue2 = '长期'
							}else{
								this.radiovalue2 = '定期'
							    this.infoData.period_end = this.dealWith1(res.有效期)
							}
						}else{
							this.infoData.period_begin = ''
							this.infoData.period_end = '长期'
							this.radiovalue2 = '长期'
						}
					}else if(index === 4){
						this.infoData.id_card_name = res.姓名
						this.infoData.id_card_number = res.公民身份号码
						this.infoData.id_card_address = res.住址
					}else if(index === 5){
						if(!res.签发日期 || !res.失效日期){
							uni.$u.toast('无法识别日期,请重新上传')
							return
						}
						this.infoData.card_period_begin = this.dealWith(res.签发日期)
						if(res.失效日期 == '长期'){
							this.infoData.card_period_end = res.失效日期
							this.radiovalue3 = '长期'
						}else{
							this.radiovalue3 = '定期'
						    this.infoData.card_period_end = this.dealWith(res.失效日期)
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
			handleClickBankId(){
				if(this.infoData.account_bank !== '其他银行') return
				this.showSearch = true
			},
			handleClickBank(code){
				this.infoData.bank_branch_id = code
				this.showSearch = false
			},
			handleSearch(val){
				if(!val.trim()){
					uni.$u.toast('请输入开户银行全称')
					return
				}
				this.params.keyword = val
				this.params.page = 1
				this.scrollTop = 0
				this.bankList = []
				this.getBankInfoSearch()
			},
			getBankInfoSearch(){
				this.loadStatus = 'loading'
				bankInfoSearch(this.params).then(res =>{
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
			// position: fixed;
			// left: 0;
			// top: 0;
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