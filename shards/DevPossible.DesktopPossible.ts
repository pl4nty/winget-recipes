export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DevPossible',
		repo: 'DesktopPossible',
	},
	urls: [
		'https://github.com/DevPossible/DesktopPossible/releases/download/{github.rawTag}/DesktopPossible-{version}-win-x64.msi',
	],
});
