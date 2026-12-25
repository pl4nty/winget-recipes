export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'actualbudget',
		repo: 'actual',
	},
	urls: [
		'https://github.com/actualbudget/actual/releases/download/{github.rawTag}/Actual-windows-arm64.exe',
		'https://github.com/actualbudget/actual/releases/download/{github.rawTag}/Actual-windows-ia32.exe',
		'https://github.com/actualbudget/actual/releases/download/{github.rawTag}/Actual-windows-x64.exe',
	],
});
