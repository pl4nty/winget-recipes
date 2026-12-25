export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: {
		id: 46899,
		regex: /^(?:LAPS\.arm64\.msi|LAPS\.x64\.msi|LAPS\.x86\.msi)$/i,
	},
	version: '{version}.0.0',
});
