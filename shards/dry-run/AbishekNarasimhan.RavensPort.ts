export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abishekvupputur',
		repo: 'ravensPort',
	},
	urls: [
		'https://github.com/abishekvupputur/ravensPort/releases/download/v{version}/RavensPort-Setup-{version}.exe',
	],
});
