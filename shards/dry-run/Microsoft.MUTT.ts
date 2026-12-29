export default defineShard({
	strategy: 'ms-download-center',
	version: '{version|_|.}',
	msDownloadCenter: {
		id: '51604',
		regex: /MUTTPackage-(\d+(?:[._]\d+)+)\.msi/i,
	},
});
