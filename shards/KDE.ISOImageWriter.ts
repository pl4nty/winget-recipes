export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.kde.org/Attic/isoimagewriter/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	urls: ['https://download.kde.org/Attic/isoimagewriter/{version}/isoimagewriter-{version}.exe'],
});
