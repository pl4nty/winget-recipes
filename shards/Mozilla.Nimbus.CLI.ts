export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://archive.mozilla.org/pub/app-services/releases/',
		regex: /\/pub\/app-services\/releases\/(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://archive.mozilla.org/pub/app-services/releases/{version}/nimbus-cli-x86_64-pc-windows-gnu.zip',
	],
});
