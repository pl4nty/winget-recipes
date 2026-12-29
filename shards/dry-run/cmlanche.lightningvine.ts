export default defineShard({
	strategy: 'page-match',
	version: ({ version }) => `${version}+${version.replaceAll('.', '')}`,
	pageMatch: {
		url: 'https://sdt.zishu.life/appcast.xml',
		regex: /sdt-(\d+(?:[._]\d+)+)-windows-installer\.exe/i,
	},
	urls: [
		'https://sdt-1314690352.cos.ap-nanjing.myqcloud.com/{version}/sdt-{version}-windows-installer.exe',
	],
});
