export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.lightkey.io/post/lightkey-s-step-by-step-installation-guide',
		regex: /releases-business\/Lightkey\.Business\.v(?<build>\d+(?:\.\d+)+)\.exe/,
	},
	version: { source: 'product' },
	urls: [
		'https://lightkey.blob.core.windows.net/releases-business/Lightkey.Business.v{captures.build}.x86.exe',
		'https://lightkey.blob.core.windows.net/releases-business/Lightkey.Business.v{captures.build}.x64.exe',
	],
});
