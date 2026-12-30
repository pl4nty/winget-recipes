export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'piyushptiwari1',
		repo: 'nerva',
	},
	urls: [
		'https://github.com/piyushptiwari1/nerva/releases/download/v{version}/Nerva_{version}_x64-setup.exe',
		'https://github.com/piyushptiwari1/nerva/releases/download/v{version}/Nerva_{version}_x64_en-US.msi',
	],
});
