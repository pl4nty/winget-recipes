export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marco-beltrame',
		repo: 'WinLens',
	},
	urls: [
		'https://github.com/marco-beltrame/WinLens/releases/download/v{version}/WinLens.exe',
		'https://github.com/marco-beltrame/WinLens/releases/download/v{version}/WinLens-win-arm64.exe',
	],
});
