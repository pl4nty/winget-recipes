export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: {
		id: 41177,
		regex: /^inetmgr_(?:amd64|x86)_en-US\.msi$/i,
	},
});
