export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RyanX5',
		repo: 'offnote',
	},
	urls: [
		'https://github.com/RyanX5/offnote/releases/download/v{version}/Offnote-{version}-win-x64.exe',
		'https://github.com/RyanX5/offnote/releases/download/v{version}/Offnote-{version}-win-arm64.exe',
	],
});
