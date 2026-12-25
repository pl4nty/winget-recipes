export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'binjr',
		repo: 'binjr',
	},
	urls: [
		'https://github.com/binjr/binjr/releases/download/v{version}/binjr-{version}_windows-x86_64.msi',
	],
});
