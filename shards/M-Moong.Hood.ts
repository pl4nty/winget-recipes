export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'M-Moong',
		repo: 'hood',
	},
	urls: [
		'https://github.com/M-Moong/hood/releases/download/v{version}/Hood_Windows_setup.exe',
	],
});
