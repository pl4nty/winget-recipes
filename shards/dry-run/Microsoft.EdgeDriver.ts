export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://developer.microsoft.com/en-us/microsoft-edge/tools/webdriver/',
		regex: /(\d+(?:\.\d+)+)\/edgedriver_win32\.zip/i,
	},
	urls: [
		'https://msedgedriver.microsoft.com/{version}/edgedriver_win32.zip',
		'https://msedgedriver.microsoft.com/{version}/edgedriver_win64.zip',
		'https://msedgedriver.microsoft.com/{version}/edgedriver_arm64.zip',
	],
});
