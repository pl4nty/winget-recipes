export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iglesiaskun',
		repo: 'keepclip',
	},
	urls: [
		'https://github.com/iglesiaskun/keepclip/releases/download/v{version}/keepclip-{version}-windows-x64.msi',
	],
});
