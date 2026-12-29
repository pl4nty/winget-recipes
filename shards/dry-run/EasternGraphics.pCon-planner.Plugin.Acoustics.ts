export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://download-center.pcon-solutions.com/index.php?rest_route=/wp/v2/posts/1082',
		regex: /X3G-Acoustics_(\d+(?:[._]\d+)+)_setup\.zip/i,
	},
	urls: [
		'https://downloads.pcon-solutions.com/pCon/plannerPlugins/Acoustics/{version}/X3G-Acoustics_{version}_setup.zip',
	],
});
