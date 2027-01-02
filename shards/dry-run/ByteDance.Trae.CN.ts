export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.trae.ai/icube/api/v1/native/version/trae/cn/latest',
		path: 'data.manifest.win32.versions.0.version',
	},
	urls: ['data.manifest.win32.download.2.x64', 'data.manifest.win32.download.0.x64'],
});
