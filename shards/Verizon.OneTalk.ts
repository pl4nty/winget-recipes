export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://v4b.verizonwireless.com/onetalk/windows_download.html',
		regex: /One_Talk-(\d+(?:\.\d+)+)-win64\.msi/i,
	},
	urls: ['https://v4b.verizonwireless.com/onetalk/One_Talk-{version}-win64.msi'],
});
