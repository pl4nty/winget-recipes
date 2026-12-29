export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kz6fittycent',
		repo: 'Desktop-Scriptures',
	},
	urls: [
		'https://github.com/kz6fittycent/Desktop-Scriptures/releases/download/v{version}/Desktop-Scriptures-{version}-windows-x64-setup.exe',
	],
});
