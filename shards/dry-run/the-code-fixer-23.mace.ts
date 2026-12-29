export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'louiss0',
		repo: 'mace',
		method: 'api-list',
		tagRegex: /^v(?=\d)/,
	},
	urls: [
		'https://github.com/louiss0/mace/releases/download/v{version}/mace_{version}_windows_arm64.zip',
		'https://github.com/louiss0/mace/releases/download/v{version}/mace_{version}_windows_amd64.zip',
	],
});
