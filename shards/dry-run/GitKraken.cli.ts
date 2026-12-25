export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gitkraken',
		repo: 'gk-cli',
	},
	urls: [
		'https://github.com/gitkraken/gk-cli/releases/download/v{version}/gk_{version}_windows_amd64.zip',
		'https://github.com/gitkraken/gk-cli/releases/download/v{version}/gk_{version}_windows_arm64.zip',
		'https://github.com/gitkraken/gk-cli/releases/download/v{version}/gk_{version}_windows_386.zip',
	],
});
