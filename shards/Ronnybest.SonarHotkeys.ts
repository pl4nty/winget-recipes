export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ronnybest',
		repo: 'SonarHotkeys',
	},
	urls: [
		'https://github.com/Ronnybest/SonarHotkeys/releases/download/v{version}/SonarHotkeys-win-x64.msi',
	],
});
