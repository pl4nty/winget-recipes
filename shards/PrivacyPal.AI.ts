export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://privacypal-production-desktop-596719033801.s3.us-east-1.amazonaws.com/proxy/windows/latest.yml',
	},
});
