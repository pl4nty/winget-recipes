export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.seqlens.app/v1/version',
		path: 'windows.latest.version',
	},
	urls: ['https://api.seqlens.app/v1/download/windows/{version}'],
});
