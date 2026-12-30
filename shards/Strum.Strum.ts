export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kisrxyz',
		repo: 'strum',
	},
	urls: [
		'https://github.com/kisrxyz/strum/releases/download/v{version}/Strum_{version}_x64-setup.exe',
	],
});
