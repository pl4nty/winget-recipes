export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crewhaus',
		repo: 'factory',
	},
	urls: [
		'https://github.com/crewhaus/factory/releases/download/v{version}/crewhaus-windows-x64-{version}.exe',
	],
});
