export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'usmanmateen',
		repo: 'untrail',
	},
	urls: [
		'https://github.com/usmanmateen/untrail/releases/download/v{version}/UntrailSetup.exe',
	],
});
