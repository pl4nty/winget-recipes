export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ChrisLauinger77',
		repo: 'QontrolPanel',
	},
	urls: [
		'https://github.com/ChrisLauinger77/QontrolPanel/releases/download/{version}/QontrolPanel_Installer.exe',
	],
});
