export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://nodejs.org/dist/',
		regex: /href="v(7\.\d+\.\d+)\/"/i,
	},
	urls: [
		'https://nodejs.org/dist/v{version}/node-v{version}-x86.msi',
		'https://nodejs.org/dist/v{version}/node-v{version}-x64.msi',
		'https://nodejs.org/dist/v{version}/node-v{version}-win-x86.zip',
		'https://nodejs.org/dist/v{version}/node-v{version}-win-x64.zip',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V7.md#{version}',
	},
});
