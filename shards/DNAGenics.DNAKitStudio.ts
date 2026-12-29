export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dnagenics.com/dna-kit-studio',
		regex: /downloads\/DnaKitStudio-PublicRelease-(?<version>\d+\.\d+)(?<rest>(?:\.\d+)*)\.zip/i,
	},
	urls: [
		{
			url: 'https://dgadmixstorage.blob.core.windows.net/downloads/DnaKitStudio-PublicRelease-{version}{captures.rest}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://dnagenics.com/dna-kit-studio',
	},
});
