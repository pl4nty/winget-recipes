export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Odizinne',
		repo: 'QontrolPanel',
	},
	urls: [
		'https://github.com/Odizinne/QontrolPanel/releases/download/{version}/QontrolPanel_Installer.exe',
	],
});
