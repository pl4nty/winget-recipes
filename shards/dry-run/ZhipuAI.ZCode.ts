export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://zcode.z.ai/en',
		regex: /ZCode-(\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: [
		'https://cdn-zcode.z.ai/zcode/electron/releases/{version}/windows-x64/ZCode-{version}-win-x64.exe',
		'https://cdn-zcode.z.ai/zcode/electron/releases/{version}/windows-arm64/ZCode-{version}-win-arm64.exe',
	],
});
