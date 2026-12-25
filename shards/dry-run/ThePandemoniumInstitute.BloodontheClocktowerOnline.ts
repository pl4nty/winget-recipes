export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ThePandemoniumInstitute',
		repo: 'botc-release',
	},
	urls: [
		'https://github.com/ThePandemoniumInstitute/botc-release/releases/download/v{version}/Blood.on.the.Clocktower.Online_{version}_x64-setup.exe',
	],
});
