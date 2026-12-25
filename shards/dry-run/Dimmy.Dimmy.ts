export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KonradDallaOrg',
		repo: 'dimmy',
	},
	urls: [
		'https://github.com/KonradDallaOrg/dimmy/releases/download/v{version}/Dimmy-win-Setup.exe',
	],
});
