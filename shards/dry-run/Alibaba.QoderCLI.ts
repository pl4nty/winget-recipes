export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://qoder-ide.oss-accelerate.aliyuncs.com/qodercli/channels/manifest.json',
		path: 'latest',
	},
	urls: [
		'https://qoder-ide.oss-accelerate.aliyuncs.com/qodercli/releases/{version}/qodercli-windows-x64.zip',
		'https://qoder-ide.oss-accelerate.aliyuncs.com/qodercli/releases/{version}/qodercli-windows-arm64.zip',
	],
});
