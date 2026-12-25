export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://kamilszymborski.github.io/WindowCenteringHelper-SE.exe',
		'https://kamilszymborski.github.io/WindowCenteringHelper-SE.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://kamilszymborski.github.io/WindowCenteringHelper-SE.exe',
		header: 'etag',
	},
	replace: true,
});
