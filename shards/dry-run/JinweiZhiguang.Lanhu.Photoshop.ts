export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://lanhuapp.com/api/project/app_version?apptype=lanhu_ps_windows',
		path: 'result.version',
	},
	urls: ['https://alistatic.lanhuapp.com/PS/Lanhu-{version}-windows-installer.exe'],
});
