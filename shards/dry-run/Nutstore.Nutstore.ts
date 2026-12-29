export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://help.jianguoyun.com/?p=1415',
		regex: /（WPF(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://pkg-cdn.jianguoyun.com/static/exe/installer/{version}/NutstoreWindowsWPF_Full_{version}.exe',
		'https://pkg-cdn.jianguoyun.com/static/exe/installer/{version}/NutstoreWindowsWPF_Full_{version}_ARM64.exe',
	],
});
