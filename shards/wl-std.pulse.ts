export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pooriyayt',
		repo: 'pulse-system-monitor',
		tagRegex: /^V/,
	},
	urls: [
		{
			url: 'https://dl1.wl-std.com/Pulse-{version}-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
