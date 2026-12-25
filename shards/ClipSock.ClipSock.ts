export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sstallion',
		repo: 'ClipSock',
	},
	urls: [
		'https://github.com/sstallion/ClipSock/releases/download/{github.rawTag}/ClipSock-{version}-x64.msi',
		'https://github.com/sstallion/ClipSock/releases/download/{github.rawTag}/ClipSock-{version}-x86.msi',
	],
});
