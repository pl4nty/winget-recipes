export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nuncaeslupus',
		repo: 'nacho-viewer',
	},
	urls: [
		'https://github.com/nuncaeslupus/nacho-viewer/releases/download/v{version}/Nacho.Viewer_{version}_x64-setup.exe',
		'https://github.com/nuncaeslupus/nacho-viewer/releases/download/v{version}/Nacho.Viewer_{version}_x64_en-US.msi',
	],
});
