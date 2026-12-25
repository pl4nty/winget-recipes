export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GAM-team',
		repo: 'got-your-back',
	},
	urls: [
		'https://github.com/GAM-team/got-your-back/releases/download/v{version}/gyb-{version}-windows-x86_64.zip',
	],
});
