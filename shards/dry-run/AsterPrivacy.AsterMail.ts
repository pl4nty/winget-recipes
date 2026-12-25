export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aster-Privacy',
		repo: 'Aster-Mail',
	},
	urls: [
		'https://github.com/Aster-Privacy/Aster-Mail/releases/download/v{version}/Aster-Mail-x64-setup.exe',
	],
});
