export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.povray.org/ftp/pub/povray/Official/',
		regex: /href="povwin-(\d+\.\d+(?:\.\d+)*)-agpl3-setup\.exe"/i,
	},
	urls: [
		{
			url: 'https://www.povray.org/ftp/pub/povray/Official/povwin-{version}-agpl3-setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
