export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://api.apifox.cn/api/v1/configs/client-updates/2.6.43/win64/latest.yml',
		regex: /(?:^|\n)version: ([\d.]+)/i,
	},
	urls: ['https://file-assets.apifox.com/download/{version}/Apifox-{version}.exe'],
});
