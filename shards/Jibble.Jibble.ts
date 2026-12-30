export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://files.jibble.io/desktop/windows/prod/version.json',
		path: 'version',
	},
	urls: ['https://files.jibble.io/desktop/{version}/install.msi'],
});
