export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eliboa',
		repo: 'TegraRcmGUI',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/eliboa/TegraRcmGUI/releases/download/{github.rawTag}/TegraRcmGUI_v{github.rawTag}_Installer.msi',
	],
});
