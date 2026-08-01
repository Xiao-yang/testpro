<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<scroll-view>
		<view class="box">
			<!-- <bc-title title="个人认证" rightBtn="提示" @rightClick="showTip = true" :showBack="true"></bc-title> -->
			<bc-title title="个人认证" :showBack="true"></bc-title>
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
					<input @blur="handleBlur1" placeholder="请输入联系人" border="bottom" v-model="infoData.contactperson"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					联系电话
				</view>
				<view class="input">
					<input @blur="handleBlur2" placeholder="请输入联系电话" border="bottom" v-model="infoData.contactphone"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					商户简称
				</view>
				<view class="input">
					<input placeholder="无营业执照名称填个体户+姓名" border="bottom" v-model="infoData.shortname"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					省市区
				</view>
				<view class="input" @click="handleShow(1)">
					<input disabled placeholder="请选择省市区" border="bottom" v-model="personageCity1"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					经营地址
				</view>
				<view class="input">
					<input @blur="handleBlur3" placeholder="请输入详细地址,不少于8个字" border="bottom" v-model="infoData.address"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					协议类型
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.agreetype" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="电子协议" :name="1"></u-radio>
						<!-- <u-radio shape="circle" label="纸质协议" :name="2"></u-radio> -->
					</u-radio-group>
				</view>

				<view class="upload" v-if="infoData.agreetype === 2">
					<view style="">
						<view style="margin-right: 20rpx;">
							<view style="font-size: 28rpx;">纸质协议</view>
							<view style="font-size: 27rpx;color: #c0c0c0;">
								纸质协议需上传协议首页、协议尾页、注册登记表共3份图片资料，请按照顺序依次上传
							</view>
						</view>
						<view style="display: flex;margin-top: 20rpx;">
							<u-upload :fileList="imgList1" @afterRead="afterRead($event, 1)" @delete="deletePic($event, 1)" name="3" multiple
								:maxCount="1" :previewFullImage="true"></u-upload>
							<u-upload :fileList="imgList2" @afterRead="afterRead($event, 2)" @delete="deletePic($event, 2)" name="3" multiple
								:maxCount="1" :previewFullImage="true"></u-upload>
							<u-upload :fileList="imgList3" @afterRead="afterRead($event, 3)" @delete="deletePic($event, 3)" name="3" multiple
								:maxCount="1" :previewFullImage="true"></u-upload>
						</view>
					</view>
				</view>
				<view class="title">
					备注
				</view>
				<view class="input">
					<input placeholder="请输入备注信息,不超过100个字节" border="bottom" v-model="infoData.settremark"
						style="background-color: #fff;" />
				</view>
			</view>
			<view class="content" v-show="isShow === 1">
				<view class="title bc-musts">
					身份证人像面照片
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList4" @afterRead="afterRead($event, 4)" @delete="deletePic($event, 4)" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					身份证国徽面照片
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList5" @afterRead="afterRead($event, 5)" @delete="deletePic($event, 5)" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					身份证姓名
				</view>
				<view class="input">
					<input placeholder="请输入身份证姓名" border="bottom" v-model="infoData.legal"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					身份证件号码
				</view>
				<view class="input">
					<input placeholder="请输入身份证件号码" border="bottom" v-model="infoData.legalidno"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					法人手机号
				</view>
				<view class="input">
					<input placeholder="请输入法人手机号" border="bottom" v-model="legaldetail.persontel"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					法人职业
				</view>
				<view class="input" @click="showOccupation = true">
					<input disabled placeholder="请选择法人职业" border="bottom" v-model="occupation"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					法人住址
				</view>
				<view class="input">
					<input placeholder="请输入法人住址" border="bottom" v-model="legaldetail.personaddr"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					证件生效日期
				</view>
				<view class="input" @click="handleClick(5)">
					<input disabled placeholder="请选择证件生效日期" border="bottom" v-model="infoData.legalidStartdate"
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
					<input disabled placeholder="请选择证件失效日期" border="bottom" v-model="infoData.legalidexpire"
						style="background-color: #fff; pointer-events: none;" />
				</view>
			</view>
			<view class="content" v-show="isShow === 2">
				<view class="title bc-musts">
					银行账户类型
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.accttp" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="银行卡" name="00"></u-radio>
						<u-radio shape="circle" label="存折" name="01"></u-radio>
					</u-radio-group>
				</view>
				<view class="title">
					银行卡照片(自动识别账号)
				</view>
				<view class="upload">
					<view class="">
						<u-upload :fileList="imgList6" @afterRead="afterRead($event, 6)" @delete="deletePic($event, 6)" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					账号
				</view>
				<view class="input">
					<input placeholder="请输入账号" border="bottom" v-model="infoData.acctid"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					开户银行
				</view>
				<view class="input" @click="handleSelect(1)">
					<input disabled placeholder="请选择开户银行" border="bottom" v-model="bankData.depositBank"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					开户城市
				</view>
				<view class="input" @click="handleShow(2)">
					<input disabled placeholder="请选择开户城市" border="bottom" v-model="personageCity2"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					开户支行
				</view>
				<view class="input" @click="handleSelect(2)">
					<input disabled placeholder="请选择开户支行" border="bottom" v-model="bankData.bankBranch"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				
				<!-- 费率 -->
				<view class="rate">
					<view class="rate_title">
						相关费率
					</view>
					<view class="rate_content">
						<view class="rate_content_item" v-for="item in rateData" :key="item.name">
							<view class="">
								{{item.name}}
							</view>
							<view class="">
								{{item.value}} {{item.unit}}
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="content" v-show="isShow === 3">
				<view class="title bc-musts">
					门店名称
				</view>
				<view class="input">
					<input placeholder="请输入门店名称" border="bottom"
						v-model="subbranchlist.branchname" style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					门店所在区
				</view>
				<view class="input" @click="handleShow(3)">
					<input disabled placeholder="请选择门店所在区" border="bottom" v-model="personageCity3"
						style="background-color: #fff; pointer-events: none;" />
				</view>
				<view class="title bc-musts">
					门店地址
				</view>
				<view class="input">
					<input placeholder="请输入门店地址" border="bottom"
						v-model="subbranchlist.branchaddr" style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					门店联系人
				</view>
				<view class="input">
					<input placeholder="请输入门店联系人" border="bottom"
						v-model="subbranchlist.contactperson" style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					门店联系人电话
				</view>
				<view class="input">
					<input placeholder="请输入门店联系人电话" border="bottom"
						v-model="subbranchlist.contactphone" style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					客服电话
				</view>
				<view class="input">
					<input placeholder="请输入客服电话" border="bottom" v-model="infoData.servicephone"
						style="background-color: #fff;" />
				</view>
				<view class="title bc-musts">
					经营范围
				</view>
				<view class="input" @click="handleSelect(3)">
					<input disabled placeholder="请选择经营范围" border="bottom" v-model="infoData.mccname"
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
						<u-upload :fileList="imgList7" @afterRead="afterRead($event, 7)" @delete="deletePic($event, 7)" name="3" multiple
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
						<u-upload :fileList="imgList8" @afterRead="afterRead($event, 8)" @delete="deletePic($event, 8)" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					手持身份证照片
				</view>
				<view class="upload">
					<view style="display: flex;">
						<view style="margin-right: 20rpx;">
							<view style="font-size: 27rpx;color: #c0c0c0;">
								经营者手持身份证的照片，请保持面部与身份证号码可以正常识别
							</view>
						</view>
						<u-upload :fileList="imgList9" @afterRead="afterRead($event, 9)" @delete="deletePic($event, 9)" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<view class="title bc-musts">
					经营场所证明
				</view>
				<view class="upload">
					<view style="display: flex;">
						<view style="margin-right: 20rpx;">
							<view style="font-size: 27rpx;color: #c0c0c0;">
								请上传辅助证明材料(如租赁合同、证明流动经营场景的照片等，租赁合同要求承租人及租赁地址需一致)
							</view>
						</view>
						<u-upload :fileList="imgList10" @afterRead="afterRead($event, 10)" @delete="deletePic($event, 10)" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view>
				<!-- <view class="title">
					补充质料
				</view>
				<view class="upload">
					<view style="display: flex;">
						<view style="margin-right: 20rpx;">
							<view style="font-size: 27rpx;color: #c0c0c0;">
								需要额外补充说明的图片资料，请在此拍摄并上传
							</view>
						</view>
						<u-upload :fileList="imgList11" @afterRead="afterRead($event, 11)" @delete="deletePic($event, 11)" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</view>
				</view> -->
			</view>
			<view class="content" v-show="isShow === 4">
				<view class="title">
					经营区域(可不选)
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.operatelimit" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="城区" name="1"></u-radio>
						<u-radio style="margin-right: 40rpx;" shape="circle" label="郊区" name="2"></u-radio>
						<u-radio shape="circle" label="边远地区" name="3"></u-radio>
					</u-radio-group>
				</view>
				<view class="title">
					经营地段(可不选)
				</view>
				<view class="input">
					<u-radio-group v-model="infoData.inspect" activeColor="#00c250">
						<u-radio style="margin-right: 40rpx;" shape="circle" label="商业区" name="1"></u-radio>
						<u-radio style="margin-right: 40rpx;" shape="circle" label="工业区" name="2"></u-radio>
						<u-radio shape="circle" label="住宅区" name="3"></u-radio>
					</u-radio-group>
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
		<bc-picker cancelText="取消" @cancel="showOccupation = false" @confirm="handleConfirmOccupation"
			:show="showOccupation" :columns="occupationData" @close="showOccupation = false"
			keyName="name"></bc-picker>
		<!-- <tipVue :showTip.sync="showTip" @close="showTip = false"></tipVue> -->
	</scroll-view>
