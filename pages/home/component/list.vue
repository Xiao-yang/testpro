<template>
	<view class="boxs">
		<view class="goods_info" v-for="(item,index) in list" :key="index" :style="{backgroundColor: item.package_id ? '#fff' : '#fff'}">
			<view class="img">
				<view class="package bc-line-2" v-if="item.package_id">
					{{item.package_name}}
				</view>
				<image v-if="item.goods_image" :src="item.goods_image" style="width: 160rpx;height: 160rpx;" :lazy-load="true" mode="aspectFill"></image>
				<image v-else src="/static/images/status/noimg.png" style="width: 160rpx;height: 160rpx;" :lazy-load="true" mode="aspectFill"></image>
			</view>
			<view class="info">
				<view class="name bc-line-2">
					{{item.goods_brand ? (item.goods_brand + '-') : ''}}
					{{item.goods_name}}
					{{item.goods_unit ? ('-' + item.goods_unit + item.goods_unit_name) : ''}}
				</view>
				<view class="price">
					<view>价格:</view>
					<input style="flex: 1;margin-left: 20rpx;" @input="handleInput1(index)" type="number" v-model="item.goods_price" />
				</view>
				<view class="price" v-if="type !== 'purchase' && !isEdit">
					<view>积分:</view>
					<input style="flex: 1;margin-left: 20rpx;" @input="handleInput3(index)" type="number" v-model="item.goods_credit" />
				</view>
				<view class="price">
					<text>数量{{item.goods_unit_name ? '(' + item.goods_unit_name.slice(item.goods_unit_name.indexOf('/')+1) + ')' : ''}}:</text>
					<u-number-box :disabledInput="item.package_id ? true : false" :step="item.package_id ? item.count : 1" :min="item.package_id ? item.count : 1" integer color="#666" bgColor="#f7f8fa" iconStyle="color: #ccc" type="number" v-model="item.goods_count" @input="handleInput2(index,item)"></u-number-box>
				</view>
				<view class="price">
					<text style="margin-right: 20rpx;">总价(元): </text>
					<text style="padding-left: 10rpx;">{{item.goods_total_price}}</text>
				</view>
				<view class="price">
					<text v-if="item.pesticide_cert_info && item.pesticide_cert_info.ban_status" @click.stop="handleClick(item.pesticide_cert_info.ban_info)"
					style="margin-right: 20rpx;background: red;color: #fff;padding: 5rpx 10rpx;font-size: 24rpx;">禁止使用</text>
					<text  v-if="item.pesticide_cert_info && item.pesticide_cert_info.limit_status" @click.stop="handleClick(item.pesticide_cert_info.limit_info)"
					style="margin-right: 20rpx;background: red;color: #fff;padding: 5rpx 10rpx;font-size: 24rpx;">限制使用</text>
				</view>
				<view class="price" style="width: 100%; flex-direction: column; justify-content: flex-start;align-items: flex-start;"
				 v-if="type === 'sales' && item.pesticide_cert_info.indication_weights && item.pesticide_cert_info.indication_weights.length> 0 && !isEdit">
					<view style="">施用作物或场地: </view>
					<view style="">
						<view class="check">
							<view class="check_item" v-for="(check,index1) in item.pesticide_cert_info.indication_weights"
						        :key="index1">
								<view class="check_icon" @click="handleCheck(index,index1,1)">
									<u-icon name="checkmark-circle-fill" :color="check.checked ? '#13aae3' : '#909399'" size="40rpx"></u-icon>
								</view>
								<view class="check_value">
									<textarea confirmType="done" :autoHeight="true" border="none" v-model="check.crop"></textarea>
								</view>
							</view>
						</view>
					</view>
				</view>
				<view class="price" style="width: 100%; flex-direction: column; justify-content: flex-start;align-items: flex-start;"
				 v-if="type === 'sales' && item.pesticide_cert_info.indication_weights && item.pesticide_cert_info.indication_weights.length> 0 && isEdit">
					<view style="" v-if="item.goods_crop1 || !item.goods_crop1 && !item.goods_status">施用作物或场地: </view>
					<view style="">
						<view class="check" v-if="item.goods_crop1">
							<view class="check_item">
								<view class="check_icon">
									<u-icon name="checkmark-circle-fill" color="#13aae3" size="40rpx"></u-icon>
								</view>
								<view class="check_value">
									<textarea style="width: 300rpx;" confirmType="done" :autoHeight="true" border="none" v-model="item.goods_crop"></textarea>
								</view>
							</view>
						</view>
						<view class="check" v-if="!item.goods_crop1 && !item.goods_status">
							<view class="check_item" v-for="(check,index1) in item.pesticide_cert_info.indication_weights"
						        :key="index1">
								<view class="check_icon" @click="handleCheck(index,index1)">
									<u-icon name="checkmark-circle-fill" :color="check.checked ? '#13aae3' : '#909399'" size="40rpx"></u-icon>
								</view>
								<view class="check_value">
									<textarea confirmType="done" :autoHeight="true" border="none" v-model="check.crop"></textarea>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="del" @click="handleDel(index)">
				<u-icon name="close-circle" color="red" size="40rpx"></u-icon>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			list: {
				type: Array,
				default: []
			},
			type: {
				type: String,
				default: 'purchase'
			},
			isEdit: {
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				checkboxValue1: []
			}
		},
		methods: {
			handleInput1(index){
				this.$emit('handleInput1',index)
			},
			handleInput2(index, item){
				console.log(index, item, 123);
				this.$emit('handleInput2',index)
			},
			handleInput3(index){
				this.$emit('handleInput3',index)
			},
			handleDel(index){
				this.$emit('handleDel',index)
			},
			checkboxChange(e,index){
				this.$emit('changeValue', e, index)
			},
			handleClick(text){
				this.$emit('showTip', text)
			},
			handleCheck(index1,index2,index3){
				this.list[index1].pesticide_cert_info.indication_weights[index2].checked = !this.list[index1].pesticide_cert_info.indication_weights[index2].checked
				this.$forceUpdate()
			}
		}
	}
</script>

<style lang="scss" scoped>
    .boxs{
		.goods_info {
			padding: 10rpx;
			margin-bottom: 10rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			width: 100%;
			border-bottom: 1rpx solid #f8f8f8;
			box-sizing: border-box;
		
			.img {
				margin-right: 20rpx;
		
				image {
					width: 160rpx;
					height: 160rpx;
					border-radius: 10rpx;
				}
				.package{
					width: 160rpx;
					font-size: 24rpx;
					color: red;
				}
			}
		
			.info {
				display: flex;
				flex-direction: column;
				justify-content: space-between;
				flex: 1;
				// height: 180rpx;
				font-size: 26rpx;
		
				.price {
					display: flex;
					align-items: center;
					margin-bottom: 4rpx;
		
					input {
						padding: 5rpx 10rpx;
						border: 1rpx solid #ccc;
						height: 45rpx;
						box-sizing: border-box;
						font-size: 24rpx;
						color: #666;
						border-radius: 6rpx;
					}
		
					text {
						margin-right: 20rpx;
					}
					.check{
						display: flex;
						flex-wrap: wrap;
						.check_item{
							display: flex;
							align-items: center;
							width: 50%;
							.check_value{
								width: 100%;
								textarea{
									width: 300rpx;
									font-size: 24rpx;
								}
							}
						}
					}
				}
			}
		
			.del {
				display: flex;
				justify-content: center;
				width: 80rpx;
			}
		}
	}
</style>
