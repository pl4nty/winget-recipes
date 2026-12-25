export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.com/api/v4/projects/40381146/releases?per_page=1',
		path: '0.tag_name',
	},
	urls: [
		{
			url: 'https://developer.arm.com/-/cdn-downloads/permalink/WindowsPerf/Installer/windowsperf-{version}.msi',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gitlab.com/Linaro/WindowsPerf/windowsperf/-/releases/{version}',
	},
});
