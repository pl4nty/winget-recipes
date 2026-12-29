export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://releases.herdr.dev/core/latest.json',
		path: 'version',
	},
	urls: ['https://releases.herdr.dev/core/{version}/herdr-core-windows-x86_64.zip'],
});
