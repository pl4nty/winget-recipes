export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://octopus.com/downloads/server',
		regex: /releaseVersion=(?<version>\d+(?:\.\d+)+)&amp;filePlatform=WindowsX64/i,
	},
	urls: ['https://download.octopusdeploy.com/octopus/Octopus.{version}-x64.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://octopus.com/downloads/compare?to={version}',
	},
});
