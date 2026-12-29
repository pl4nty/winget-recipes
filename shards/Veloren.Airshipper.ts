export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.com/api/v4/projects/21423598/releases/permalink/latest',
		path: 'tag_name',
	},
	urls: [
		{
			url: 'https://gitlab.com/veloren/airshipper/-/releases/{data.tag_name}/downloads/binaries/windows-installer-x86_64',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gitlab.com/veloren/airshipper/-/releases/{data.tag_name}',
	},
});
