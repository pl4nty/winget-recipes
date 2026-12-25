export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smplayer-dev',
		repo: 'smplayer',
		method: 'api-list',
		assetRegex: /^smplayer-[0-9.]+-(win32-qt[0-9.]+|x64)-unsigned\.exe$/i,
	},
});
