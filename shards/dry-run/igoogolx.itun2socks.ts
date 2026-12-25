export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'igoogolx',
		repo: 'itun2socks',
	},
	urls: [
		'https://github.com/igoogolx/itun2socks/releases/download/v{version}/itun2socks_{version}_windows_amd64.zip',
	],
});
