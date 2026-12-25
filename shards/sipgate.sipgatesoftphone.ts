export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://sipgate-desktop-app.s3.eu-central-1.amazonaws.com/latest.yml',
	},
});
