export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'donislawdev',
		repo: 'BetterWindowsServices',
	},
	urls: [
		'https://github.com/donislawdev/BetterWindowsServices/releases/download/v{version}/bws-cli-win-x64.zip',
	],
});
