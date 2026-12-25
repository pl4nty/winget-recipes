export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fossas',
		repo: 'fossa-cli',
	},
	urls: [
		'https://github.com/fossas/fossa-cli/releases/download/v{version}/fossa_{version}_windows_amd64.zip',
	],
});
