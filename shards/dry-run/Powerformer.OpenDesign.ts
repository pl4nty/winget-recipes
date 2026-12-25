export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nexu-io',
		repo: 'open-design',
		tagRegex: /^open-design-v/,
	},
	urls: [
		'https://github.com/nexu-io/open-design/releases/download/{github.rawTag}/open-design-{version}-win-x64-setup.exe',
	],
});
