export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CodeForFire',
		repo: 'lagebuch',
	},
	urls: [
		'https://github.com/CodeForFire/lagebuch/releases/download/{github.rawTag}/lagebuch-{version}-x64.msi',
	],
});
