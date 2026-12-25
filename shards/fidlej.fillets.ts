export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'fillets',
		file: 'fillets-ng-all-win32-{version}.zip',
	},
	urls: ['https://prdownloads.sourceforge.net/fillets/fillets-ng-all-win32-{version}.zip?download'],
});
