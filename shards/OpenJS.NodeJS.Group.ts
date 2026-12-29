function nodeJS(major: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://nodejs.org/dist/',
			regex: new RegExp(String.raw`href="v(${major}\.\d+\.\d+)\/"`, 'i'),
		},
		urls: [
			'https://nodejs.org/dist/v{version}/node-v{version}-x86.msi',
			'https://nodejs.org/dist/v{version}/node-v{version}-x64.msi',
			'https://nodejs.org/dist/v{version}/node-v{version}-win-x86.zip',
			'https://nodejs.org/dist/v{version}/node-v{version}-win-x64.zip',
		],
		releaseNotes: {
			source: 'github',
			owner: 'nodejs',
			repo: 'node',
			tag: 'v{version}',
		},
	});
}

export default {
	'OpenJS.NodeJS.4': nodeJS('4'),
	'OpenJS.NodeJS.6': nodeJS('6'),
	'OpenJS.NodeJS.7': defineShard({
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
	}),
	'OpenJS.NodeJS.8': nodeJS('8'),
	'OpenJS.NodeJS.10': nodeJS('10'),
	'OpenJS.NodeJS.12': nodeJS('12'),
	'OpenJS.NodeJS.14': nodeJS('14'),
	'OpenJS.NodeJS.15': nodeJS('15'),
	'OpenJS.NodeJS.16': nodeJS('16'),
	'OpenJS.NodeJS.17': nodeJS('17'),
	'OpenJS.NodeJS.18': nodeJS('18'),
	'OpenJS.NodeJS.19': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://nodejs.org/dist/',
			regex: /href="v(19\.\d+\.\d+)\/"/i,
		},
		urls: [
			'https://nodejs.org/dist/v{version}/node-v{version}-x86.msi',
			'https://nodejs.org/dist/v{version}/node-v{version}-x64.msi',
			'https://nodejs.org/dist/v{version}/node-v{version}-arm64.msi',
			'https://nodejs.org/dist/v{version}/node-v{version}-win-x86.zip',
			'https://nodejs.org/dist/v{version}/node-v{version}-win-x64.zip',
			'https://nodejs.org/dist/v{version}/node-v{version}-win-arm64.zip',
		],
		releaseNotes: {
			source: 'github',
			owner: 'nodejs',
			repo: 'node',
			tag: 'v{version}',
		},
	}),
	'OpenJS.NodeJS.21': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://nodejs.org/dist/latest-v21.x/',
			regex: /node-v(21\.\d+\.\d+)-x64\.msi/i,
		},
		urls: [
			'https://nodejs.org/dist/v{version}/node-v{version}-x64.msi',
			'https://nodejs.org/dist/v{version}/node-v{version}-x86.msi',
			'https://nodejs.org/dist/v{version}/node-v{version}-arm64.msi',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://github.com/nodejs/node/releases/tag/v{version}',
		},
	}),
	'OpenJS.NodeJS.23': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://nodejs.org/dist/',
			regex: /href="v(23\.\d+\.\d+)\/"/i,
		},
		urls: [
			'https://nodejs.org/dist/v{version}/node-v{version}-x64.msi',
			'https://nodejs.org/dist/v{version}/node-v{version}-arm64.msi',
			'https://nodejs.org/dist/v{version}/node-v{version}-win-x64.zip',
			'https://nodejs.org/dist/v{version}/node-v{version}-win-arm64.zip',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://nodejs.org/en/blog/release/v{version}',
		},
	}),
};
