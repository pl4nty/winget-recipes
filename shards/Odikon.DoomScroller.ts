export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://d00m.tech/releases/doomscroller/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	urls: ['https://d00m.tech/releases/doomscroller/{version}/DoomScroller-{version}-win-x64.msi'],
});
