export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JessieWadman',
		repo: 'SecureDelete',
	},
	urls: [
		'https://github.com/JessieWadman/SecureDelete/releases/download/{github.rawTag}/SecureDelete-{version}-Setup.exe',
	],
});
