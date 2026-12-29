export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.yuanfudaoschool.com/info/download',
		regex: /app\/yuanfudao-student-(\d+(?:\.\d+)+)\.764-installer-ia32\.exe/i,
	},
	urls: [
		'https://apphub.fbcontent.cn/ape-gallery/app/yuanfudao-student-{version}.764-installer-ia32.exe',
		'https://apphub.fbcontent.cn/ape-gallery/app/yuanfudao-student-{version}.763-installer-x64.exe',
	],
});
