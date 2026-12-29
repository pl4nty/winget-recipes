export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.proma.cool/api/v1/releases/latest',
		path: 'release.version',
	},
	urls: ['https://cdn.proma.cool/releases/win-x64/Proma-{version}-setup.exe'],
});
