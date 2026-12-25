export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.ej-technologies.com/jprofiler/changelog',
		regex: /Release (15\.\d+\.\d+)/i,
	},
	urls: [
		'https://download.ej-technologies.com/jprofiler/jprofiler_agent_windows-x32_{version|.|_}.zip',
		'https://download.ej-technologies.com/jprofiler/jprofiler_agent_windows-x64_{version|.|_}.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ej-technologies.com/jprofiler/changelog#{version}',
	},
});
