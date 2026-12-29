export default {
	'GitHub.Atom': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'atom',
			repo: 'atom',
		},
		urls: [
			'https://github.com/atom/atom/releases/download/{github.rawTag}/AtomSetup-x64.exe',
			'https://github.com/atom/atom/releases/download/{github.rawTag}/AtomSetup.exe',
		],
	}),
	'GitHub.Atom.Beta': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'atom',
			repo: 'atom',
			method: 'api-list',
			kind: 'prerelease',
			assetRegex: /^AtomSetup(?:-x64)?\.exe$/i,
		},
	}),
};
