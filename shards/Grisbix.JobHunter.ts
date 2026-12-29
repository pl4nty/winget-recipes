export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Grisbix',
		repo: 'JobHunter',
	},
	urls: [
		'https://github.com/Grisbix/JobHunter/releases/download/v{version}/JobHunterSetup.exe',
	],
});
