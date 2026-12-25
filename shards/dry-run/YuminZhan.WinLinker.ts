export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yumin-Zhan',
		repo: 'WinLinker',
	},
	urls: [
		'https://github.com/Yumin-Zhan/WinLinker/releases/download/v{version}/WinLinkerSetup_v{version}.msi',
		'https://github.com/Yumin-Zhan/WinLinker/releases/download/v{version}/WinLinkerUserSetup_v{version}.msi',
	],
});
