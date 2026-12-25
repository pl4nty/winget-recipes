export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'atani',
		repo: 'transit',
	},
	urls: [
		'https://github.com/atani/transit/releases/download/v{version}/transit_{version}_windows_amd64.zip',
		'https://github.com/atani/transit/releases/download/v{version}/transit_{version}_windows_arm64.zip',
	],
});
