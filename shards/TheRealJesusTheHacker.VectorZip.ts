export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheRealJesusTheHacker',
		repo: 'VectorZip',
	},
	urls: [
		'https://github.com/TheRealJesusTheHacker/VectorZip/releases/download/v{version}/VectorZip.exe',
	],
});
