export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://cubox-official-resource.s3.us-west-1.amazonaws.com/desktop/update.json',
		path: 'version',
	},
	urls: [
		'https://update.cubox.cc/desktop/v{version}/Cubox_{version}_x64_en-US.msi.zip',
		'https://update.cubox.pro/v{version}/Cubox_{version}_x64_zh-CN.msi.zip',
	],
});
