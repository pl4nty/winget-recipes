export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rhysd',
		repo: 'actionlint',
	},
	urls: [
		'https://github.com/rhysd/actionlint/releases/download/v{version}/actionlint_{version}_windows_386.zip',
		'https://github.com/rhysd/actionlint/releases/download/v{version}/actionlint_{version}_windows_amd64.zip',
		'https://github.com/rhysd/actionlint/releases/download/v{version}/actionlint_{version}_windows_arm64.zip',
	],
});
