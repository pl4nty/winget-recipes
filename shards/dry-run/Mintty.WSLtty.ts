export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mintty',
		repo: 'wsltty',
	},
	urls: [
		'https://github.com/mintty/wsltty/releases/download/{version}/wsltty-{version}-x86_64-install-quiet.exe',
	],
});
