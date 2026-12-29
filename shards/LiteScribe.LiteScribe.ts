export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://desktop.litescribe.ai/latest.yml',
		path: 'version',
	},
	urls: ['https://desktop.litescribe.ai/releases/{version}/LiteScribe-Setup-{version}.exe'],
});
