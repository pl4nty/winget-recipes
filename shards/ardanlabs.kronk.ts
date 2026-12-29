export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ardanlabs',
		repo: 'kronk',
	},
	urls: [
		'https://github.com/ardanlabs/kronk/releases/download/v{version}/kronk_{version}_windows_amd64.zip',
	],
});
