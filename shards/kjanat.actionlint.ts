export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kjanat',
		repo: 'actionlint',
	},
	urls: [
		'https://github.com/kjanat/actionlint/releases/download/v{version}/actionlint_{version}_windows_386.zip',
		'https://github.com/kjanat/actionlint/releases/download/v{version}/actionlint_{version}_windows_amd64.zip',
		'https://github.com/kjanat/actionlint/releases/download/v{version}/actionlint_{version}_windows_arm64.zip',
	],
});
