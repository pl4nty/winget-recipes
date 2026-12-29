export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mortara.org/apps-software/wia-loader/',
		regex:
			/data-program-version="(?<version>\d+(?:\.\d+)+)"[^>]*data-release-channel="release"[^>]*data-type="Setup"[^>]*data-platform="Windows"/i,
	},
	urls: [
		{
			url: 'https://www.mortara.org/media/wialoader/WIALoader_x64_StandAlone_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
