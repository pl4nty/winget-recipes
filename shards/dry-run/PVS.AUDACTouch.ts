export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://audac.eu/eu/software/audac-touch',
		regex: /<h\d+>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.pvs.global/downloads/audac/software/Touch2/release/AudacTouch2-setup.exe',
	],
});
