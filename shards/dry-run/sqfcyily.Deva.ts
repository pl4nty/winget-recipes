export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sqfcyily',
		repo: 'deva',
	},
	urls: ['https://github.com/sqfcyily/deva/releases/download/v{version}/Deva-{version}-setup.exe'],
});
