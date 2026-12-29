export default {
	'VB-Audio.Voicemeeter': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://vb-audio.com/Voicemeeter/index.htm',
			regex:
				/(?<url>https:\/\/download\.vb-audio\.com\/Download_CABLE\/VoicemeeterSetup_v(?<version>\d)(?<b>\d)(?<c>\d)(?<d>\d)\.zip)/i,
		},
		version: '{version}.{captures.b}.{captures.c}.{captures.d}',
		urls: [
			{
				url: '{captures.url}',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://vb-audio.com/Voicemeeter/index.htm',
		},
		replace: true,
	}),
	'VB-Audio.Voicemeeter.Banana': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://vb-audio.com/Voicemeeter/banana.htm',
			regex:
				/(?<url>https:\/\/download\.vb-audio\.com\/Download_CABLE\/VoicemeeterSetup_v(?<version>\d)(?<b>\d)(?<c>\d)(?<d>\d)\.zip)/i,
		},
		version: '{version}.{captures.b}.{captures.c}.{captures.d}',
		urls: ['{captures.url}'],
		releaseNotes: {
			releaseNotesUrl: 'https://vb-audio.com/Voicemeeter/banana.htm',
		},
	}),
	'VB-Audio.Voicemeeter.Potato': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://vb-audio.com/Voicemeeter/potato.htm',
			regex: /Voicemeeter (?<version>\d+(?:\.\d+){3}) \(ZIP Package\)/i,
		},
		urls: ['https://download.vb-audio.com/Download_CABLE/Voicemeeter8Setup_v{version|.|}.zip'],
	}),
};
