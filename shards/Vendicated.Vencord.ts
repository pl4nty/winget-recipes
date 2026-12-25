export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Vencord',
		repo: 'Installer',
	},
	urls: [
		'https://github.com/Vencord/Installer/releases/download/v{version}/VencordInstallerCli.exe',
	],
});
