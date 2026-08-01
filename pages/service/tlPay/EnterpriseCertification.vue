<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<scroll-view>
		<view class="box">
			<bc-title title="个体工商户认证" rightBtn="提示" @rightClick="handleGo" :showBack="true"></bc-title>
			<view class="steps">
				<u-steps :current="current">
					<u-steps-item title="基本"></u-steps-item>
					<u-steps-item title="证照"></u-steps-item>
					<u-steps-item title="账户"></u-steps-item>
					<u-steps-item title="门店"></u-steps-item>
					<u-steps-item title="补充"></u-steps-item>
				</u-steps>
			</view>
			<view class="content" v-show="isShow === 0">
				<view class="title bc-musts">
					联系人
				</view>
				<view class="input">
					<input placeholder="请输入联系人" border="bottom" v-model="infoData.contact_name"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					联系电话
				</view>
				<view class="input">
					<input @blur="handleBlur3" placeholder="请输入联系电话" border="bottom" v-model="infoData.mobile_phone"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					商户简称
				</view>
				<view class="input">
					<input placeholder="无营业执照名称填个体户+姓名" border="bottom" v-model="infoData.contact_email"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					省市区
				</view>
				<view class="input" @click="handleShow(1)">
					<input disabled placeholder="请选择省市区" border="bottom" v-model="city1"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					经营地址
				</view>
				<view class="input">
					<input placeholder="请输入详细地址,不少于8个字" border="bottom" v-model="infoData.contact_email"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
				    协议类型
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.contact_type" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="电子协议" name="1"></u-radio>
						<u-radio shape="circle" label="纸质协议" name="2"></u-radio>
					</u-radio-group>
				</view>
				
				<view class="upload" v-if="infoData.contact_type == 2">
					<view style="display: flex;">
						<view style="margin-right: 20rpx;">
							<view style="font-size: 28rpx;">纸质协议</view>
							<view style="font-size: 27rpx;color: #c0c0c0;">
								纸质协议需上传协议首页、协议尾页、注册登记表共3份图片资料，请按照顺序依次上传
							</view>
						</view>
						<u-upload :fileList="imgList8" @afterRead="afterRead8" @delete="deletePic8" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title">
					备注
				</view>
				<view class="input">
					<input placeholder="请输入备注信息,不超过100个字节" border="bottom" v-model="infoData.contact_email"
						style="background-color: #fff;" />
				</view>
			</view>
			<view class="content" v-show="isShow === 1">
				<view style="text-align: center;color: #2ead69;font-weight: bold;">
					-- 营业执照信息填写 --
				</view>
				<view class="title bc-musts">
					营业执照
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList5" @afterRead="afterRead5" @delete="deletePic5" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					法人姓名
				</view>
				<view class="input">
					<input placeholder="请输入法人姓名" border="bottom" v-model="infoData.id_card_name"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					商户名称
				</view>
				<view class="input">
					<input placeholder="请输入商户名称" border="bottom" v-model="infoData.id_card_number"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					执照号码
				</view>
				<view class="input">
					<input placeholder="请输入执照号码" border="bottom" v-model="infoData.id_card_number"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					营业执照有效期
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
				<view style="text-align: center;color: #2ead69;font-weight: bold;">
					-- 身份证信息填写 --
				</view>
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
					法人手机号
				</view>
				<view class="input">
					<input placeholder="请输入法人手机号" border="bottom" v-model="infoData.id_card_number"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					法人职业
				</view>
				<view class="input" @click="showOccupation = true">
					<input placeholder="请选择法人职业" border="bottom" v-model="infoData.id_card_number"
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
			<view class="content" v-show="isShow === 2">
				<view class="title bc-musts">
					对公账号
				</view>
				<view class="input">
					<input placeholder="请输入对公账号" border="bottom" v-model="infoData.account_number"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					开户银行
				</view>
				<view class="input" @click="handleSelect">
					<input disabled placeholder="示例值：工商银行" border="bottom" v-model="infoData.account_bank"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					开户城市
				</view>
				<view class="input" @click="handleShow(1)">
					<input disabled placeholder="请选择开户城市" border="bottom" v-model="city1"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					开户支行
				</view>
				<view class="input" @click="handleSelect">
					<input disabled placeholder="示例值：工商银行" border="bottom" v-model="infoData.account_bank"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					开户证明材料
				</view>
				<view class="upload">
					<view style="display: flex;">
						<view style="margin-right: 20rpx;">
							<view style="font-size: 27rpx;color: #c0c0c0;">
								请上传对公账户的开户许可证(需有银行章)、印鉴卡、银行开户回单或者对公户网银交易回单(含银行电子章)
							</view>
						</view>
						<u-upload :fileList="imgList8" @afterRead="afterRead8" @delete="deletePic8" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					扫码费率
				</view>
				<view class="input" @click="handleSelect">
					<input disabled border="bottom" v-model="infoData.account_bank"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					信用卡费率
				</view>
				<view class="input" @click="handleSelect">
					<input disabled border="bottom" v-model="infoData.account_bank"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					借记卡费率
				</view>
				<view class="input" @click="handleSelect">
					<input disabled border="bottom" v-model="infoData.account_bank"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					借记卡保底
				</view>
				<view class="input" @click="handleSelect">
					<input disabled border="bottom" v-model="infoData.account_bank"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					借记卡封顶
				</view>
				<view class="input" @click="handleSelect">
					<input disabled border="bottom" v-model="infoData.account_bank"
						style="background-color: #fff; pointer-events: none;" />
				</view>
			</view>
			<view class="content" v-show="isShow === 3">
				<view class="title bc-musts">
					商户简称
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请输入商户简称" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					客服电话
				</view>
				<view class="input">
					<input placeholder="请输入客服电话" border="bottom" v-model="infoData.service_phone"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					经营范围
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.bank_account_type" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="零售店" name="1"></u-radio>
						<u-radio style="margin-right: 40rpx;" shape="circle" label="经销商" name="2"></u-radio>
						<u-radio shape="circle" label="工厂" name="3"></u-radio>
					</u-radio-group>
				</view>
				<view class="title bc-musts">
					门店信息
				</view>
				<view class="input" @click="handleShow(2)">
					<input disabled placeholder="请选择门店省市区编码" border="bottom" v-model="city2"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					经营内景照片
				</view>
				<view class="upload">
					<view style="display: flex;">
						<view style="margin-right: 20rpx;">
							<view style="font-size: 27rpx;color: #c0c0c0;">
								请上传内部经营照片(要与门头照片为同一场景且能体现经营内容)
							</view>
						</view>
						<u-upload :fileList="imgList8" @afterRead="afterRead8" @delete="deletePic8" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					商户门头照片
				</view>
				<view class="upload">
					<view style="display: flex;">
						<view style="margin-right: 20rpx;">
							<view style="font-size: 27rpx;color: #c0c0c0;">
								请上传经营者与店铺门头合照(经营者站立于店铺门头前与店铺的合影确保经营者和店铺招牌清晰可见)
							</view>
						</view>
						<u-upload :fileList="imgList8" @afterRead="afterRead8" @delete="deletePic8" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title">
					补充质料
				</view>
				<view class="upload">
					<view style="display: flex;">
						<view style="margin-right: 20rpx;">
							<view style="font-size: 27rpx;color: #c0c0c0;">
								需要额外补充说明的图片资料，请在此拍摄并上传
							</view>
						</view>
						<u-upload :fileList="imgList8" @afterRead="afterRead8" @delete="deletePic8" name="3" multiple
							:maxCount="3" :previewFullImage="true"></u-upload>
					</view>
				</view>
			</view>
			<view class="content" v-show="isShow === 4">
				<view class="title bc-musts">
					注册资本
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请选择注册资本" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					员工人数
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请选择员工人数" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					经营区域
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.bank_account_type" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="地区" name="1"></u-radio>
						<u-radio style="margin-right: 40rpx;" shape="circle" label="郊区" name="2"></u-radio>
						<u-radio shape="circle" label="边远地区" name="3"></u-radio>
					</u-radio-group>
				</view>
				<view class="title bc-musts">
					经营地段
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.bank_account_type" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="商业区" name="1"></u-radio>
						<u-radio style="margin-right: 40rpx;" shape="circle" label="工业区" name="2"></u-radio>
						<u-radio shape="circle" label="住宅区" name="3"></u-radio>
					</u-radio-group>
				</view>
				
				<view style="text-align: center;color: #2ead69;font-weight: bold;">
					-- 股东信息 --
				</view>
				<view class="title bc-musts">
					股东姓名
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请输入股东姓名" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					身份证号
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请输入身份证号" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					有效期
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请输入有效期" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view style="text-align: center;color: #2ead69;font-weight: bold;">
					-- 受益人信息 --
				</view>
				<view class="title bc-musts">
					是否为法人
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.bank_account_type" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="是" name="1"></u-radio>
						<u-radio style="margin-right: 40rpx;" shape="circle" label="否" name="2"></u-radio>
					</u-radio-group>
				</view>
				<view class="title bc-musts">
					姓名
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请输入姓名" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					证件类型
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请输入证件类型" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					身份证号
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请输入身份证号" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					有效期
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请输入有效期" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					是否为高管
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.bank_account_type" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="是" name="1"></u-radio>
						<u-radio style="margin-right: 40rpx;" shape="circle" label="否" name="2"></u-radio>
					</u-radio-group>
				</view>
				<view class="title bc-musts">
					住址
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请输入住址" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					商户类型
				</view>
				<view class="input">
					<input @blur="handleBlur1" placeholder="请选择商户类型" border="bottom" v-model="infoData.merchant_shortname"
						style="background-color: #fff;" />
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
	    <bc-picker cancelText="取消" @cancel="showOccupation = false" @confirm="handleConfirmOccupation" :show="showOccupation" :columns="occupationData"
	    	@close="showOccupation = false" keyName="name"></bc-picker>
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
				showOccupation: false,
				occupationData: [
					{name: '国家机关、党群组织、企业、事业单位人员', value: 1},
					{name: '专业技术人员', value: 2},
					{name: '办事人员和有关人员', value: 3},
					{name: '商业、服务业人员', value: 4},
					{name: '农、林、牧、渔、水利业生产人员', value: 5},
					{name: '生产、运输设备操作人员及有关人员', value: 6},
					{name: '军人', value: 7},
					{name: '其他', value: 8},
				],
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
					contact_name: "", //联系人
					mobile_phone: "", //联系电话码 可为电话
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
			uni.hideLoading();
			if(uni.getStorageSync('personageApplyInfo')){
				this.infoData = uni.getStorageSync('personageApplyInfo')
			}
			console.log(this.infoData);
		},
		methods: {
			handleShow(index){
				this.Index1 = index
				this.showArea = true
			},
			confirm(val) {
				if(this.Index1 === 1){ // 基本信息省市区
					this.city1 = val[0].name + val[1].name + val[2].name
					this.infoData.bank_address_code = val[2].code
				}else{
					this.city2 = val[0].name + val[1].name + val[2].name
					this.infoData.biz_address_code = val[2].code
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
			// 文件上传处理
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
			handleConfirmOccupation(e){
				console.log(e);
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
			// 信息校验
			check1() {
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				// 将用户填写的信息保存到本地
				uni.setStorageSync('personageApplyInfo', this.infoData)
			},
			check2() {
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				uni.setStorageSync('personageApplyInfo', this.infoData)
				uni.setStorageSync('imgList4', this.imgList4)
			},
			check3() {
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				uni.setStorageSync('personageApplyInfo', this.infoData)
				uni.setStorageSync('imgList5', this.imgList5)
				uni.setStorageSync('imgList6', this.imgList6)
			},
			check4() {
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				uni.setStorageSync('personageApplyInfo', this.infoData)
				uni.setStorageSync('city1', this.city1)
			},
			check5() {
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				
				uni.setStorageSync('personageApplyInfo', this.infoData)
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
			// 文件上传接口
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