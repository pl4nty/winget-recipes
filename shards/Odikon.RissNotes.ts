export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://rissnotes.com/releases/riss/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	urls: ['https://rissnotes.com/releases/riss/{version}/riss-{version}-win-x64.msi'],
});
