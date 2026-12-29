export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.keboola.com',
		regex: /-hover:gap-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://cli-dist.keboola.com/keboola-cli2/v{version}.0/keboola-cli2_{version}.0_windows_amd64.zip',
	],
});
