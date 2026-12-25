export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://alpha.gnu.org/gnu/solfege/',
		regex: /solfege-win32-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://alpha.gnu.org/gnu/solfege/solfege-win32-{version}.exe'],
});
