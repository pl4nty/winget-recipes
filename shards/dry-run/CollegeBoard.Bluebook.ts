export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://bluebook.app.collegeboard.org/downloads/latest.yml',
	},
});
