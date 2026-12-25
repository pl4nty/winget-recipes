export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GAM-team',
		repo: 'GAM',
	},
	urls: [
		'https://github.com/GAM-team/GAM/releases/download/v{version}/gam-{version}-windows-arm64.zip',
		'https://github.com/GAM-team/GAM/releases/download/v{version}/gam-{version}-windows-x86_64.zip',
	],
});
