export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shinokada',
		repo: 'gitstart',
	},
	urls: [
		'https://github.com/shinokada/gitstart/releases/download/v{version}/gitstart_{version}_windows_amd64.zip',
		'https://github.com/shinokada/gitstart/releases/download/v{version}/gitstart_{version}_windows_arm64.zip',
	],
});
