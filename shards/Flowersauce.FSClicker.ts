export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flowersauce',
		repo: 'Flori-Input',
	},
	urls: [
		'https://github.com/flowersauce/Flori-Input/releases/download/{github.rawTag}/Flori-Input-{version}-windows-x64-setup.msi',
	],
});
