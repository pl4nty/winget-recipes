export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'co2-lab',
		repo: 'Polvo',
	},
	urls: [
		'https://github.com/co2-lab/Polvo/releases/download/v{version}/Polvo_{version}_x64_en-US.msi',
	],
});
