export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'llt22',
		repo: 'talkio',
	},
	urls: [
		'https://github.com/llt22/talkio/releases/download/v{version}/talkio_{version}_x64-setup.exe',
		'https://github.com/llt22/talkio/releases/download/v{version}/talkio_{version}_x64_en-US.msi',
	],
});
