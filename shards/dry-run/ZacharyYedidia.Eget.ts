export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zyedidia',
		repo: 'eget',
	},
	urls: [
		'https://github.com/zyedidia/eget/releases/download/v{version}/eget-{version}-windows_386.zip',
		'https://github.com/zyedidia/eget/releases/download/v{version}/eget-{version}-windows_amd64.zip',
	],
});
