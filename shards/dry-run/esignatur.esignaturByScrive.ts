export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'esignaturByScrive',
		repo: 'DesktopApp_AutoUpdate',
	},
	urls: [
		'https://github.com/esignaturByScrive/DesktopApp_AutoUpdate/releases/download/{version}/esignatur-by-scrive-Setup-{version}.exe',
		'https://github.com/esignaturByScrive/DesktopApp_AutoUpdate/releases/download/{version}/esignatur-by-scrive-{version}.msi',
	],
});
