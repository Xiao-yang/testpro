<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="商品详情" :rightBtn="dis ? '编辑' : '取消编辑'" @rightClick="handleEdit" :showBack="true"></bc-title>
		<view class="content">
			<view class="form">
				<view class="item bc-must-form" @click="handleClickInput">
					<view class="left">
						存放仓库:
					</view>
					<view class="right">
						<input disabled type="text" v-model="warehouse_name" />
						<u-icon slot="right" name="arrow-right" size="30rpx"></u-icon>
					</view>
				</view>
				<view class="item">
					<view class="left">
						供应商:
					</view>
					<view class="right" @click.stop>
						<view style="color: grey; font-size: 30rpx; flex: 1;" v-if="value2.length <= 0" @click="handleClick2">
							点击选择供应商
						</view>
						<view class="supplier" v-else>
							<view class="supplier_view" v-for="(item, index) in value2" :key="index">
							    <text>{{item.name ? item.name : item.supplier_name}}</text>
								<u-icon v-if="!dis" name="close" color="#f00" size="36rpx" @click="handleDelSupplier(index)"></u-icon>
							</view>
						</view>
						<view class="icon">
							<u-icon name="arrow-right" color="#92959b" size="36rpx" @click="handleClick2"></u-icon>
						</view>
					</view>
				</view>
				<view class="item bc-must-form">
					<view class="left">
						商品名称:
					</view>
					<view class="right">
						<input :disabled="dis" v-model="goodsObj.goods_name" border="none" placeholder="请输入商品名称" />
					</view>
				</view>
				<view class="item">
					<view class="left">
						商品品牌:
					</view>
					<view class="right">
						<input :disabled="dis" @blur="showSuggest = false" @focus="showSuggest = true" v-model="goodsObj.goods_brand" border="none" placeholder="请输入商品品牌" />
					    <view class="pop" v-show="GoodsSuggest.length > 0 && showSuggest">
 							<view class="pop_item" v-for="(item, index) in GoodsSuggest" :key="index" @click.stop="handleClickSuggest(item)">
 								<view class="pop_item_img">
 									<image v-if="item.goods_image" :src="item.goods_image" :lazy-load="true" mode="aspectFill"></image>
 									<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
 								</view>
 								<view class="pop_item_name">
 									<view class="pop_item_name_text">
 										<view>名称:</view><view class="bc-line-2">{{item.goods_name}}</view>
 									</view>
 									<view class="pop_item_name_text">
 										<view>品牌:</view><view class="bc-line-1">{{item.goods_brand}}</view>
 									</view>
 								</view>
 							</view>
 						</view>
					</view>
				</view>
				<view class="item">
					<view class="left">
						农药登记证号:
					</view>
					<view class="right">
						<input :disabled="dis" v-model="goodsObj.goods_pd_no" border="none" placeholder="请输入农药登记证号" />
					</view>
				</view>
				<view class="item" v-if="goodsObj.pesticide_cert_info && goodsObj.pesticide_cert_info.ban_status ? goodsObj.pesticide_cert_info.ban_status : false">
					<view class="left">
						禁用药品:
					</view>
					<view>
						<text class="right" style="margin-right: 20rpx;background: red;color: #fff;padding: 5rpx 10rpx;font-size: 24rpx;">{{goodsObj.pesticide_cert_info.ban_info}}</text>
					</view>
				</view>
				<view class="item" v-if="goodsObj.pesticide_cert_info && goodsObj.pesticide_cert_info.limit_status ? goodsObj.pesticide_cert_info.limit_status : false">
					<view class="left">
						限制药品:
					</view>
					<view class="right">
						<text style="margin-right: 20rpx;background: red;color: #fff;padding: 5rpx 10rpx;font-size: 24rpx;">{{goodsObj.pesticide_cert_info.limit_info}}</text>
					</view>
				</view>
				<view class="item">
					<view class="left">
						商品条码:
					</view>
					<view class="right">
						<input @blur="handleBlur(1)" @focus="handleFocus(1)" :disabled="dis" v-model="goodsObj.goods_code" border="none" placeholder="可不填" />
						<u-icon v-if="!dis" @click="handleScan(1)" slot="right" name="scan" size="60rpx" color="#92959b"></u-icon>
					</view>
				</view>
				<view class="item">
					<view class="left">
						商品二维码:
					</view>
					<view class="right">
						<input @blur="handleBlur(2)" @focus="handleFocus(2)" :disabled="dis" v-model="goodsObj.goods_qrcode" border="none" placeholder="可不填" />
						<u-icon v-if="!dis" @click="handleScan(2)" slot="right" name="scan" size="60rpx" color="#92959b"></u-icon>
					</view>
				</view>
				<view class="item">
					<view class="left">
						商品自编码:
					</view>
					<view class="right">
						<input @blur="handleBlur(3)" @focus="handleFocus(3)" :disabled="dis" v-model="goodsObj.goods_self_code" border="none" placeholder="可不填" />
						<u-icon v-if="!dis" @click="handleScan(3)" slot="right" name="scan" size="60rpx" color="#92959b"></u-icon>
					</view>
				</view>
				<view class="item" v-if="!isEmployee">
					<view class="left">
						进价(元):
					</view>
					<view class="right">
						<input v-if="dis" type="password" :disabled="dis" v-model="goodsObj.goods_cost_price" border="none" placeholder="请输入商品进价" />
						<input @blur="handleBlurNumber(goodsObj.goods_cost_price, '进价')" v-else type="text" :disabled="dis" v-model="goodsObj.goods_cost_price" border="none" placeholder="请输入商品进价" />
					</view>
				</view>
				<view class="item">
					<view class="left">
						售价(元):
					</view>
					<view class="right">
						<input @blur="handleBlurNumber(goodsObj.goods_sale_price, '售价')" type="text" :disabled="dis" v-model="goodsObj.goods_sale_price" border="none" placeholder="请输入商品售价" />
					</view>
				</view>
				<view class="item bc-must-form">
					<view class="left">
						商品单位:
					</view>
					<view class="right">
						<view class="inputs">
							<input @blur="handleBlurNumber(goodsObj.goods_unit, '商品单位')" :disabled="dis" type="text" v-model="goodsObj.goods_unit"> - 
							<view class="select">
								<input disabled type="text" v-model="goodsObj.goods_unit_name">
								<view class="icon" style="justify-content: center;" @click="dis ? showSpec = false : showSpec = true">
									<u-icon name="arrow-down" color="#92959b" size="26rpx"></u-icon>
								</view>
							</view>
						</view>
					</view>
				</view>
				<view class="item bc-must-form">
					<view class="left">
						商品规格:
					</view>
					<view class="right">
						<view class="inputs">
							<input @blur="handleBlurNumber(goodsObj.goods_unit_scale, '商品规格')" :disabled="dis" type="text" v-model="goodsObj.goods_unit_scale"> -
							<view class="select">
								<input disabled type="text" v-model="goodsObj.goods_spec">
								<view class="icon" style="justify-content: center;" @click="dis ? showUnit = false : showUnit = true">
									<u-icon name="arrow-down" color="#92959b" size="26rpx"></u-icon>
								</view>
							</view>
						</view>
					</view>
				</view>
				<view class="item">
					<view class="left">
						关联规格:
					</view>
					<view class="right" @click="handleClick3">
						<view style="font-size: 30rpx; flex: 1;" v-if="specList.length <= 0">
							点击关联商品规格
						</view>
						<view style="font-size: 30rpx; flex: 1;" v-else>
							已关联{{specList.length}}种规格
						</view>
						<view class="icon">
							<u-icon name="arrow-right" color="#92959b" size="36rpx"></u-icon>
						</view>
					</view>
				</view>
				<view class="item">
					<view class="left">
						库存数量:
					</view>
					<view class="right">
						<view class="inputs">
							<input @blur="handleBlurNumber(goodsObj.goods_stock, '库存数量')" :disabled="dis" style="width: 200rpx;" type="text" v-model="goodsObj.goods_stock">
							<view style="flex: 1; overflow-x: scroll;margin-left: 10rpx;">
								{{goodsObj.goods_unit_name ? goodsObj.goods_unit_name.slice(goodsObj.goods_unit_name.indexOf('/')+1) : ''}}
								<text style="margin-left: 20rpx;">{{goodsObj.goods_unit_scale_count || goodsObj.goods_unit_scale_count == '0' ? '(' : ''}}{{isNaN(goodsObj.goods_unit_scale_count) ? '' : goodsObj.goods_unit_scale_count}}{{goodsObj.goods_unit_scale_count || goodsObj.goods_unit_scale_count == '0' ? '件' : ''}}</text>
								<text style="margin-left: 10rpx;" v-if="goodsObj.goods_stock % goodsObj.goods_unit_scale">{{goodsObj.goods_stock % goodsObj.goods_unit_scale}}{{goodsObj.goods_unit_name ? goodsObj.goods_unit_name.slice(goodsObj.goods_unit_name.indexOf('/')+1) : ''}}</text>
							    <text>{{goodsObj.goods_unit_scale_count || goodsObj.goods_unit_scale_count == '0' ? ')' : ''}}</text>
							</view>
						</view>
					</view>
				</view>
				<view class="item">
					<view class="left">
						预警数量:
					</view>
					<view class="right">
						<input @blur="handleBlurNumber(goodsObj.goods_stock_warning, '预警数量')" type="text" :disabled="dis" v-model="goodsObj.goods_stock_warning" border="none"
						placeholder="请输入预警数量" />
					</view>
				</view>
				<view class="item">
					<view class="left">
						是否开启库存预警:
					</view>
					<view class="right">
						<u-switch :disabled="dis" size="24" activeColor="#6cd12d" v-model="goodsObj.goods_stock_warning_status" :activeValue="1" :inactiveValue="0"></u-switch>
					</view>
				</view>
				<view class="item">
					<view class="left">
						商品详情:
					</view>
					<view class="right">
						<textarea :disabled="dis" confirmType="done" :autoHeight="true" border="none" v-model="goodsObj.goods_info" placeholder="请输入商品详情"></textarea>
					</view>
				</view>
				<view class="item">
					<view class="left">
						商品分类:
					</view>
					<view class="right">
						<input :disabled="dis" v-model="goodsObj.goods_category" border="none" placeholder="请选择分类" />
					</view>
				</view>
			    <view class="content_xiao">
			    	<view class="title">
			    		宝乡通小程序设置
			    	</view>
			    	<view class="item">
			    		<view class="left">
			    			小程序价(元):
			    		</view>
			    		<view class="right">
			    			<input @blur="handleBlurNumber(goodsObj.goods_web_price, '小程序价')" type="text" :disabled="dis" v-model="goodsObj.goods_web_price" border="none" placeholder="请输入小程序价" />
			    		</view>
			    	</view>
			    	<view class="item">
			    		<view class="left">
			    			是否展示价格:
			    		</view>
			    		<view class="right">
			    			<u-switch :disabled="dis" size="24" activeColor="#6cd12d" v-model="goodsObj.show_price" :activeValue="1" :inactiveValue="0"></u-switch>
			    		</view>
			    	</view>
			    	<view class="item">
			    		<view class="left">
			    			是否展示商品:
			    		</view>
			    		<view class="right">
			    			<u-switch :disabled="dis" size="24" activeColor="#6cd12d" v-model="goodsObj.show_in_shop" :activeValue="1" :inactiveValue="0"></u-switch>
			    		</view>
			    	</view>
			    </view>
				<view class="cell">
					<view class="title">
						商品图片
					</view>
					<bc-uploadImage :multiple="true" :deletable="!dis" :dis="dis" :maxCount="5" :imgList="fileList3" @uploadSuccess="uploadSuccess" @uploadDelete="uploadDelete"></bc-uploadImage>
					<view class="title">
						商品视频
					</view>
					<view class="video">
					    <bc-video :disShow="!dis" :disClose="!dis" :videoList="fileList4" @handleSus="uploadVideoSuccess" @handleDel="uploadVideoDelete"></bc-video>
					</view>
				</view>
				<view class="btn" @click="handleAdd" v-if="!dis">
					确认修改
				</view>
			</view>
			<view class="btn1" v-if="dis && isPermission">
				<view class="item" @click="handlePurchase">
					<view class="img">
						<image :lazy-load="true" src="/static/icons/icon4.png" mode=""></image>
					</view>
					<view class="text">
						进货
					</view>
				</view>
				<view class="item" @click="handleDel">
					<view class="img">
						<image :lazy-load="true" src="/static/icons/icon7.png" mode=""></image>
					</view>
					<view class="text">
						删除商品
					</view>
				</view>
				<view class="item" @click="handleBluetooth">
					<view class="img">
						<image :lazy-load="true" src="/static/icons/icon5.png" mode=""></image>
					</view>
					<view class="text">
						打印标签
					</view>
				</view>
			</view>
		</view>
		<view class="" v-show="false">
			{{Num}}
		</view>
		<u-picker v-if="isShowPop" keyName="warehouse_name" @cancel="showpicker = false" @confirm="handleConfirm1" :show="showpicker"
			:columns="[warehouseData]" :closeOnClickOverlay="true" @close="showpicker = false"></u-picker>
		<!-- <u-picker v-if="isShowPop" :show="showUnit" keyName="label" :columns="$store.state.specData" @cancel="showUnit = false" @confirm="handleConfirm3" :closeOnClickOverlay="true" @close="showUnit = false"></u-picker> -->
		<bc-picker v-if="isShowPop" :defaultIndex="pickerIndex2" cancelText="取消" keyName="label"
			 @cancel="showUnit = false" @confirm="handleConfirm3" :show="showUnit" :columns="$store.state.specData"
			@close="showUnit = false"></bc-picker>
		<bc-picker v-if="isShowPop" :defaultIndex="pickerIndex3" cancelText="修改单位" keyName="label"
			 @cancel="showAddUnit = true" @confirm="handleConfirm4" :show="showSpec" :columns="$store.state.unitData"
			@close="showSpec = false"></bc-picker>
	    <bc-addunit :showAddUnit="showAddUnit" @handleCloseAddUnit="showAddUnit = false" @handleDelUnit="handleDelUnit"></bc-addunit>
	</view>
