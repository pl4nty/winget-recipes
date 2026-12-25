export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vb-audio.com/Voicemeeter/potato.htm',
		regex: /Voicemeeter (?<version>\d+(?:\.\d+){3}) \(ZIP Package\)/i,
	},
	urls: ['https://download.vb-audio.com/Download_CABLE/Voicemeeter8Setup_v{version|.|}.zip'],
});
