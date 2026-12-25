export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ipatalas',
		repo: 'app-switcher',
	},
	urls: [
		'https://github.com/ipatalas/app-switcher/releases/download/v{version}/AppSwitcher.Installer.exe',
	],
});
