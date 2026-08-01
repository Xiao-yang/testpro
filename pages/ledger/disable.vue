<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="禁限用农药名录" :showBack="true"></bc-title>
		<view class="box_item">
			<view class="title">
				一、禁止（停止）使用的农药（52种）
			</view>
			<view class="content">
				六六六、滴滴涕、毒杀芬、二溴氯丙烷、杀虫脒、
				二溴乙烷、除草醚、艾氏剂、狄氏剂、汞制剂、砷类、
				铅类、敌枯双、氟乙酰胺、甘氟、毒鼠强、氟乙酸钠、
				毒鼠硅、甲胺磷、对硫磷、甲基对硫磷、久效磷、磷胺、
				苯线磷、地虫硫磷、甲基硫环磷、磷化钙、磷化镁、
				磷化锌、硫线磷、蝇毒磷、治螟磷、特丁硫磷、氯磺隆、
				胺苯磺隆、甲磺隆、福美胂、福美甲胂、三氯杀螨醇、
				林丹、硫丹、氟虫胺、杀扑磷、百草枯、灭蚁灵、氯丹、
				2,4-滴丁酯、甲拌磷、甲基异柳磷、水胺硫磷、灭线磷、溴甲烷
			</view>
			<view class="title">
				二、在部分范围禁止使用的农药（16种） 
			</view>
			<view class="table">
				<uni-table border stripe emptyText="暂无更多数据" >
					<uni-tr>
						<uni-th align="center">通用名 </uni-th>
						<uni-th align="center">禁止使用范围 </uni-th>
					</uni-tr>
					<!-- 表格数据行 -->
					<uni-tr v-for="(item, index) in tableData" :key="index">
						<uni-td>{{item.name}}</uni-td>
						<uni-td>{{item.text}}</uni-td>
					</uni-tr>
				</uni-table>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				tableData:[
					{
						name: '氧乐果、灭多威、涕灭威',
						text: '禁止在蔬菜、瓜果、茶叶、菌类、中草药材上使用，禁止用于防治卫生害虫，禁止用于水生植物的病虫害防治'
					},
					{
						name: '克百威 ',
						text: '禁止在蔬菜、瓜果、茶叶、菌类、中草药材、甘蔗上使用，禁止用于防治卫生害虫，禁止用于水生植物的病虫害防治'
					},
					{
						name: '内吸磷、硫环磷、氯唑磷 ',
						text: '禁止在蔬菜、瓜果、茶叶、中草药材上使用 '
					},
					{
						name: '乙酰甲胺磷、丁硫克百威、乐果 ',
						text: '禁止在蔬菜、瓜果、茶叶、菌类和中草药材上使用 '
					},
					{
						name: '毒死蜱、三唑磷 ',
						text: '禁止在蔬菜上使用 '
					},
					{
						name: '丁酰肼（比久） ',
						text: '禁止在花生上使用 '
					},
					{
						name: '氰戊菊酯 ',
						text: '禁止在茶叶上使用 '
					},
					{
						name: '氟虫腈 ',
						text: '禁止在所有农作物上使用（玉米等部分旱田种子包衣除外） '
					},
					{
						name: '氟苯虫酰胺 ',
						text: '禁止在水稻上使用 '
					}
				]
			}
		},
		methods: {

		}
	}
</script>

<style lang="scss" scoped>
	.box {
		padding: 60rpx 20rpx 100rpx 20rpx;
		width: 100%;
		height: 100%;
		background-color: #60bdcf;
		overflow-y: scroll;
		box-sizing: border-box;
		
		.box_item{
			background-color: #bbe2f3;
			border-radius: 30rpx;
			.title{
				    width: 100%;
				    font-weight: 600;
				    padding: 20rpx;
					box-sizing: border-box;
					font-size: 28rpx;
			}
			.content{
				    width: 100%;
				    padding: 0rpx 20rpx 20rpx 20rpx;
				    // background-color: aliceblue;
				    border-radius: 25rpx;
				    font-size: 28rpx;
				    line-height: 48rpx;
					color: #333;
					box-sizing: border-box;
			}
			.table{
				padding: 0rpx 20rpx 20rpx 20rpx;
				box-sizing: border-box;
			}
		}
	}
</style>
