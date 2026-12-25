export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://releases.wildfiregames.com/',
		regex: /href="0ad-(\d+\.\d+\.\d+)-win64\.exe"/i,
	},
	urls: [
		'https://releases.wildfiregames.com/0ad-{version}-win64.exe',
		'https://releases.wildfiregames.com/0ad-{version}-win32.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://play0ad.com/news/',
	},
});
