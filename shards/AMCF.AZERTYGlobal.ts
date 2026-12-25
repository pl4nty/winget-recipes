export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.azerty.global/',
		regex: /https:\/\/download\.azerty\.global\/AZERTY_Global_(\d+(?:\.\d+)+)\.msixbundle/i,
	},
	version: '{version}.0',
	urls: ['https://download.azerty.global/AZERTY_Global_{version}.msixbundle'],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/AMCF-asso/azerty-global-app/releases/tag/v{version}',
	},
});
