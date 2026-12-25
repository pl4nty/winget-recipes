export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://veecad.com/downloads.html',
		regex: /downloadfree\.zip<\/a> \(V(?<version>\d+\.\d+\.\d+)\.(?<build>\d+),/i,
	},
	urls: [
		{
			url: 'https://veecad.com/downloads/VeeCAD_{version|.|_}_{captures.build}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
