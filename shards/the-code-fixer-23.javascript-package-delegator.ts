export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'louiss0',
		repo: 'javascript-package-delegator',
	},
	urls: [
		'https://github.com/louiss0/javascript-package-delegator/releases/download/{github.rawTag}/javascript-package-delegator_{version}_windows_arm64.zip',
		'https://github.com/louiss0/javascript-package-delegator/releases/download/{github.rawTag}/javascript-package-delegator_{version}_windows_amd64.zip',
	],
});
