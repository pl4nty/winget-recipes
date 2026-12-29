export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zyzsdy',
		repo: 'NegativeEncoder',
	},
	urls: [
		'https://github.com/zyzsdy/NegativeEncoder/releases/download/v{version}/NegativeEncoder-{version}-win-x64-setup.exe',
	],
});
