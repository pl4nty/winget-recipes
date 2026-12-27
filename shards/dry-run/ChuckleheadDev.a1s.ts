export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chucklehead-dev',
		repo: 'a1s',
		method: 'api-sort',
		kind: 'all',
	},
	urls: [
		'https://github.com/chucklehead-dev/a1s/releases/download/v{version}/a1s_{version}_windows_arm64.zip',
		'https://github.com/chucklehead-dev/a1s/releases/download/v{version}/a1s_{version}_windows_amd64.zip',
	],
});
