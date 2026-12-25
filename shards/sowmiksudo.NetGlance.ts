export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sowmiksudo',
		repo: 'NetGlance',
	},
	urls: [
		'https://github.com/sowmiksudo/NetGlance/releases/download/{version}/NetGlance-{version}-x64-Setup.exe',
	],
});
