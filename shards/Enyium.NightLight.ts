export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Enyium',
		repo: 'sem-reg-rs',
	},
	urls: [
		{
			url: 'https://github.com/Enyium/sem-reg-rs/releases/download/{github.rawTag}/night-light.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
