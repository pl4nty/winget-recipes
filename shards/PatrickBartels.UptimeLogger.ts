export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'roughneck',
		repo: 'uptime-logger',
	},
	urls: [
		{
			url: 'https://github.com/roughneck/uptime-logger/releases/download/v{version}/UptimeLogger-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
