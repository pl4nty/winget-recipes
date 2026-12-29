export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://datalust.co/download',
		regex: /Seq-(\d+(?:[._]\d+)+)\.msi/i,
	},
	urls: ['https://dl.datalust.co/{version}/win-x64/Seq-{version}.msi'],
});
