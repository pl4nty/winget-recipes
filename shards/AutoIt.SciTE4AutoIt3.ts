export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.autoitscript.com/site/autoit-script-editor/downloads/',
		regex: /Definition files included: AutoIt v[\d.]+ and BETA v(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.autoitscript.com/autoit3/scite/download/SciTE4AutoIt3.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
