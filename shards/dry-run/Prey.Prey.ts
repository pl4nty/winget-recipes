export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.preyproject.com/prey-client-releases/node-client/latest.txt',
		regex: /^\s*(\d+\.\d+\.\d+)\s*$/i,
	},
	urls: [
		'https://downloads.preyproject.com/prey-client-releases/node-client/{version}/prey-windows-{version}-x64.msi',
	],
	releaseNotes: {
		source: 'github',
		owner: 'prey',
		repo: 'prey-node-client',
		tag: 'v{version}',
	},
});
