export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'okkosh',
		repo: 'FN-key-lock',
	},
	urls: [
		{
			url: 'https://github.com/okkosh/FN-key-lock/releases/download/{github.rawTag}/fnlock.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
