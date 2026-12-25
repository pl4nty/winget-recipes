export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Enderbyte-Programs',
		repo: 'PyinstallerHelper',
	},
	urls: [
		'https://github.com/Enderbyte-Programs/PyinstallerHelper/releases/download/{github.rawTag}/pyinstallerhelper-{version}-setup.exe',
	],
});
