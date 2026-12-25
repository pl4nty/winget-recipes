export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xecrets',
		repo: 'xecrets-cli',
	},
	urls: [
		'https://github.com/xecrets/xecrets-cli/releases/download/v{version}/XecretsCli-Win-x64-{version}.zip',
		'https://github.com/xecrets/xecrets-cli/releases/download/v{version}/XecretsCli-Win-arm64-{version}.zip',
	],
});
