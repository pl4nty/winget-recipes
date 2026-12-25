export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gastownhall',
		repo: 'beads',
	},
	urls: [
		'https://github.com/gastownhall/beads/releases/download/v{version}/beads_{version}_windows_amd64.zip',
		'https://github.com/gastownhall/beads/releases/download/v{version}/beads_{version}_windows_arm64.zip',
	],
});
