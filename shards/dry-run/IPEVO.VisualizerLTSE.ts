export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://us.ipevo.com/pages/visualizer-ltse-download',
		regex: /Windows\/Visualizer_LTSE_v(\d+(?:\.\d+)+)\.msi\.zip/i,
	},
	urls: [
		'https://ipevo-api-cms.s3-us-west-1.amazonaws.com/software/visualizer-ltse/download/Windows/Visualizer_LTSE_v{version}.msi.zip',
	],
});
