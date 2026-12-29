export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.ej-technologies.com/jprofiler/agent',
		regex: /jprofiler_agent_windows-x32_(\d+(?:_\d+)+)\.zip/i,
	},
	urls: [
		'https://download.ej-technologies.com/jprofiler/jprofiler_agent_windows-x32_{version}.zip',
		'https://download.ej-technologies.com/jprofiler/jprofiler_agent_windows-x64_{version}.zip',
	],
});
