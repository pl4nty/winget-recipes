export default defineShard({
	strategy: 'json',
	version: {
		source: 'product',
	},
	json: {
		url: 'https://remote-config.gog.com/components/webinstaller?component_version=2.0.0',
		path: 'content.osx.downloadLink',
	},
	urls: ['content.osx.downloadLink'],
});
