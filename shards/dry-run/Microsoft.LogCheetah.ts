export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'LogCheetah',
	},
	urls: [
		'https://github.com/microsoft/LogCheetah/releases/download/v{version}/LogCheetah-Windows.zip',
	],
});
