export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://utalk.com/download?os_version=windows32',
		'https://utalk.com/download?os_version=windows64',
	],
});
