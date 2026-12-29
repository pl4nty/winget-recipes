export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://sr-releases.thelevel.ai/versions/sorted',
		path: 'items.0.name',
	},
	urls: [
		'https://sr-releases.thelevel.ai/download/flavor/default/{version}/windows_64?filetype=.msi&installerType=systemWide',
	],
});
