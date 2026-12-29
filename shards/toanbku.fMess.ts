export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'toanbku',
		repo: 'fmess',
	},
	urls: [
		'https://github.com/toanbku/fmess/releases/download/v{version}/fMess_{version}_x64-setup.exe',
		'https://github.com/toanbku/fmess/releases/download/v{version}/fMess_{version}_x64_en-US.msi',
	],
});
