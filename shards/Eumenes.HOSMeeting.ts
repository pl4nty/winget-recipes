export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://dl.eumenes.ai/downloads',
		regex: /\/downloads\/EumenesHOSMeeting\-Setup\-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://dl.eumenes.ai/downloads/EumenesHOSMeeting-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
