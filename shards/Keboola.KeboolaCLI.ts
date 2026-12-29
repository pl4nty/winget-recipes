export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.keboola.com/product/overview',
		regex:
			/\d+c-\d+\.\d+\s*\d+-\d+\.\d+\s*\d+\.\d+-\d+\.\d+\s*\d+\.\d+H\d+c\d+-\d+\.\d+-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://cli-dist.keboola.com/msi/keboola-cli_{version}.0_windows_amd64.msi'],
});
