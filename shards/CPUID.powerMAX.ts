export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cpuid.com/softwares/powermax.html',
		regex: /powermax_(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://download.cpuid.com/powermax/powermax_{version}_setup.exe'],
});
