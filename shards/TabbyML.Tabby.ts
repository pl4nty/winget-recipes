export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TabbyML',
		repo: 'tabby',
		tagRegex: /^v(?=0\.\d+\.\d+$)/,
	},
	urls: [
		'https://github.com/TabbyML/tabby/releases/download/v{version}/tabby_x86_64-windows-msvc-cuda124.zip',
	],
});
