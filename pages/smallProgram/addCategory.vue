<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="isEdit? '编辑' : '添加'" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="cell">
				<view class="form">
					<view class="item bc-must-form">
						<view class="left">
							分类名称:
						</view>
						<view class="right">
							<input v-model="categoryObj.name" border="none" placeholder="请输入分类名称" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							分类描述:
						</view>
						<view class="right">
							<input v-model="categoryObj.desc" border="none" placeholder="请输入分类描述" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							分类优先级:
						</view>
						<view class="right">
							<input type="number" v-model="categoryObj.priority" border="none"
							placeholder="请输入分类优先级" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							分类备注:
						</view>
						<view class="right">
							<textarea :autoHeight="true" confirmType="done" v-model="categoryObj.note" border="none"
							placeholder="请输入分类备注"></textarea>
						</view>
					</view>
					<view class="item">
						<view class="left">
							分类图片:
						</view>
						<view class="right">
							<bc-uploadImage :maxCount="1" :imgList="fileList3" @uploadSuccess="afterRead" @uploadDelete="deletePic"></bc-uploadImage>
						</view>
					</view>
				</view>
				<!-- <u--form labelPosition="left" :model="categoryObj" :rules="rules" ref="uForm" labelAlign="left">
					<u-form-item :required="true" labelWidth="185rpx" label="分类名称:" prop="categoryObj.name"
						borderBottom ref="item1">
						<u--input v-model="categoryObj.name" border="none" placeholder="请输入分类名称"></u--input>
					</u-form-item>
					<u-form-item labelWidth="185rpx" label="分类描述:" prop="categoryObj.desc" borderBottom
						ref="item1">
						<u--input v-model="categoryObj.desc" border="none" placeholder="请输入分类描述"></u--input>
					</u-form-item>
					<u-form-item labelWidth="185rpx" label="分类优先级:" prop="categoryObj.priority" borderBottom ref="item1">
						<u--input type="number" v-model="categoryObj.priority" border="none"
							placeholder="请输入分类优先级"></u--input>
					</u-form-item>
					<u-form-item labelWidth="185rpx" label="分类备注:" prop="categoryObj.note" borderBottom ref="item1">
						<u--input v-model="categoryObj.note" border="none"
							placeholder="请输入分类备注"></u--input>
					</u-form-item>
					<u-form-item labelWidth="185rpx" label="分类图片:" prop="categoryObj.image" borderBottom ref="item1">
						<u-upload :fileList="fileList3" @afterRead="afterRead" @delete="deletePic" name="3" multiple
							:maxCount="1" :previewFullImage="true"></u-upload>
					</u-form-item>
				</u--form> -->
			</view>
			<view class="btn">
				<view class="" @click="handleAdd">
					确认{{isEdit? '修改' : '添加'}}
				</view>
				<view v-if="isEdit" class="" style="background-color: #e44d44;" @click="handleDel">
					删除
				</view>
			</view>
		</view>
		<bc-area v-model="show" @confirm="confirm" :default-value="defaultValue"></bc-area>
	</view>
</template>

<script defer>
	import {
		miniShopCategoryCreate,
		miniShopCategoryUpdate,
		miniShopCategoryDelete,
		miniShopCategoryDetail
	} from '@/api/smallProgram.js'
	export default {
		data() {
			return {
				show: false,
				defaultValue: [],
				addressValue: '',
				// 导航栏高度
				navBarHeight: 90,
				categoryObj: {
					name: "",
					image: "",
					desc: "",
					priority: "",
					note: ""
				},
				rules: {},
				fileList3: [],
				isEdit: false,
				type: '',
				ID: ''
			};
		},
		onLoad(options) {
			// 编辑
			if (options.id) {
				this.isEdit = true
				this.ID = options.id
				this.getDetail(this.ID)
			}
			if (options.type) {
				this.type = options.type
			}
		},
		methods: {
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleGo() {
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse")
			},
			afterRead(item) {
				this.fileList3.push({
					url: item
				})
			},
			deletePic(event) {
				this.fileList3.splice(event.index, 1)
			},
			confirm(val) {
				this.addressValue = val.map(item => {
					return item.name
				}).join('/')
				this.categoryObj.province = val[0].name
				this.categoryObj.city = val[1].name
				this.categoryObj.area = val[2].name
				this.show = false
			},
			handleShow() {
				this.show = !this.show
			},
			handleAdd() {
				if (this.categoryObj.name.trim() == '') {
					uni.$u.toast('请输入分类名称');
					return
				}
				this.categoryObj.image = this.fileList3[0] ? this.fileList3[0].url : ''
				console.log(this.categoryObj);
				if (this.isEdit) {
					this.categoryObj.category_id = this.ID
					miniShopCategoryUpdate(this.categoryObj).then(res => {
						uni.$u.toast('修改成功!');
						setTimeout(()=>{
							var pages = getCurrentPages();
							var prevPage = pages[pages.length - 2]; //上一个页面
							prevPage.$vm.sendValue('123'); // sendValue是A页面自定义的方法
							uni.navigateBack()
						},500)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				} else {
					miniShopCategoryCreate(this.categoryObj).then(res => {
						uni.$u.toast('新增成功!');
						setTimeout(()=>{
							var pages = getCurrentPages();
							var prevPage = pages[pages.length - 2]; //上一个页面
							prevPage.$vm.sendValue('123'); // sendValue是A页面自定义的方法
							uni.navigateBack()
						},500)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
			},
			handleDel() {
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							miniShopCategoryDelete({category_id: this.ID}).then(res => {
								uni.$u.toast('删除成功!');
								setTimeout(() => {
									var pages = getCurrentPages();
									var prevPage = pages[pages.length - 2]; //上一个页面
									prevPage.$vm.sendValue('123'); // sendValue是A页面自定义的方法
									uni.navigateBack()
								}, 500)
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			getDetail(id) {
				miniShopCategoryDetail({
					category_id: id
				}).then(res => {
					this.fileList3 = []
					this.categoryObj.name = res.name
					this.categoryObj.desc = res.desc
					this.categoryObj.priority = res.priority
					this.categoryObj.note = res.note
					if (res.image) {
						this.fileList3.push({
							url: res.image
						})
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100%;
		background-color: #f8f8f8;

		.content {
			.cell {
				padding: 0rpx 20rpx 200rpx 40rpx;
				background-color: #fff;
				box-sizing: border-box;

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
						}
						.right{
							flex: 1;
							display: flex;
							input{
								width: 100%;
							}
							textarea{
								width: 100%;
								font-size: 24rpx;
							}
						}
					}
				}
			}

			.btn {
				position: fixed;
				left: 50%;
				bottom: 100rpx;
				transform: translate(-50%, 0);
				padding: 0rpx 40rpx;
				width: 100%;
				box-sizing: border-box;

				view {
					margin-bottom: 20rpx;
					width: 100%;
					height: 80rpx;
					background-color: #6cd12d;
					border-radius: 10rpx;
					font-size: 26rpx;
					text-align: center;
					line-height: 80rpx;
					color: #fff;
				}
			}
		}
	}

	/deep/ .u-form-item__body__left__content__label {
		font-size: 25rpx;
	}

	/deep/ .uni-input-input {
		font-size: 24rpx;
	}

	/deep/ .input-placeholder {
		font-size: 24rpx;
	}
</style>