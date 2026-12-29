export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://mirror.zultys.biz/ZAC/',
		regex: /ZAC_x86-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://mirror.zultys.biz/ZAC/ZAC_x86-{version}.exe',
		'https://mirror.zultys.biz/ZAC/ZAC_x64-{version}.exe',
	],
});
