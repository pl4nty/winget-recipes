export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://arundaleais.github.io/docs/ais/ais_decoder_v3_downloads.html',
		regex: /AisDecoder_setup_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://arundaleais.github.io/docs/ais/AisDecoder_setup_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://arundaleais.github.io/docs/ais/ais_decoder_v3_updates.html',
	},
});
