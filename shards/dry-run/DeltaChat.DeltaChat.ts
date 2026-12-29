export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.delta.chat/desktop/',
		regex: /href="v(\d+(?:\.\d+)+)\/"/i,
	},
	urls: ['https://download.delta.chat/desktop/v{version}/DeltaChat-{version}-Setup.x64.exe'],
});
