export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://get.filebot.net/filebot/',
		regex: /href="FileBot_(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://get.filebot.net/filebot/FileBot_{version}/FileBot_{version}_x64.msi',
		'https://get.filebot.net/filebot/FileBot_{version}/FileBot_{version}_arm64.msi',
	],
});
