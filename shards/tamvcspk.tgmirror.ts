export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tamvcspk',
		repo: 'tgmirror',
	},
	urls: [
		'https://github.com/tamvcspk/tgmirror/releases/download/v{version}/tgmirror-{version}-windows-x64.zip',
	],
});
