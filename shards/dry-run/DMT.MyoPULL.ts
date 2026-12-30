export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dmt.dk/software-downloads.html',
		regex: /uploads\/(?<path>[\d\/]+)\/myopull_v(?<version>\d+(?:\.\d+)+)_installer\.msi/,
	},
	urls: ['https://www.dmt.dk/uploads/{captures.path}/myopull_v{version}_installer.msi'],
});
