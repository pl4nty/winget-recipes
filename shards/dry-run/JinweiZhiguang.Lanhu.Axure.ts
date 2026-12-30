export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://lanhuapp.com/api/project/app_version?apptype=lanhu_axure_windows&source_type=sass&only_version=true',
		path: 'result.version',
	},
	urls: [
		'https://lanhustatic.oss-cn-beijing.aliyuncs.com/Axure/蓝湖%20Axure%20Setup%20{version}.exe',
	],
});
