export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'haishishushu',
		repo: 'cc-usage',
	},
	urls: [
		'https://github.com/haishishushu/cc-usage/releases/download/v{version}/CC-Usage-v{version}-Windows-x86_64-Setup.exe',
	],
});
