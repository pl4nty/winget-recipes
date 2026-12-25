export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blueedgetechno',
		repo: 'win11React',
	},
	urls: [
		'https://github.com/blueedgetechno/win11React/releases/download/{github.rawTag}/Win11React_{version}_x64_en-US.msi',
	],
});
