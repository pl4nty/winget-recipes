export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bl00mber',
		repo: 'alarm-cron',
	},
	urls: [
		{
			url: 'https://github.com/bl00mber/alarm-cron/releases/download/{github.rawTag}/AlarmCronInstaller.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
