export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://download-center.pcon-solutions.com/?feed=rss2&cat=20',
		regex: /p-bk_(\d+(?:[._]\d+)+)_Installer\.zip/i,
	},
	urls: [
		'https://downloads.pcon-solutions.com/pCon/basket/release/{version}/p-bk_{version}_Installer.zip',
	],
});
