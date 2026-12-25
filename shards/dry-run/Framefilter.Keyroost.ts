export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'framefilter',
		repo: 'keyroost',
	},
	urls: [
		'https://github.com/framefilter/keyroost/releases/download/v{version}/keyroost-v{version}-windows-x86_64-signed.zip',
	],
});
