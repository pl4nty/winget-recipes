export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.snapmaker.com/snapmaker-luban',
		regex: /","softwareVersion":"v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://github.com/Snapmaker/Luban/releases/download/v{version}/Snapmaker-Luban-{version}-win-x64.exe',
		'https://snapmaker.oss-cn-beijing.aliyuncs.com/snapmaker.com/download/luban/Snapmaker-Luban-{version}-win-x64.exe',
	],
});
