export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mfleshner',
		repo: 'CarbonFreeze',
	},
	urls: [
		'https://github.com/mfleshner/CarbonFreeze/releases/download/v{version}/CarbonFreeze.exe',
	],
});
