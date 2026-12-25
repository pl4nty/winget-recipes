export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stijnvdb88',
		repo: 'Snap.Net',
	},
	urls: [
		'https://github.com/stijnvdb88/Snap.Net/releases/download/v{version}/Snap.Net-{version}-Setup.exe',
	],
});
