export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OneKeyHQ',
		repo: 'app-monorepo',
	},
	urls: [
		'https://github.com/OneKeyHQ/app-monorepo/releases/download/v{version}/OneKey-Wallet-{version}-win-x64.exe',
	],
});
