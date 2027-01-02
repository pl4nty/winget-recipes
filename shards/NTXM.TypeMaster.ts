export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'typemaster-by-ntxm',
		repo: 'typemaster',
	},
	urls: [
		'https://github.com/typemaster-by-ntxm/typemaster/releases/download/v{version}/TypeMaster_{version}_x64_en-US.msi',
	],
});
