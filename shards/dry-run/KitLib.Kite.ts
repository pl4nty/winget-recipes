export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://kite.kitlib.cn/',
		regex: /kite_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: ['https://kite.kitlib.cn/app/v{version}/kite_{version}_x64-setup.exe'],
});
