export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://desktop.figma.com/agent/win/RELEASE.json',
		path: 'version',
	},
	urls: ['https://desktop.figma.com/agent/win/FigmaAgent-{version}.exe'],
});
