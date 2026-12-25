export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jackett',
		repo: 'Jackett',
	},
	urls: [
		'https://github.com/Jackett/Jackett/releases/download/v{version}/Jackett.Installer.Windows.exe',
	],
});
