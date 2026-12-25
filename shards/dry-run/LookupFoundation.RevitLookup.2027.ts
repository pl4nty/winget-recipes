export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lookup-foundation',
		repo: 'RevitLookup',
	},
	urls: [
		'https://github.com/lookup-foundation/RevitLookup/releases/download/{version}/RevitLookup-{version}-SingleUser.msi',
		'https://github.com/lookup-foundation/RevitLookup/releases/download/{version}/RevitLookup-{version}-MultiUser.msi',
	],
});
