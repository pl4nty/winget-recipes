export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AniDavid',
		repo: 'AutoLangSwitcher',
	},
	urls: [
		'https://github.com/AniDavid/AutoLangSwitcher/releases/download/{github.rawTag}/AutoLangSwitcher.msi',
	],
});
