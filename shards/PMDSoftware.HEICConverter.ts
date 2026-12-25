export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://heic-converters.com/api/download?force=1'],
		regex: /HEICConverter-(\d+(?:\.\d+)+)\.msi/i,
		method: 'head',
	},
	urls: ['https://heic-converters.com/downloads/HEICConverter-{version}.msi'],
});
