export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://thinkscapestorage.blob.core.windows.net/zeedrive?restype=container&comp=list&prefix=Version-',
		regex: /<Name>Version-(\d+(?:\.\d+)+)\/ZeeDrive\.msi<\/Name>/i,
	},
	urls: [
		{
			url: 'https://thinkscapestorage.blob.core.windows.net/zeedrive/Version-{version}/ZeeDrive.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://docs.zeedrive.com/resources/download',
		regex: Anthelion.htmlRegex`Version-${version}/ZeeDrive\.exe"[\s\S]*?<div role="cell"[\s\S]*?<div role="cell"[\s\S]*?<div role="cell"[^>]*>([\s\S]*?)</div></div></div>`,
		releaseNotesUrl: 'https://docs.zeedrive.com/resources/download#version-history',
		cleanup: false,
	}),
});
