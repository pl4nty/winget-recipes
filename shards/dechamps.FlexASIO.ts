export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dechamps',
		repo: 'FlexASIO',
		tagRegex: /^flexasio-/,
	},
	urls: [
		'https://github.com/dechamps/FlexASIO/releases/download/{github.rawTag}/FlexASIO-{version}.exe',
	],
});
