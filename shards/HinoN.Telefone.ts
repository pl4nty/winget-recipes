export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hino-n',
		repo: 'telefone-public',
	},
	urls: [
		'https://github.com/hino-n/telefone-public/releases/download/{github.rawTag}/telefone_Installer.exe',
	],
});
