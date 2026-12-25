export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sanlee-ys',
		repo: 'telltale',
	},
	urls: [
		'https://github.com/sanlee-ys/telltale/releases/download/v{version}/telltale_{version}_windows_amd64.zip',
	],
});
