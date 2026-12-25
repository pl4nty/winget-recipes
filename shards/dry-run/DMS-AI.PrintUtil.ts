export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MYuitsu',
		repo: 'print-util',
	},
	urls: [
		'https://github.com/MYuitsu/print-util/releases/download/v{version}/print-util-{version}-setup.exe',
	],
});
