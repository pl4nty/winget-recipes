export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sdcxb',
		repo: 'codem',
	},
	urls: [
		'https://github.com/sdcxb/codem/releases/download/v{version}/Codem_{version}_x64-setup.exe',
		'https://github.com/sdcxb/codem/releases/download/v{version}/Codem_{version}_x64_en-US.msi',
	],
});
