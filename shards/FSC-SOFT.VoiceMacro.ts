export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.voicemacro.net/download/',
		regex: /href="VoiceMacro_(?<version>\d+(?:\.\d+)+)_Setup\.msi"/i,
	},
	urls: [
		{
			url: 'https://www.voicemacro.net/download/VoiceMacro_{version}_Setup.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.voicemacro.net/ForumVM/discussion/2/voicemacro-changelog',
	},
});
