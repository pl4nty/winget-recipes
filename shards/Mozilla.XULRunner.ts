export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://archive.mozilla.org/pub/xulrunner/releases/',
		regex: /\/pub\/xulrunner\/releases\/(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://archive.mozilla.org/pub/xulrunner/releases/{version}/runtimes/xulrunner-{version}.en-US.win32.zip',
	],
});
