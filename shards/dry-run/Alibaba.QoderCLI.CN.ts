export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://static.qoder.com.cn/qoder-cli-cn/channels/manifest.json',
		path: 'latest',
	},
	urls: [
		'https://static.qoder.com.cn/qoder-cli-cn/releases/{version}/qoderclicn-windows-x64.zip',
		'https://static.qoder.com.cn/qoder-cli-cn/releases/{version}/qoderclicn-windows-arm64.zip',
	],
});
