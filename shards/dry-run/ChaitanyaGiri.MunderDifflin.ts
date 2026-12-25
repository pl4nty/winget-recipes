export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HarnessMD',
		repo: 'munder-difflin',
	},
	urls: [
		'https://github.com/HarnessMD/munder-difflin/releases/download/v{version}/Munder-Difflin-{version}-win-x64-setup.exe',
	],
});
