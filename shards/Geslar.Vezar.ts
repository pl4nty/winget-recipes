export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://dl.geslar.app/vezar/latest/geslar-vezar-x64.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
	releaseNotes: { releaseNotesUrl: 'https://geslar.app/en/novo' },
});
