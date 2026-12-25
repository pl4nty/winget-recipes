export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SethColeman',
		repo: 'oddmon',
	},
	urls: [
		'https://github.com/SethColeman/oddmon/releases/download/v{version}/oddmon-{version}-win-x64.zip',
	],
});
