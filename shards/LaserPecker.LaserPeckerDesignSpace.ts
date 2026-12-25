export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://us.laserpecker.net/pages/software',
		regex:
			/https:\/\/laserpecker\-prod\.oss\-cn\-hongkong\.aliyuncs\.com\/apply\/software\/pc\/LaserPecker\-Design\-Space\-Windows\-(\d+(?:\.\d+)+)\.exe\?t=2/i,
	},
	urls: [
		'https://laserpecker-prod.oss-cn-hongkong.aliyuncs.com/apply/software/pc/LaserPecker-Design-Space-Windows-{version}.exe?t=2',
	],
});
