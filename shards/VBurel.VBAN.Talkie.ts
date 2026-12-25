export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vb-audio.com/Voicemeeter/vban.htm',
		regex: /Download_CABLE\/VBANTalkie_v(?<a>\d)(?<b>\d)(?<c>\d)(?<d>\d+)\.zip/i,
	},
	version: '{captures.a}.{captures.b}.{captures.c}.{captures.d}',
	urls: [
		{
			url: 'https://download.vb-audio.com/Download_CABLE/VBANTalkie_v{captures.a}{captures.b}{captures.c}{captures.d}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://download.vb-audio.com/Download_CABLE/VBANTalkie_v{captures.a}{captures.b}{captures.c}{captures.d}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
