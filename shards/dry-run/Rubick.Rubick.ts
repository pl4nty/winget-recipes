export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rubickCenter',
		repo: 'rubick',
	},
	urls: [
		'https://github.com/rubickCenter/rubick/releases/download/v{version}/rubick-Setup-{version}-ia32.exe',
		'https://github.com/rubickCenter/rubick/releases/download/v{version}/rubick-Setup-{version}-x64.exe',
	],
});
