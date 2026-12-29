export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dagsommer',
		repo: 'boks',
	},
	urls: [
		'https://github.com/dagsommer/boks/releases/download/v{version}/boks_{version}_windows_amd64.zip',
	],
});
