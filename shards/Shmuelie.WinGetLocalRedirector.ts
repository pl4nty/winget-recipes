export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shmuelie',
		repo: 'winget-local-redirector',
	},
	urls: [
		'https://github.com/shmuelie/winget-local-redirector/releases/download/v{version}/winget-local-redirector-v{version}-win-x64.zip',
		'https://github.com/shmuelie/winget-local-redirector/releases/download/v{version}/winget-local-redirector-v{version}-win-arm64.zip',
	],
});
