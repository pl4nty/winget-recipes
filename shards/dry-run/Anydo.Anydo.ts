export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://electron-app.any.do/_windows/latest.yml',
	},
});
