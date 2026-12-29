export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RunWield',
		repo: 'runwield',
	},
	urls: [
		'https://github.com/RunWield/runwield/releases/download/v{version}/wld-v{version}-windows-x64.zip',
	],
});
