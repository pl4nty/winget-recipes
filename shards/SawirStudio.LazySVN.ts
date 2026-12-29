export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sawirstudio',
		repo: 'lazysvn',
	},
	urls: [
		'https://github.com/sawirstudio/lazysvn/releases/download/v{version}/lazysvn_{version}_windows_arm64.zip',
		'https://github.com/sawirstudio/lazysvn/releases/download/v{version}/lazysvn_{version}_windows_amd64.zip',
	],
});
