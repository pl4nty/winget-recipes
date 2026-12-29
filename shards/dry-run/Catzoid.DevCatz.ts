export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'catzoidhub',
		repo: 'DevCatz',
	},
	urls: [
		'https://github.com/catzoidhub/DevCatz/releases/download/v{version}/DevCatz-Setup-{version}.exe',
	],
});
