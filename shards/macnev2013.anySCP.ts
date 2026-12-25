export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'macnev2013',
		repo: 'anySCP',
	},
	urls: [
		'https://github.com/macnev2013/anySCP/releases/download/v{version}/anySCP_{version}_x64_en-US.msi',
		'https://github.com/macnev2013/anySCP/releases/download/v{version}/anySCP_{version}_x64-setup.exe',
	],
});
