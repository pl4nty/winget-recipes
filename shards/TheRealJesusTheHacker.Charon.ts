export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheRealJesusTheHacker',
		repo: 'Charon.exe',
	},
	urls: [
		'https://github.com/TheRealJesusTheHacker/Charon.exe/releases/download/v{version}/CharonPortable.zip',
	],
});