</template>

<script>
	import {
		allinPayMerchantApply,
		baiduCertOcr,
		bankInfoSearch
	} from '@/api/pay.js'
	import config from '@/api/config.js'
	import tipVue from './compoments/tip.vue'
	export default {
		components: {
			tipVue
		},
		data() {
			return {
				showTip: false,
				showOccupation: false,
				occupation: '',
				occupationData: [{
						name: '国家机关、党群组织、企业、事业单位人员',
						value: 1
					},
					{
						name: '专业技术人员',
						value: 2
					},
					{
						name: '办事人员和有关人员',
						value: 3
					},
					{
						name: '商业、服务业人员',
						value: 4
					},
					{
						name: '农、林、牧、渔、水利业生产人员',
						value: 5
					},
					{
						name: '生产、运输设备操作人员及有关人员',
						value: 6
					},
					{
						name: '军人',
						value: 7
					},
					{
						name: '其他',
						value: 8
					},
				],
				rateData: [
					{name: '扫码费率', value: '3', unit: '‰'},
					{name: '信用卡费率', value: '6', unit: '‰'},
					{name: '借记卡费率', value: '6', unit: '‰'},
					{name: '借记卡保底', value: '0.00', unit: '元'},
					{name: '借记卡封顶', value: '0.00', unit: '元'},
				],
				loadStatus: 'empty',
				scrollTop: 0,
				personageCity1: '',
				personageCity2: '',
				personageCity3: '',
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
				imgList9: [],
				imgList10: [],
				imgList11: [],
				imgList12: [],
				current: '0',
				isShow: 0,
				value: '',
				radiovalue1: '定期',
				radiovalue2: '定期',
				radiovalue3: '定期',
				infoData: {
					merchantname: '', //商户名称
					shortname: '', //商户简称
					servicephone: '', //客服电话
					mccid: '', //MCC码 行业对应表
					mccname: '',
					comproperty: '4', //公司性质 1.企业 3.个体户 4.个人 6.事业单位
					corpbusname: '', //公司名称 营业执照
					creditcode: '', //统一社会信用代码
					creditcodeexpire: '', //统一社会信用代码有效期 yyyy-mm-dd或长期
					legal: '', //法人姓名
					legalidtype: '01', //法人证件类型 01身份证 暂时只支持身份证
					legalidno: '', //法人证件号码 身份证号
					legalidexpire: '', //法人证件有效期 yyyy-mm-dd或长期
					address: '', //公司地址 注册地址需包含省市
					contactperson: '', //联系人姓名 默认同法人,勾选其他负责人后让重新填写
					contactphone: '', //联系人电话 默认同法人,勾选其他负责人后让重新填写
					clearmode: '1', //结算方式 0 手动提现 1 自动提现到银行账户 2 使用通联电子账户
					acctid: '', //银行结算账户号
					acctname: '', //银行结算户名
					accttype: '0', //银行结算账户类型 0 私人账户 1 公司账户
					accttp: '00', //银行账户类型 00 借记卡 01 存折
					bankcode: '', //银行对应代码
					cnapsno: '', //银行分行联行号
					corpbuspic: '', //营业执照图片 个人传空
					legalidpicfront: '', //法人身份证肖像面
					legalidpicback: '', //法人身份证国徽面
					legalpic: '', //法人手持身份证照片 个人必填
					storepic: '', //门店照片(须有门头
					storeinnerpic: '', //店内照片(须有商品或收银台
					bizplacepic: '', //经营场所证明文件(须地址一致
					otherfile: '', //其他证明文件 (zip压缩文件 不得含文件夹
					expanduser: '江俊然(13086129091)', //拓展人
					subbranchlist: '', //门店信息 json str
					settidno: '', //结算人身份证号 对私为银行卡所属人 对公为空
					holdername: '', //控股股东姓名 对私为空 对公 一般为法人
					holderidno: '', //控股股东身份证号 对私为空 对公 一般为法人
					holderexpire: '', //控股股东身份证有效期 yyyy-mm-dd或长期
					registerfund: '', //注册资金 1: 注册资本<10万元 2: 10万元<注册资本<20万元 3: 20万元<注册资本<50万元 4: 50万元<注册资本<100万元 5: 注册资本>100万元 个人不传
					stafftotal: '', //员工总数 1: 1-10人 2: 11-50人 3: 51-100人 4: 101-500人 5: 500人以上 个人不传
					operatelimit: '', //经营限制 1：城区 2: 郊区 3：边远地区 个人可不传
					inspect: '', //经营地段 1：商业区 2：工业区 3：住宅区 个人可不传
					thrcertflag: '', //三证合一标识 0:否 1:是
					organcode: '', //组织机构代码
					organexpire: '', //组织机构代码有效期 yyyy-mm-dd或长期
					busconactperson: '', //业务联系人 同法人,默认传 可改
					busconacttel: '', //业务联系人电话 同法人,默认传 可改
					offlag: '', //是否线下商户 0:线下 1:线上
					unsdremark: '', //渠道备注信息
					agreetype: 1, //协议类型 1: 电子协议进件 2: 纸质协议进件
					picurljson: '', //图片地址 json str
					legaldetail: '', //法人信息 json str
					bnfdetail: '', //受益人信息 json str
					taxdetail: '', //税务登记信息 json str
					busdetail: '', //经营内容 尽量与营业执照一致,可按需填写
					businessplace: '', //经营场所 1、独立门店、连锁店、专卖店 2、综合卖场 3、批发市场 4、其它
					busaddress: '', //经营场所地址
					districtcode: '', //区域代码
					settremark: '', //结算备注
					creditCodeType: '', //营业执照类型
					creditCodeStartdate: '', //营业执照有效期开始时间 yyyy-MM-dd
					legalidStartdate: '', //法人证件有效期开始时间yyyy-MM-dd
					icpinfo: '', //ICP备案号 仅当客户有自己的网站且需要使用我们的支付时需要
					appscenario: '', //应用场景 01-PC网站 02-APP/公众号/小程序（可复选）
					quickcash: '', //快速提现 0:开通 1:关闭
					cleartimerule: '', //结算规则 1:T+1 5:D+1 13:D+1(次日1点)
					credentcheckdate: '', //营业执照发证日期 yyyy-MM-dd
				},
				legaldetail: { // 法人信息
					persontel: '',
					nationality: '中国',
					sex: '',
					occupation: '',
					personaddr: ''
				},
				subbranchlist:{ // 门店信息
					branchname: '',
					branchaddr: '',
					contactperson: '',
					contactphone: '',
					districtcode: ''
				},
				bankData:{ // 银行卡信息
					depositBank: '',
					bankBranch: ''
				}
			}
		},
		onLoad(options) {
			this.$nextTick(() =>{
				uni.hideLoading();
			})
			if (uni.getStorageSync('personageApplyInfo')) {
				this.infoData = uni.getStorageSync('personageApplyInfo')
			}
			// 经营地址数据回显
			if(this.infoData.address){
				this.personageCity1 = uni.getStorageSync('personageCity1')
				let i = this.infoData.address.lastIndexOf('-')
				if(i !== -1){
					this.infoData.address = this.infoData.address.slice(i+1, this.infoData.address.length)
				}
			}
			// 身份证图片及信息回显
			if(this.infoData.legalidpicfront){
				this.imgList4 = [{url: this.infoData.legalidpicfront}]
			}
			if(this.infoData.legalidpicback){
				this.imgList5 = [{url: this.infoData.legalidpicback}]
			}
			if(uni.getStorageSync('personageLegaldetail')){
				this.legaldetail = uni.getStorageSync('personageLegaldetail')
				let item = this.occupationData.find(item => item.value === this.legaldetail.occupation)
				if(item){
					this.occupation = item.name
				}
			}
			if(this.infoData.legalidexpire === '长期'){
				this.radiovalue3 = '长期'
			}
			// 银行卡信息回显
			if(this.infoData.bankcode && uni.getStorageSync('personageBankData')){
				this.bankData.depositBank = uni.getStorageSync('personageBankData').depositBank
			}
			if(this.infoData.cnapsno && uni.getStorageSync('personageBankData')){
				this.bankData.bankBranch = uni.getStorageSync('personageBankData').bankBranch
			}
			if(this.infoData.address && uni.getStorageSync('personageCity2')){
				this.personageCity2 = uni.getStorageSync('personageCity2')
			}
			// 门店信息回显
			if(uni.getStorageSync('personageSubbranchlist')){
				this.subbranchlist = uni.getStorageSync('personageSubbranchlist')
			}
			if(uni.getStorageSync('personageCity3')){
				this.personageCity3 = uni.getStorageSync('personageCity3')
			}
			if(this.infoData.storeinnerpic){
				this.imgList7 = [{url: this.infoData.storeinnerpic}]
			}
			if(this.infoData.storepic){
				this.imgList8 = [{url: this.infoData.storepic}]
			}
			if(this.infoData.legalpic){
				this.imgList9 = [{url: this.infoData.legalpic}]
			}
			if(this.infoData.bizplacepic){
				this.imgList10 = [{url: this.infoData.bizplacepic}]
			}
			// if(this.infoData.otherfile){
			// 	this.imgList11 = [{url: this.infoData.otherfile}]
			// }
		},
		methods: {
			sendDepositBank(item){
				this.infoData.bankcode = item.bank_code
				this.bankData.depositBank = item.bank_name
			},
			sendBankBranch(item){
				this.infoData.cnapsno = item.bank_code
				this.bankData.bankBranch = item.bank_name
			},
			sendBusinessScope(item){
				this.infoData.mccid = item.code
				this.infoData.busdetail = item.code
				this.infoData.mccname = item.name
			},
			handleShow(index) {
				this.Index1 = index
				this.showArea = true
			},
			confirm(val) {
				if (this.Index1 === 1) { // 基本信息省市区
					this.personageCity1 = val[0].name + val[1].name + val[2].name
					this.infoData.districtcode = val[2].code
				} else if(this.Index1 === 2) {
					this.personageCity2 = val[0].name + val[1].name + val[2].name
				} else if(this.Index1 === 3) {
					this.personageCity3 = val[0].name + val[1].name + val[2].name
					this.subbranchlist.districtcode = val[2].code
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
					uni.navigateBack()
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
			afterRead(item, index) {
				const {
					file
				} = item;
				this.uploadFiles(file[0].url, index)
			},
			deletePic(event, index) {
				if(index === 1){
					this.imgList1.splice(event.index, 1)
					this.infoData.homepagepic = ''
				}else if(index === 2){
					this.imgList2.splice(event.index, 1)
					this.infoData.finalpagepic = ''
				}else if(index === 3){
					this.imgList3.splice(event.index, 1)
					this.infoData.registerpic = ''
				}else if(index === 4){
					this.imgList4.splice(event.index, 1)
					this.infoData.legalidpicfront = ''
				}else if(index === 5){
					this.imgList5.splice(event.index, 1)
					this.infoData.legalidpicback = ''
				}else if(index === 6){
					this.imgList6.splice(event.index, 1)
				}else if(index === 7){
					this.imgList7.splice(event.index, 1)
					this.infoData.storeinnerpic = ''
				}else if(index === 8){
					this.imgList8.splice(event.index, 1)
					this.infoData.storepic = ''
				}else if(index === 9){
					this.imgList9.splice(event.index, 1)
					this.infoData.legalpic = ''
				}else if(index === 10){
					this.imgList10.splice(event.index, 1)
					this.infoData.bizplacepic = ''
				}else if(index === 11){
					this.imgList11.splice(event.index, 1)
					this.infoData.otherfile = ''
				}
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
					if (this.infoData.legalidStartdate) {
						this.minDate = Date.parse(new Date(this.infoData.legalidStartdate))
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
					this.infoData.legalidStartdate = this.formats(new Date(e.value))
				} else if (this.Index === 6) {
					this.infoData.legalidexpire = this.formats(new Date(e.value))
				}
				this.showTime = false
			},
			handleSelect(index) {
				if(index === 1){
					uni.navigateTo({
						url: "/pages/service/tlPay/depositBank"
					})
				} else if (index === 2){
					uni.navigateTo({
						url: "/pages/service/tlPay/bankBranch"
					})
				} else if (index === 3){
					uni.navigateTo({
						url: "/pages/service/tlPay/businessScope"
					})
				}
			},
			handleBlur1() {
				if (this.subbranchlist.contactperson.trim() === '') {
					this.subbranchlist.contactperson = this.infoData.contactperson
				}
			},
			handleBlur2() {
				if (this.legaldetail.persontel.trim() === '' || !/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.legaldetail.persontel)) {
					this.legaldetail.persontel = this.infoData.contactphone
				}
				if (this.subbranchlist.contactphone.trim() === '' || !/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.subbranchlist.contactphone)) {
					this.subbranchlist.contactphone = this.infoData.contactphone
				}
				if (this.infoData.servicephone.trim() === '' || !/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.infoData.servicephone)) {
					this.infoData.servicephone = this.infoData.contactphone
				}
			},
			handleBlur3() {
				if (this.subbranchlist.branchaddr.trim() === '') {
					this.subbranchlist.branchaddr = this.infoData.address
				}
			},
			handleConfirmOccupation(e) {
				this.occupation = e.name
				this.legaldetail.occupation = e.value
			},
			handleRadio(index) {
				if (index === 1) {
					this.radiovalue1 === '长期' ? this.infoData.contact_period_end = '长期' : this.infoData
						.contact_period_end = ''
				} else if (index === 2) {
					this.radiovalue2 === '长期' ? this.infoData.period_end = '长期' : this.infoData.period_end = ''
				} else if (index === 3) {
					this.radiovalue3 === '长期' ? this.infoData.legalidexpire = '长期' : this.infoData.legalidexpire = ''
				}
			},
			// 信息校验
			check1() {
				if (this.infoData.contactperson.trim() == '') {
					uni.$u.toast('请输入联系人姓名');
					return
				}
				if (this.infoData.contactphone.trim() == '') {
					uni.$u.toast('请输入联系电话');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.infoData.contactphone)) {
					uni.$u.toast('请输入正确的联系人手机号');
					return
				}
				if (this.infoData.shortname.trim() == '') {
					uni.$u.toast('请输入商户简称');
					return
				}
				if (this.personageCity1.trim() == '') {
					uni.$u.toast('请选择省市区');
					return
				}
				if (this.infoData.address.trim() == '') {
					uni.$u.toast('请输入经营地址');
					return
				}
				this.infoData.merchantname = this.infoData.shortname
				this.infoData.address = this.personageCity1 + '-' +this.infoData.address
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				console.log(this.infoData);
				// 将用户填写的信息保存到本地
				uni.setStorageSync('personageApplyInfo', this.infoData)
				uni.setStorageSync('personageCity1', this.personageCity1)
			},
			check2() {
				if (this.infoData.legalidpicfront.trim() == '') {
					uni.$u.toast('请上传身份证人像面照片');
					return
				}
				if (this.infoData.legalidpicback.trim() == '') {
					uni.$u.toast('请上传身份证国徽面照片');
					return
				}
				if (this.infoData.legal.trim() == '') {
					uni.$u.toast('请输入身份证姓名');
					return
				}
				if (this.infoData.legalidno.trim() == '') {
					uni.$u.toast('请输入身份证号码');
					return
				}
				if (!/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(this.infoData.legalidno)) {
					uni.$u.toast('请输入正确的身份证号码');
					return
				}
				if (this.legaldetail.persontel.trim() == '') {
					uni.$u.toast('请输入法人手机号');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.legaldetail.persontel)) {
					uni.$u.toast('请输入正确的法人手机号');
					return
				}
				if (!this.legaldetail.occupation) {
					uni.$u.toast('请选择法人职业');
					return
				}
				if (this.legaldetail.personaddr.trim() == '') {
					uni.$u.toast('请输入法人住址');
					return
				}
				if (this.infoData.legalidStartdate.trim() == '') {
					uni.$u.toast('请选择证件生效日期');
					return
				}
				if (this.infoData.legalidexpire.trim() == '') {
					uni.$u.toast('请选择证件失效日期');
					return
				}
				this.infoData.acctname = this.infoData.legal
				this.infoData.legaldetail = JSON.stringify(this.legaldetail)
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				uni.setStorageSync('personageApplyInfo', this.infoData)
				uni.setStorageSync('personageLegaldetail', this.legaldetail)
			},
			check3() {
				if (this.infoData.acctid.trim() == '') {
					uni.$u.toast('请输入银行账号');
					return
				}
				if (this.infoData.bankcode.trim() == '') {
					uni.$u.toast('请选择开户银行');
					return
				}
				if (this.personageCity2.trim() == '') {
					uni.$u.toast('请选择开户城市');
					return
				}
				if (this.infoData.cnapsno.trim() == '') {
					uni.$u.toast('请选择开户支行');
					return
				}
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				uni.setStorageSync('personageApplyInfo', this.infoData)
				uni.setStorageSync('personageCity2', this.personageCity2)
				uni.setStorageSync('personageBankData', this.bankData)
			},
			check4() {
				if (this.subbranchlist.branchname.trim() == '') {
					uni.$u.toast('请输入门店名称');
					return
				}
				if (this.personageCity3.trim() == '') {
					uni.$u.toast('请选择门店所在区');
					return
				}
				if (this.subbranchlist.branchaddr.trim() == '') {
					uni.$u.toast('请输入门店地址');
					return
				}
				if (this.subbranchlist.contactperson.trim() == '') {
					uni.$u.toast('请输入门店联系人');
					return
				}
				if (this.subbranchlist.contactphone.trim() == '') {
					uni.$u.toast('请输入门店联系人电话');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.subbranchlist.contactphone)) {
					uni.$u.toast('请输入正确的门店联系人电话');
					return
				}
				if (this.infoData.servicephone.trim() == '') {
					uni.$u.toast('请输入客服电话');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.infoData.servicephone)) {
					uni.$u.toast('请输入正确的客服电话');
					return
				}
				if (this.infoData.mccid.trim() == '') {
					uni.$u.toast('请选择经营范围');
					return
				}
				if (this.infoData.storeinnerpic.trim() == '') {
					uni.$u.toast('请上传经营内景照片');
					return
				}
				if (this.infoData.storepic.trim() == '') {
					uni.$u.toast('请上传商户门头照片');
					return
				}
				if (this.infoData.legalpic.trim() == '') {
					uni.$u.toast('请上传手持身份证照片');
					return
				}
				if (this.infoData.bizplacepic.trim() == '') {
					uni.$u.toast('请上传经营场所证明');
					return
				}
				this.infoData.subbranchlist = JSON.stringify([this.subbranchlist])
				this.isShow = this.isShow + 1
				this.current = Number(this.current) + 1
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});
				uni.setStorageSync('personageApplyInfo', this.infoData)
				uni.setStorageSync('personageSubbranchlist', this.subbranchlist)
				uni.setStorageSync('personageCity3', this.personageCity3)
			},
			check5() {
				uni.pageScrollTo({
					scrollTop: 0, //滚动到页面的目标位置
					duration: 100
				});

				uni.setStorageSync('personageApplyInfo', this.infoData)
				
				uni.showModal({
					title: '提示',
					content: '是否提交',
					success: (res) => {
						if (res.confirm) {
							this.handleSubmit()
						}
					}
				});
			},
			handleSubmit(){
				uni.showLoading({
					title: '提交中'
				});
				allinPayMerchantApply(this.infoData).then(res => {
					uni.hideLoading()
					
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
						if (obj.data.message) {
							uni.$u.toast(obj.data.message)
							return
						}
						if (index === 1) {
							this.imgList1.push({
								url: obj.data.image_url
							})
							this.infoData.homepagepic = obj.data.image_url
						} else if (index === 2) {
							this.imgList2.push({
								url: obj.data.image_url
							})
							this.infoData.finalpagepic = obj.data.image_url
						} else if (index === 3) {
							this.imgList3.push({
								url: obj.data.image_url
							})
							this.infoData.registerpic = obj.data.image_url
						} else if (index === 4) {
							this.imgList4.push({
								url: obj.data.image_url
							})
							uni.showLoading({
								title: '识别中'
							});
							this.infoData.legalidpicfront = obj.data.image_url
							this.getImgInfo(obj.data.image_url, 1, 4)
						} else if (index === 5) {
							this.imgList5.push({
								url: obj.data.image_url
							})
							uni.showLoading({
								title: '识别中'
							});
							this.infoData.legalidpicback = obj.data.image_url
							this.getImgInfo(obj.data.image_url, 2, 5)
						} else if (index === 6) {
							this.imgList6.push({
								url: obj.data.image_url
							})
							uni.showLoading({
								title: '识别中'
							});
							this.getImgInfo(obj.data.image_url, 4, 6)
						} else if (index === 7) {
							this.imgList7.push({
								url: obj.data.image_url
							})
							this.infoData.storeinnerpic = obj.data.image_url
						} else if (index === 8) {
							this.imgList8.push({
								url: obj.data.image_url
							})
							this.infoData.storepic = obj.data.image_url
						} else if (index === 9) {
							this.imgList9.push({
								url: obj.data.image_url
							})
							this.infoData.legalpic = obj.data.image_url
						} else if (index === 10) {
							this.imgList10.push({
								url: obj.data.image_url
							})
							this.infoData.bizplacepic = obj.data.image_url
						} else if (index === 11) {
							this.imgList11.push({
								url: obj.data.image_url
							})
							this.infoData.otherfile = obj.data.image_url
						}
					},
					fail: (err) => {
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			getImgInfo(url, type, index) {
				// index: 3营业执照，4法人正面，5法人反面
				baiduCertOcr({
					image: url,
					image_type: type // 1身份证正面，2身份证国徽面，3营业执照，4银行卡
				}).then(res => {
					if (index === 3) {
						// 营业执照起始时间正则
						let beginReg = /^([1-9]\d{3})年(\d{2})月(\d{2})日$/
						this.infoData.legal_person = res.法人
						this.infoData.merchant_name = res.单位名称
						this.infoData.license_address = res.地址
						this.infoData.license_number = res.社会信用代码
						if (res.有效期起始日期 !== '无' || res.有效期 !== '无' || res.成立日期 !== '无') {
							// 当起始日期识别不出,拿成立日期作为起始日期
							if (beginReg.test(res.有效期起始日期)) {
								this.infoData.period_begin = this.dealWith1(res.有效期起始日期)
							} else {
								if (beginReg.test(res.成立日期)) {
									this.infoData.period_begin = this.dealWith1(res.成立日期)
								} else {
									this.infoData.period_begin = ''
								}
							}
							if (res.有效期 == '长期') {
								this.infoData.period_end = res.有效期
								this.radiovalue2 = '长期'
							} else {
								this.radiovalue2 = '定期'
								this.infoData.period_end = this.dealWith1(res.有效期)
							}
						} else {
							this.infoData.period_begin = ''
							this.infoData.period_end = '长期'
							this.radiovalue2 = '长期'
						}
					} else if (index === 4) {
						if(!res.姓名){
							uni.$u.toast('无法识别,请重新上传')
							return
						}
						this.infoData.legal = res.姓名
						this.infoData.legalidno = res.公民身份号码
						this.legaldetail.sex = (res.性别 && res.性别 === '男' ? 1 : 2)
						this.legaldetail.personaddr = res.住址
					} else if (index === 5) {
						if(!res.签发日期 || !res.失效日期){
							uni.$u.toast('无法识别日期,请重新上传')
							return
						}
						this.infoData.legalidStartdate = this.dealWith(res.签发日期)
						if (res.失效日期 == '长期') {
							this.infoData.legalidexpire = res.失效日期
							this.radiovalue3 = '长期'
						} else {
							this.radiovalue3 = '定期'
							this.infoData.legalidexpire = this.dealWith(res.失效日期)
						}
					} else if (index === 6) {
						this.infoData.acctid = res.result.bank_card_number ? res.result.bank_card_number : ''
					}
					this.$nextTick(() => {
						uni.hideLoading();
					})
				}).catch(err => {
					uni.$u.toast(err.msg)
					this.$nextTick(() => {
						uni.hideLoading();
					})
				})
			},
			dealWith(time) {
				if (time && time !== '无') {
					return time.slice(0, 4) + '-' + time.slice(4, 6) + '-' + time.slice(6, 8)
				} else {
					uni.$u.toast('无法识别日期,请重新上传')
					return ''
				}
			},
			dealWith1(time) {
				if (time && time !== '无') {
					return time.slice(0, 4) + '-' + time.slice(5, 7) + '-' + time.slice(8, 10)
				} else {
					uni.$u.toast('无法识别日期,请重新上传')
					return ''
				}
			},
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

				input {
					height: 75rpx;
					padding: 0rpx 20rpx;
					box-sizing: border-box;
					font-size: 24rpx;
					border-bottom: 1rpx solid #b7b7b7;
				}
			}
			.rate{
				display: flex;
				flex-direction: column;
				align-items: center;
				font-size: 25rpx;
				.rate_title{
					padding: 10rpx 50rpx;
					display: inline-block;
					background-color: #fff;
					border-radius: 30rpx;
				}
				.rate_content{
					margin-top: 20rpx;
					padding: 0rpx 20rpx;
					width: 100%;
					background-color: #fff;
					.rate_content_item{
						padding: 20rpx 0rpx;
						display: flex;
						align-items: center;
						justify-content: space-between;
						border-bottom: 1rpx solid #ededed;
					}
					.rate_content_item:last-child{
						border-bottom: none;
					}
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

	/deep/ .u-radio__text {
		font-size: 26rpx;
	}
</style>