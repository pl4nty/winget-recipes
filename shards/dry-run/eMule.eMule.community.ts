export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'irwir',
		repo: 'eMule',
		tagRegex: /^eMule_v|-community$/g,
	},
	urls: [
		'https://github.com/irwir/eMule/releases/download/{github.rawTag}/eMule{version}-Installer.exe',
		'https://github.com/irwir/eMule/releases/download/{github.rawTag}/eMule{version}-Installer64.exe',
	],
});
