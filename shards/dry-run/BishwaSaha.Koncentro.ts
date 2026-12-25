export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kun-codes',
		repo: 'Koncentro',
	},
	urls: [
		'https://github.com/kun-codes/Koncentro/releases/download/v{version}/Koncentro-{version}-Installer.exe',
	],
});
