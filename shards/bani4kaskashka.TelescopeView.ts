export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bani4kaskashka',
		repo: 'TelescopeView',
	},
	urls: [
		'https://github.com/bani4kaskashka/TelescopeView/releases/download/v{version}/TelescopeView-{version}-windows-x64-setup.exe',
		'https://github.com/bani4kaskashka/TelescopeView/releases/download/v{version}/TelescopeView-{version}-windows-arm64-setup.exe',
	],
});
