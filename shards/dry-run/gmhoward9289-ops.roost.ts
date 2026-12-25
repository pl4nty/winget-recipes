export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gmhoward9289-ops',
		repo: 'roost',
	},
	urls: [
		'https://github.com/gmhoward9289-ops/roost/releases/download/v{version}/roost-{version}-windows-x64.zip',
	],
});
