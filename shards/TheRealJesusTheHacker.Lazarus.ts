export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheRealJesusTheHacker',
		repo: 'Lazarus.exe',
	},
	urls: [
		'https://github.com/TheRealJesusTheHacker/Lazarus.exe/releases/download/v{version}/LazarusPortable.zip',
	],
});
