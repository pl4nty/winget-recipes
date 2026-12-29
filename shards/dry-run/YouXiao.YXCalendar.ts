export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://static.youxiao.cn/yxcalendar/yxcalendar_latest.exe'],
});
