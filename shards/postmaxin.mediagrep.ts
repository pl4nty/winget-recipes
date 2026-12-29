export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'postmaxin',
		repo: 'mediagrep',
	},
	urls: [
		'https://github.com/postmaxin/mediagrep/releases/download/v{version}/mediagrep-{version}-windows-x64.zip',
	],
});
