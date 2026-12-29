export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BlizzHacker',
		repo: 'romarr',
	},
	urls: [
		'https://github.com/BlizzHacker/romarr/releases/download/v{version}/ROMarr-{version}-win-x64.zip',
	],
});
