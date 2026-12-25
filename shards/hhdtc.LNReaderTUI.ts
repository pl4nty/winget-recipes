export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hhdtc',
		repo: 'LNReaderTUI',
	},
	urls: [
		'https://github.com/hhdtc/LNReaderTUI/releases/download/{github.rawTag}/lnreadertui-windows-amd64.zip',
		'https://github.com/hhdtc/LNReaderTUI/releases/download/{github.rawTag}/lnreadertui-windows-arm64.zip',
	],
});
