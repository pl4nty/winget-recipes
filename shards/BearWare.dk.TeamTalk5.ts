export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://bearware.dk/teamtalk/',
		regex: /href="v(5\.\d+(?:\.\d+)?)\/"/i,
	},
	urls: [
		{
			url: 'https://bearware.dk/teamtalk/v{version}/TeamTalk_v{version}_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
