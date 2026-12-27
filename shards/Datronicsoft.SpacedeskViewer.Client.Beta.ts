export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://downloads.spacedesk.net/downloadclient/'],
		regex: /\/spacedeskWindowsVIEWER_v(?<build>\d+)_BETA\.msi$/i,
	},
	version: {
		source: 'display',
	},
});
