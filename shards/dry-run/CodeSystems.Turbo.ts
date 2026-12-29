export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://turbo.net/download',
		regex: /turbo-client-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://start-c.turbo.net/layers/setup/{version}/turbo-client-{version}.exe',
		'https://start-c.turbo.net/layers/setup/{version}/turbo-client-{version}.msi',
	],
});