</template>

<script defer>
	import { getKeyValue } from '@/api/user.js'
	import {
		editGoods,
		detailGoods,
		codeSearch,
		goodsSpecList
	} from '@/api/goods.js'
	import {
		warehouseList
	} from '@/api/warehouse.js'
	export default {
		data() {
			return {
				dis: true,
				warehouse_name: '',
				showpicker: false,
				fileList3: [],
				fileList4: [],
				// 导航栏高度
				navBarHeight: 82 + 11,
				goodsObj: {
					warehouse_id: "",
					goods_name: "",
					goods_image: "",
					goods_image_list: [],
					goods_code: "",
					goods_qrcode: "",
					goods_self_code: "",
					goods_pd_no: "",
					goods_code_type: "",
					goods_category: "",
					goods_info: "",
					goods_stock: "",
					goods_stock_warning_status: 0,
					goods_stock_warning: "",
					goods_sale_price: "",
					goods_web_price: "",
					goods_cost_price: "",
					status: "1",
					goods_category_code: '',
					goods_brand: '',
					goods_spec: '包/件',
					goods_unit: '',
					goods_unit_name: '毫升/包',
					goods_unit_scale: '',
					goods_unit_scale_count: '',
					show_price: 0,
					show_in_shop: 0,
					pesticide_cert_info: {},
					goods_supplier_list: []
				},
				showUnit: false,
				showSpec: false,
				columnsUnit: this.$store.state.specData,
				columnsSpec: this.$store.state.unitData,
				rules: {},
				warehouseData: [],
				goodsData: {},
				goodsId: '',
				isShowPop: false,
				isFocus: [false,false,false],
				closeEditData: {},
				value2: [],
 				showAddUnit: false,
				pickerIndex3: [0],
				pickerIndex2: [0],
				isPermission: true,
				GoodsSuggest: [],
 				showSuggest: false,
				specList: []
			};
		},
		computed: {
			Num() {
				let num = ''
				if(this.goodsObj.goods_stock && this.goodsObj.goods_unit_scale){
					this.goodsObj.goods_unit_scale_count = parseInt(Number(this.goodsObj.goods_stock) / Number(this.goodsObj.goods_unit_scale))
				}else if(!this.goodsObj.goods_stock){
					this.goodsObj.goods_unit_scale_count = ""
				}
				return num
			}
		},
		onLoad(options) {
			this.$nextTick(() =>{
				uni.hideLoading();
			})
			this.goodsId = options.id
			this.getDetail(this.goodsId)
			this.getUnitData()
		},
		onShow() {
			uni.$on('scancodedate', (data) => {
				if(this.dis) return
				this.handleScanData(data.code)
			})
		},
		onHide() {
			uni.$off('scancodedate')
			uni.createVideoContext('videoId').pause();
		},
		onUnload() {
			uni.$off('scancodedate')
			uni.createVideoContext('videoId').pause();
		},
		onReady(){
			this.isShowPop = true
		},
		methods: {
			updateDetail(){
				this.getDetail(this.goodsId)
			},
			handleClickSuggest(item){
 				this.goodsObj.goods_brand = item.goods_brand
 				this.goodsObj.goods_name = item.goods_name
 				if(this.fileList3.length > 0){
 					let Index = this.fileList3.findIndex(item1 => item1.url === item.goods_image)
 					if(Index === -1){
 						if(this.fileList3.length >= 5){
 							this.fileList3.splice(0,1,{url: item.goods_image})
 						}else{
 							this.fileList3.push({url: item.goods_image})
 						}
 						console.log(this.fileList3, 12333);
 					}
 				}else{
 					this.fileList3 = [{url: item.goods_image}]
 				}
 			},
			sendSelectSupplier(data){
				this.value2 = data
			},
			handleDelSupplier(index){
				if(this.dis) return
				this.value2.splice(index,1)
			},
			handleClick2() {
				if(this.dis) return
				uni.navigateTo({
					url: "/pages/goods/selectSupplier?selectSupplier=" + encodeURIComponent(JSON.stringify(this.value2))
				})
			},
			handleClick3() {
				uni.navigateTo({
					url: `/pages/goods/relevanceSpec?id=${this.goodsId}&wId=${this.goodsObj.warehouse_id}&wName=${this.warehouse_name}`
				})
			},
			handleBlurNumber(val, text){
				if(text === '售价'){
					this.goodsObj.goods_web_price = this.goodsObj.goods_sale_price
				}
				if(!val) return
				if(isNaN(Number(val))){
					uni.$u.toast(text + '值需为数字，请检查是否有误');
				}
			},
			handleFocus(index){
				this.isFocus[index-1] = true
			},
			handleBlur(index){
				this.isFocus[index-1] = false
			},
			handleEdit(){
				if(!this.isPermission) return
				this.dis = !this.dis
				let arr = []
				this.goodsData.goods_image_list.forEach(item =>{
					arr.push({url: item})
				})
				this.fileList3 = arr
				
				let arr1 = []
				this.goodsData.goods_video_list.forEach(item =>{
					arr1.push({url: item})
				})
				this.fileList4 = arr1
				if(this.dis){
					this.goodsObj = JSON.parse(JSON.stringify(this.closeEditData))
					this.value2 = JSON.parse(JSON.stringify(this.closeEditData)).goods_supplier_list
				}
			},
			handleClickInput() {
				if(this.dis) return
				this.getList()
				this.showpicker = true
			},
			handleConfirm1(e) {
				this.warehouse_name = e.value[0].warehouse_name || ''
				this.goodsObj.warehouse_id = e.value[0].warehouse_id || ''
				this.showpicker = false
			},
			handleConfirm3(e, index){
				this.pickerIndex2 = [index]
				this.showUnit = false
				this.goodsObj.goods_spec = e.label
			},
			handleConfirm4(e,index){
				this.pickerIndex3 = [index]
				this.showSpec = false
				this.goodsObj.goods_unit_name = e.label
				let Index = this.$store.state.specData.findIndex(item => item.label.slice(0,item.label.indexOf('/')) === e.label.slice(e.label.indexOf('/') + 1))
				this.goodsObj.goods_spec = this.$store.state.specData[Index].label
				this.pickerIndex2 = [Index]
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			uploadVideoSuccess(item){
				this.fileList4.push({
					url: item
				})
			},
			uploadVideoDelete(item){
				this.fileList4.splice(item, 1)
			},
			uploadSuccess(item){
				this.fileList3.push({
					url: item
				})
			},
			uploadDelete(item){
				this.fileList3.splice(item.index, 1)
			},
			handleAdd() {
				if (this.warehouse_name.trim() == '' || this.goodsObj.warehouse_id == '') {
					uni.$u.toast('请选择仓库');
					return
				}
				if (this.goodsObj.goods_name.trim() == '') {
					uni.$u.toast('请输入商品名称');
					return
				}
				if (!this.goodsObj.goods_unit) {
					uni.$u.toast('请填写商品单位')
					return
				}
				if (this.goodsObj.goods_unit && this.goodsObj.goods_unit <= 0) {
					uni.$u.toast('商品单位需大于零')
					return
				}
				if (!this.goodsObj.goods_unit_scale) {
					uni.$u.toast('请填写商品规格')
					return
				}
				if (this.goodsObj.goods_unit_scale && this.goodsObj.goods_unit_scale <= 0) {
					uni.$u.toast('商品规格需大于零')
					return
				}
				let arr = []
				this.fileList3.forEach(item =>{
					arr.push(item.url)
				})
				let arr1 = []
				this.fileList4.forEach(item =>{
					arr1.push(item.url)
				})
				this.goodsObj.goods_image = arr[0] ? arr[0] : ''
				this.goodsObj.goods_image_list = arr
				this.goodsObj.goods_video_list = arr1
				this.goodsObj.goods_id = this.goodsData.goods_id
				
				// 供应商处理
				if(this.value2.length > 0){
					this.goodsObj.goods_supplier_list = this.value2.map(item => item.supplier_id)
				}else{
					this.goodsObj.goods_supplier_list = []
				}
				editGoods(this.goodsObj).then(res => {
						uni.$u.toast('修改成功!');
						this.getDetail(this.goodsId)
						this.dis = true
						this.GoodsSuggest = []
						var pages = getCurrentPages();
						var prevPage = pages[pages.length - 2]; //上一个页面
						prevPage.$vm.sendValue('111'); // sendValue是A页面自定义的方法
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handlePurchase(){
				let arr = [{
					goods_name: this.goodsObj.goods_name,
					goods_id: this.goodsObj.goods_id,
					goods_count: 1,
					goods_price: this.goodsObj.goods_cost_price,
					goods_total_price: 1 * this.goodsObj.goods_cost_price,
					goods_image: this.goodsObj.goods_image,
					pesticide_cert_info : this.goodsObj.pesticide_cert_info ? this.goodsObj.pesticide_cert_info : ''
				}]
				uni.setStorageSync('goodsData', arr)
				this.pageSkipCheck(7, true, "/pages/home/purchase?btn=123")
			},
			handleDel(){
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							this.goodsObj.status = '0'
							this.goodsObj.goods_id = this.goodsData.goods_id
							this.goodsObj.goods_supplier_list = this.goodsObj.goods_supplier_list.map(item => item.supplier_id)
							editGoods(this.goodsObj).then(result => {
									uni.$u.toast('删除成功!');
									var pages = getCurrentPages();
									var prevPage = pages[pages.length - 2];
									prevPage.$vm.sendValue('111');
									setTimeout(() => {
										uni.navigateBack()
									}, 500)
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			getList() {
				warehouseList(this.params).then(res => {
					this.warehouseData = res.list
					// this.warehouse_name = this.warehouseData[0].warehouse_name
					// this.goodsObj.warehouse_id = this.warehouseData[0].warehouse_id
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getDetail(id){
				detailGoods({goods_id: id}).then(res =>{
					this.getSpecList(id) // 获取商品规格列表
					this.goodsData = res
					this.goodsObj.warehouse_id = this.goodsData.warehouse_id
					this.warehouse_name = this.goodsData.warehouse_name
					this.goodsObj.goods_name = this.goodsData.goods_name
					this.goodsObj.goods_id = this.goodsData.goods_id
					this.goodsObj.goods_image = this.goodsData.goods_image
					this.goodsObj.goods_image_list = this.goodsData.goods_image_list
					this.goodsObj.goods_code = this.goodsData.goods_code
					this.goodsObj.goods_qrcode = this.goodsData.goods_qrcode
					this.goodsObj.goods_self_code = this.goodsData.goods_self_code
					this.goodsObj.goods_pd_no = this.goodsData.goods_pd_no ? this.goodsData.goods_pd_no : ''
					this.goodsObj.goods_code_type = this.goodsData.goods_code_type
					this.goodsObj.goods_category = this.goodsData.goods_category
					this.goodsObj.goods_info = this.goodsData.goods_info
					this.goodsObj.goods_stock = this.goodsData.goods_stock
					this.goodsObj.goods_stock_warning_status = this.goodsData.goods_stock_warning_status
					this.goodsObj.goods_stock_warning = this.goodsData.goods_stock_warning
					this.goodsObj.goods_sale_price = this.goodsData.goods_sale_price
					this.goodsObj.goods_web_price = this.goodsData.goods_web_price
					this.goodsObj.goods_cost_price = this.goodsData.goods_cost_price
					this.goodsObj.goods_category_code = this.goodsData.goods_category_code 
					this.goodsObj.goods_brand = this.goodsData.goods_brand 
					this.goodsObj.goods_spec = this.goodsData.goods_spec ? this.goodsData.goods_spec.length === 1 ? '包/件' : this.goodsData.goods_spec : '包/件'
					this.goodsObj.goods_unit = this.goodsData.goods_unit ? this.goodsData.goods_unit : 0
					this.goodsObj.goods_unit_name = this.goodsData.goods_unit_name ? this.goodsData.goods_unit_name : '毫升/包'
					this.goodsObj.goods_unit_scale = this.goodsData.goods_unit_scale  ? this.goodsData.goods_unit_scale : 0
					this.goodsObj.goods_unit_scale_count = this.goodsData.goods_unit_scale_count ? this.goodsData.goods_unit_scale_count : 0
					this.goodsObj.show_price = this.goodsData.show_price
					this.goodsObj.show_in_shop = this.goodsData.show_in_shop
					this.goodsObj.pesticide_cert_info = this.goodsData.pesticide_cert_info ? this.goodsData.pesticide_cert_info : {}
					this.goodsObj.goods_supplier_list = this.goodsData.supplier_list
					this.goodsObj.brand_manager_id = this.goodsData.brand_manager
					this.value2 = this.goodsData.supplier_list
					// this.goodsObj.status = this.goodsData.status
					let arr = []
					this.goodsData.goods_image_list.forEach(item =>{
						arr.push({url: item})
					})
					this.fileList3 = arr
					let arr1 = []
					this.goodsData.goods_video_list.forEach(item =>{
						arr1.push({url: item})
					})
					this.fileList4 = arr1
					this.closeEditData = JSON.parse(JSON.stringify(this.goodsObj))
				}).catch(err => {
					uni.$u.toast(err.msg);
					if(err.msg === '暂无此权限'){
						this.isPermission = false
					}
				})
			},
			handleBluetooth() {
				if(!this.goodsData.goods_code && !this.goodsData.goods_self_code){
					uni.$u.toast('该商品编码为空，无法打印条码标签');
					return
				}
				// uni.navigateTo({
				// 	url: `/pages/bleConnect/bleConnect?goodsObj=` + encodeURIComponent(JSON.stringify(this.goodsData))
				// })
				let facilityInfo = uni.getStorageSync('DeviceInfo')
				console.log(facilityInfo, 123);
				if(facilityInfo.deviceModel === 'V2s_STCN'){
					uni.navigateTo({
						url: `/pages/bleConnect/sunmiPrintTsc?goodsObj=` + encodeURIComponent(JSON.stringify(this.goodsData))
					})
				}else{
					uni.navigateTo({
						url: `/pages/bleConnect/bleConnect?goodsObj=` + encodeURIComponent(JSON.stringify(this.goodsData))
					})
				}
			},
			handleScan(index) {
				uni.scanCode({
					success: (res) => {
						if(res.result){
							this.handleScanData(res.result,index)
						}
					},
					catch (e) {
						uni.$u.toast('扫码失败，请重试');
					}
				});
			},
			handleScanData(CODE,INDEX){
				let num2 = CODE.match(/\d+(\.\d+)?/g);
				let isFocus = this.isFocus.findIndex(item => item === true)
				codeSearch({
					goods_keyword: CODE
				}).then(res => {
					console.log(1234, res);
					this.GoodsSuggest = res[0].goods_suggest
					// 相机扫码
					// if(INDEX){
					// 	isFocus = INDEX - 1
					// }
					// 有输入款聚焦
					if(isFocus !== -1){
						this.handleChangeValue(isFocus,res[0])
					}else{
						// let num2 = CODE.match(/\d+(\.\d+)?/g);
						if(res[0].goods_code){
							this.goodsObj.goods_code = res[0].goods_code
						}else{
							if(num2[0].length == 32){
								this.goodsObj.goods_code = num2[0].substring(0,11);
							}else{
								this.goodsObj.goods_code = num2[0]
							}
						}
						
						if(res[0].goods_qrcode){
							this.goodsObj.goods_qrcode = res[0].goods_qrcode
						}else{
							if(num2[0].length == 32){
								this.goodsObj.goods_qrcode = num2[0].substring(0,11);
							}else{
								this.goodsObj.goods_qrcode = num2[0]
							}
						}
						
						if(res[0].goods_self_code){
							this.goodsObj.goods_self_code = res[0].goods_self_code
						}else{
							if(num2[0].length == 32){
								this.goodsObj.goods_self_code = num2[0].substring(0,11);
							}else{
								this.goodsObj.goods_self_code = num2[0]
							}
						}
						
						this.goodsObj.goods_name = res[0].goods_name ? res[0].goods_name : ''
						this.goodsObj.goods_company = res[0].goods_company ? res[0].goods_company : ''
						this.goodsObj.goods_category = res[0].goods_category ? res[0].goods_category : ''
						this.goodsObj.goods_image = res[0].goods_image ? res[0].goods_image : ''
						this.goodsObj.goods_info = res[0].goods_info ? res[0].goods_info : ''
						this.goodsObj.goods_pd_no = res[0].goods_pd_no ? res[0].goods_pd_no : ''
						this.goodsObj.status = res[0].status ? res[0].status : ''
						this.goodsObj.goods_category_code = res[0].goods_category_code ? res[0].goods_category_code : ''
						this.goodsObj.goods_brand = res[0].goods_brand ? res[0].goods_brand : ''
						this.goodsObj.goods_spec = res[0].goods_spec || '包/件'
						this.goodsObj.goods_unit = res[0].goods_unit ? res[0].goods_unit : ''
						this.goodsObj.goods_unit_name = res[0].goods_unit_name || '毫升/包'
						this.goodsObj.goods_unit_scale = res[0].goods_unit_scale || ''
						this.goodsObj.goods_unit_scale_count = res[0].goods_unit_scale_count || ''
						this.goodsObj.pesticide_cert_info = res[0].pesticide_cert_info
						
						// this.goodsObj.goods_cost_price = ''
						// this.goodsObj.goods_sale_price = ''
						// this.goodsObj.goods_unit = ''
						// this.goodsObj.goods_unit_scale = ''
						// this.goodsObj.goods_stock = ''
						// this.goodsObj.goods_stock_warning = ''
						// this.goodsObj.goods_web_price = ''
						// this.value2 = []
						if(res[0].goods_image){
							this.fileList3 = [{url: res[0].goods_image}]
						}else{
							this.fileList3 = []
						}
					}
				}).catch(err =>{
					// uni.$u.toast('暂无该商品信息');
					// let num2 = CODE.match(/\d+(\.\d+)?/g);
					if(num2[0].length == 32){
						// 通过相机扫码
						if(INDEX){
							if(INDEX === 1){
								this.goodsObj.goods_code = num2[0].substring(0,11);
							}else if(INDEX === 2){
								this.goodsObj.goods_qrcode = num2[0].substring(0,11);
							}else if(INDEX === 3){
								this.goodsObj.goods_self_code = num2[0].substring(0,11);
							}else{
								this.goodsObj.goods_code = num2[0].substring(0,11);
							}
						}else{
							// 有聚焦
							if(isFocus !== -1){
								this.handleChangeValue1(isFocus,num2[0].substring(0,11))
							}else{
								this.goodsObj.goods_code = num2[0].substring(0,11);
							}
						}
					}else{
						// 通过相机扫码
						if(INDEX){
							if(INDEX === 1){
								this.goodsObj.goods_code = num2[0]
							}else if(INDEX === 2){
								this.goodsObj.goods_qrcode = num2[0]
							}else if(INDEX === 3){
								this.goodsObj.goods_self_code = num2[0]
							}else{
								this.goodsObj.goods_code = num2[0]
							}
						}else{
							// 有聚焦
							if(isFocus !== -1){
								this.handleChangeValue1(isFocus,num2[0])
							}else{
								this.goodsObj.goods_code = num2[0]
							}
						}
						
					}
				})
			},
			handleChangeValue(index,data){
				if((index + 1) === 1){
					this.goodsObj.goods_code = data.goods_code
				}else if((index + 1) === 2){
					this.goodsObj.goods_qrcode = data.goods_qrcode
				}else if((index + 1) === 3){
					this.goodsObj.goods_self_code = data.goods_self_code
				}
			},
			handleChangeValue1(index,data){
				if((index + 1) === 1){
					this.goodsObj.goods_code = data
				}else if((index + 1) === 2){
					this.goodsObj.goods_qrcode = data
				}else if((index + 1) === 3){
					this.goodsObj.goods_self_code = data
				}
			},
			getUnitData(){
 				getKeyValue({key: 'unitData'}).then(res =>{
 					if(res.key === 'unitData'){
 						this.$store.commit('setUnitData2', JSON.parse(res.value))
 					}
 				}).catch(err =>{
 					uni.$u.toast(err.msg);
 				})
 			},
 			handleDelUnit(data){
 				let Index = data.findIndex(item => item.label === this.goodsObj.goods_unit_name)
 				if(Index !== -1){
 					this.pickerIndex3 = [0]
 					this.goodsObj.goods_unit_name = this.$store.state.unitData[0].label
					this.pickerIndex2 = [0]
					this.goodsObj.goods_spec = this.$store.state.specData[0].label
 				}
 			},
			getSpecList(id){
				goodsSpecList({
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 10000,
					main_goods_id: id,
					keyword: ""
				}).then(res => {
					this.specList = res
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		width: 100%;
		background-color: #f8f8f8;

		.content {
			padding: 0rpx 20rpx 20rpx 40rpx;
			width: 100%;
			background-color: #fff;
			box-sizing: border-box;
			border-top: 1rpx solid #f8f8f8;

			/deep/ .u-input__content {
				padding-left: 20rpx;
			}
            .form{
            	width: 100%;
            	.item{
            		padding: 20rpx 0rpx;
            		display: flex;
            		align-items: center;
            		width: 100%;
            		font-size: 25rpx;
            		border-bottom: 1rpx solid #eaebec;
            		.left{
            			width: 200rpx;
						.text{
 							width: 100%;
 							text-align: left;
 							font-size: 20rpx;
 							color: #666;
 						}
            		}
            		.right{
						position: relative;
            			flex: 1;
            			display: flex;
						justify-content: space-between;
            			input{
            				width: 100%;
            			}
            			textarea{
            				width: 100%;
            				font-size: 24rpx;
            			}
						.supplier{
							display: flex;
							flex-wrap: wrap;
							flex: 1;
							.supplier_view{
								display: flex;
								align-items: center;
								margin: 0rpx 20rpx 10rpx 0rpx;
								border-bottom: 1rpx dashed #cecece;
								font-size: 24rpx;
							}
						}
						.icon{
							width: 100rpx;
							height: auto;
							display: flex;
							justify-content: flex-end;
							align-items: center;
						}
						.pop{
 							padding: 20rpx;
 							box-sizing: border-box;
 							position: absolute;
 							left: -25%;
 							top: 50rpx;
 							width: 120%;
 							max-height: 500rpx;
 							background-color: #fff;
 							border: 1rpx solid #ccc;
 							z-index: 9999;
 							border-radius: 20rpx;
 							overflow-y: scroll;
 							.pop_item{
 								padding-bottom: 10rpx;
 								box-sizing: border-box;
 								margin-bottom: 10rpx;
 								font-size: 25rpx;
 								color: #666;
 								border-bottom: 1rpx solid #f8f8f8;
 								display: flex;
 								align-items: center;
 								justify-content: space-between;
 								font-size: 14px;
 								.pop_item_img{
 									image{
 										width: 100rpx;
 										height: 100rpx;
 										border-radius: 20rpx;
 									}
 								}
 								.pop_item_name{
 									margin-left: 20rpx;
 									flex: 1;
 									.pop_item_name_text{
 										display: flex;
 										view:nth-child(2){
 											flex: 1;
 											margin-left: 5rpx;
 										}
 									}
 								}
 							}
 						}
            		}
            	}
				.content_xiao{
					padding: 0rpx 20rpx;
					box-sizing: border-box;
				    width: 100%;
					background-color: #f8f8f8;
					.title{
						padding: 20rpx 20rpx 20rpx 0rpx;
						box-sizing: border-box;
						font-size: 26rpx;
						color: #ff8a02;
					}
				}
            }
			.cell {
				padding: 30rpx 30rpx 30rpx 0rpx;
				box-sizing: border-box;

				.title {
					margin-bottom: 30rpx;
					font-size: 26rpx;
				}
				.img{
					image{
						width: 140rpx;
						height: 140rpx;
					}
				}
				.video{
 					width: 100%;
 					display: flex;
 					align-items: center;
 					flex-wrap: wrap;
 					.video_item{
 						position: relative;
 						margin: 0rpx 16rpx 16rpx 0rpx;
 						width: 150rpx;
 						height: 150rpx;
 						background-color: #f2f2f2;
 						display: flex;
 						align-items: center;
 						justify-content: center;
 						flex-direction: column;
 						font-size: 12px;
 						color: #a6a7a9;
 						.delete{
 							position: absolute;
 							right: 0rpx;
 							top: 0rpx;
 						}
 					}
 				}
			}
			.cell1 {
				padding: 15rpx 15rpx 15rpx 0rpx;
				box-sizing: border-box;
				border-bottom: 1rpx solid #ededee;
			
				.title {
					margin-bottom: 10rpx;
					font-size: 26rpx;
				}
				.item{
					display: flex;
					align-items: center;
					justify-content: space-between;
					font-size: 24rpx;
					
					input{
						padding-left: 10rpx;
						border: 1rpx solid #ededee; 
						width: 80rpx;
						height: 60rpx !important;
						font-size: 24rpx;
						box-sizing: border-box;
					}
					input:nth-child(1){
						width: 200rpx;
					}
					.select{
						display: flex;
						align-items: center;
						width: 150rpx;
						border: 1rpx solid #ededee;
						input{
							width: 60%;
							height: 56rpx !important;
							border: none; 
						}
						view{
							display: flex;
							justify-content: center;
							width: 40%;
							height: 56rpx;
							background-color: #ededee;
						}
					}
				}
			}
			.cell2{
				padding: 15rpx 15rpx 15rpx 0rpx;
				box-sizing: border-box;
				border-bottom: 1rpx solid #ededee;
							
				.title {
					margin-bottom: 10rpx;
				}
				.item{
					display: flex;
					align-items: center;
					justify-content: space-between;
					font-size: 24rpx;
					
					input{
						padding-left: 10rpx;
						border: 1rpx solid #ededee; 
						height: 60rpx !important;
						width: 100rpx !important;
						font-size: 24rpx;
						box-sizing: border-box;
					}
				}
			}
			.inputs{
				display: flex;
				align-items: center;
				input{
					padding-left: 10rpx;
					height: 60rpx;
					font-size: 24rpx !important;
					border: 1rpx solid #ededee;
				}
				.select{
					display: flex;
					align-items: center;
					width: 300rpx;
					border: 1rpx solid #ededee;
					input{
						width: 60%;
						height: 56rpx !important;
						border: none; 
						font-size: 24rpx !important;
					}
					view{
						display: flex;
						justify-content: center;
						width: 40%;
						height: 56rpx;
						background-color: #ededee;
					}
				}
			}

			.btn {
				margin: 0 auto;
				margin-top: 30rpx;
				width: 90%;
				height: 80rpx;
				font-size: 26rpx;
				text-align: center;
				line-height: 80rpx;
				background-color: #6cd12d;
				color: #fff;
			}
			.btn1{
				margin-top: 20rpx;
				padding-top: 20rpx;
				width: 100%;
				display: flex;
				align-items: center;
				flex-wrap: wrap;
				background-color: #fff;
				border-top: 1rpx solid #f8f8f8;
				box-sizing: border-box;
				
				.item{
					margin: 0rpx 12rpx 20rpx 12rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					width: 29%;
					font-size: 26rpx;
					
					.img{
						image{
							width: 80rpx;
							height: 80rpx;
						}
					}
				}
			}
		}
		/deep/ .u-form-item__body__left__content__label{
			font-size: 25rpx;
		}
		/deep/ .uni-input-input{
			font-size: 24rpx;
		}
		/deep/ .input-placeholder{
		 	font-size: 24rpx;
		}
	}
</style>