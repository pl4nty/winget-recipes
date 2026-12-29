export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'olalie',
		repo: 'tapmap',
	},
	urls: [
		'https://github.com/olalie/tapmap/releases/download/v{version}/TapMap-{version}-windows-x64-Setup.exe',
	],
});
