export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gazillabyte',
		repo: 'lto-squiz',
	},
	urls: [
		'https://github.com/gazillabyte/lto-squiz/releases/download/v{version}/lto-squiz-cli-{version}-x64.zip',
	],
});
