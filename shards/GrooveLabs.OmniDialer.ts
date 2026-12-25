export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://groove-dialer.s3-us-west-2.amazonaws.com/electron/latest.yml',
	},
});
