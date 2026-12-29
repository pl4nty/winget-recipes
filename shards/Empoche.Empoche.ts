export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://empoche-desktop.s3.eu-central-1.amazonaws.com/latest.yml',
	},
});
