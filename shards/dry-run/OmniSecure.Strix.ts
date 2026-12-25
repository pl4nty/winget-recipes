export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'usestrix',
		repo: 'strix',
	},
	urls: [
		'https://github.com/usestrix/strix/releases/download/v{version}/strix-{version}-windows-x86_64.zip',
	],
});
