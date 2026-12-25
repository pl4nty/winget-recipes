export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Palsternakka',
		repo: 'OutlookWindowHook',
	},
	urls: [
		'https://github.com/Palsternakka/OutlookWindowHook/releases/download/{github.rawTag}/OutlookWindowsHook-Installer.msi',
	],
});
