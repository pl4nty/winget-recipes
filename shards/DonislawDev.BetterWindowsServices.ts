export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'donislawdev',
		repo: 'BetterWindowsServices',
	},
	urls: [
		'https://github.com/donislawdev/BetterWindowsServices/releases/download/v{version}/BetterWindowsServices-win-x64.msi',
		'https://github.com/donislawdev/BetterWindowsServices/releases/download/v{version}/BetterWindowsServices-win-x64.zip',
	],
});
