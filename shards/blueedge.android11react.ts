export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blueedgetechno',
		repo: 'androidInReact',
	},
	urls: [
		'https://github.com/blueedgetechno/androidInReact/releases/download/{github.rawTag}/Android11React_{version}_x64_en-US.msi',
	],
});
