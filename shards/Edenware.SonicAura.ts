export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://edenware.app/download/sonicaura/windows?variant=setup'],
		regex: /SonicAura-Setup-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://sonicaura.app/bin/SonicAura-Setup-{version}.exe'],
	releaseNotes: { releaseNotesUrl: 'https://sonicaura.app' },
});
