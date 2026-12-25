export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dl.justmakeq.com/latest.json',
		path: 'version',
	},
	urls: ['https://dl.justmakeq.com/JustMakeQ-Setup-x64-{version}.exe'],
});
