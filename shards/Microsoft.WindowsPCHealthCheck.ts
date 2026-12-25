export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://aka.ms/GetPCHealthCheckApp'],
		regex: /\/(\d+(?:\.\d+)+)\/x64\/WindowsPCHealthCheckSetup\.msi/i,
	},
	version: {
		source: 'display',
	},
	urls: [
		'https://download.microsoft.com/download/b/2/9/b2965f3b-0410-4d93-995f-5bc8a5d56916/{version}/x64/WindowsPCHealthCheckSetup.msi',
		'https://download.microsoft.com/download/b/2/9/b2965f3b-0410-4d93-995f-5bc8a5d56916/{version}/x86/WindowsPCHealthCheckSetup.msi',
	],
	state: {
		source: 'response-header',
		url: 'https://download.microsoft.com/download/b/2/9/b2965f3b-0410-4d93-995f-5bc8a5d56916/{version}/x64/WindowsPCHealthCheckSetup.msi',
		header: 'etag',
	},
});
