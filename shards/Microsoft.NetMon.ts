export default defineShard({
	strategy: 'ms-download-center',
	version: '{version| |.}.0',
	msDownloadCenter: {
		id: 4865,
		regex: /^(?:NM\d+_x64\.exe|NM\d+_x86\.exe)$/i,
	},
});
