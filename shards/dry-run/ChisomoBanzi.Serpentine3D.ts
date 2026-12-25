export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chisomobanzi',
		repo: 'Serpentine3D',
	},
	urls: [
		'https://github.com/chisomobanzi/Serpentine3D/releases/download/v{version}/Serpentine3D-Setup-x86_64.exe',
	],
});
